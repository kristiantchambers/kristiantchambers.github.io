const Be=`#version 300 es
precision highp float;
const vec2 POS[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
void main() {
  gl_Position = vec4(POS[gl_VertexID], 0.0, 1.0);
}`,Ue=`#version 300 es
precision highp float;

uniform sampler2D u_texInput;   // 720x720 RGBA8 (nx, ny, h, ao) Copernicus 30m spline
uniform sampler2D u_texModel;   // 720x720 RGBA8 (nx, ny, h, ao) Pilgrim 7.5m lv75-v2-karst
uniform sampler2D u_texSurvey;  // 720x720 RGBA8 (nx, ny, h, ao) USGS 10m resampled 7.5m
uniform vec2  u_res;
uniform float u_dpr;
uniform float u_face;           // 0 = screen (obsidian & travertine), 1 = chassis (archival stone engraving)
uniform float u_wSat;           // smooth blend weight: Copernicus 30m
uniform float u_wMod;           // smooth blend weight: Pilgrim 7.5m model
uniform float u_wUsgs;          // smooth blend weight: full USGS survey
uniform float u_rMod;           // right-side reference blend: 0 = USGS 10m survey, 1 = Pilgrim 7.5m model
uniform float u_flutes;         // outer architectural bay scale (14..26)
uniform float u_refract;        // subtle glass depth scale (0.6..1.4)
uniform float u_paneX;          // physical cast-quartz comparator split X (0..1)
uniform float u_vel;            // normalized spring velocity for subtle grazing sheen response
uniform float u_residual;       // 0 = Bradford Washburn relief, 1 = <30m fine-relief residual spectrum
uniform vec2  u_sunShift;       // pointer/breath-driven raking sun azimuth/elevation shift (-1..1)
uniform float u_cascade;        // 0 = pure sculpture, 1 = 4x4 Order-Free ANE tile synthesis overlay
uniform float u_time;           // elapsed seconds for living raking sun & ANE cascade wave

out vec4 outColor;

float rnd(vec2 q, float s) {
  return fract(sin(dot(q, vec2(12.9898, 78.233)) + s) * 43758.5453);
}

float vn2(vec2 p, float s) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(rnd(i, s), rnd(i + vec2(1.0, 0.0), s), f.x),
    mix(rnd(i + vec2(0.0, 1.0), s), rnd(i + vec2(1.0, 1.0), s), f.x),
    f.y
  );
}

vec3 toLin(vec3 c) { vec3 x = max(c, vec3(0.0)); return x * x; }
vec3 toSRGB(vec3 c) { return sqrt(max(c, vec3(0.0))); }
float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }

float fresnelSchlick(float cosTheta, float ior) {
  float f0 = (ior - 1.0) / (ior + 1.0);
  f0 *= f0;
  return f0 + (1.0 - f0) * pow(1.0 - clamp(cosTheta, 0.0, 1.0), 5.0);
}

/** Fine monochrome silver-halide photogravure grain (zero color-channel speckles on sculpted stone). */
vec3 applySilverHalideGrain(vec3 srgb, vec2 fragCoord, float dpr, float seed, float strength) {
  vec2 gxy = fragCoord / max(1.0, dpr * 0.55);
  float gCoarse = vn2(gxy / 2.20, seed);
  float gFine   = vn2(gxy / 1.25, seed + 41.3);
  float grain   = clamp(((gCoarse * 0.58 + gFine * 0.42) - 0.5) * 1.80 + 0.5, 0.0, 1.0);
  float lum = luma(srgb);
  float gcurve = 1.40 * smoothstep(0.03, 0.32, lum) * smoothstep(1.0, 0.48, lum) + 0.10;
  return clamp(srgb * (1.0 + (grain - 0.5) * strength * gcurve), 0.0, 1.0);
}

/** Aspect-preserving cover mapping from viewport UV (bottom-up) to square 720x720 elevation UV (north-up). */
vec2 mapToTile(vec2 uv) {
  float aspect = u_res.x / max(u_res.y, 1.0);
  vec2 p = uv;
  if (aspect > 1.0) {
    float spanY = 1.0 / aspect;
    p.y = 0.5 + (uv.y - 0.5) * spanY;
  } else {
    float spanX = aspect;
    p.x = 0.5 + (uv.x - 0.5) * spanX;
  }
  return vec2(clamp(p.x, 0.002, 0.998), clamp(1.0 - p.y, 0.002, 0.998));
}

vec4 sampleLeftLayerLod(vec2 uv, float lod) {
  vec2 p = mapToTile(uv);
  vec4 acc = vec4(0.0);
  if (u_wSat > 0.001)  acc += textureLod(u_texInput, p, lod) * u_wSat;
  if (u_wMod > 0.001)  acc += textureLod(u_texModel, p, lod) * u_wMod;
  if (u_wUsgs > 0.001) acc += textureLod(u_texSurvey, p, lod) * u_wUsgs;
  return acc;
}

vec4 sampleSurveyLod(vec2 uv, float lod) {
  vec2 p = mapToTile(uv);
  if (u_rMod <= 0.001) return textureLod(u_texSurvey, p, lod);
  if (u_rMod >= 0.999) return textureLod(u_texModel, p, lod);
  return mix(textureLod(u_texSurvey, p, lod), textureLod(u_texModel, p, lod), u_rMod);
}

/**
 * Dynamic Museum Bradford Washburn / Swiss Cartographic Lighting from true (nx, ny, h, ao).
 * Never tin-foil grayscale: warm obsidian gorges, basalt cavity shadows, travertine mesas,
 * selective sandstone cliff grazing (Screen) or archival charcoal-sepia engraving on bone (Chassis).
 */
vec3 shadeTopography(vec4 packed, vec4 coarse) {
  float nx = packed.r * 2.0 - 1.0;
  float ny = packed.g * 2.0 - 1.0;
  float nz = sqrt(max(0.015, 1.0 - nx * nx - ny * ny));
  float hn = packed.b;
  float cav = clamp((packed.a - 0.502) / 0.498, 0.0, 1.0);
  float slope = sqrt(clamp(nx * nx + ny * ny, 0.0, 1.0));

  // Low dramatic raking NW sun (azimuth ~312 deg, elevation ~21 deg), gently steered by pointer
  float az = -2.30 + u_sunShift.x * 0.58;
  float el = clamp(0.36 + u_sunShift.y * 0.16, 0.22, 0.58);
  vec3 lKey  = normalize(vec3(cos(az) * cos(el), sin(az) * cos(el), sin(el)));
  vec3 lFill = normalize(vec3(-cos(az) * 0.65, -sin(az) * 0.65, 0.72));
  vec3 N     = vec3(nx, ny, nz);

  float ndKey  = clamp(dot(N, lKey), 0.0, 1.0);
  float ndFill = clamp(dot(N, lFill), 0.0, 1.0);

  // High-pass <30m fine-relief residual: compares fine normals & elevation against 30m-scale mip
  float cnx = coarse.r * 2.0 - 1.0;
  float cny = coarse.g * 2.0 - 1.0;
  float fineNormDiff = length(vec2(nx - cnx, ny - cny));
  float fineHeightDiff = abs(hn - coarse.b) * 8.5;
  float fineEnergy = clamp(fineNormDiff * 1.45 + fineHeightDiff * 0.85, 0.0, 1.0);

  vec3 reliefCol;
  if (u_face < 0.5) {
    // ── SCREEN: HIGH-CONTRAST BRADFORD WASHBURN OBSIDIAN & IVORY-TRAVERTINE SCULPTURE ──
    float key  = pow(ndKey, 1.06) * (0.42 + 0.58 * cav);
    float fill = ndFill * (0.12 + 0.12 * hn) * (0.36 + 0.64 * cav);
    float lit  = clamp(key * 1.12 + fill * 0.28, 0.0, 1.0);

    vec3 cFloor = toLin(vec3(0.028, 0.025, 0.023)); // deep obsidian gorge
    vec3 cBaslt = toLin(vec3(0.115, 0.104, 0.094)); // smoked basalt shadow
    vec3 cStone = toLin(vec3(0.365, 0.326, 0.282)); // sculpted canyon terrace
    vec3 cTrvt  = toLin(vec3(0.715, 0.655, 0.575)); // sunlit travertine cliff
    vec3 cBone  = toLin(vec3(0.945, 0.905, 0.840)); // crisp sunlit ivory rim crest
    vec3 cSand  = toLin(vec3(0.880, 0.610, 0.340)); // raking sandstone cliff grazing

    if (lit < 0.22)      reliefCol = mix(cFloor, cBaslt, lit / 0.22);
    else if (lit < 0.50) reliefCol = mix(cBaslt, cStone, (lit - 0.22) / 0.28);
    else if (lit < 0.78) reliefCol = mix(cStone, cTrvt,  (lit - 0.50) / 0.28);
    else                 reliefCol = mix(cTrvt,  cBone,  (lit - 0.78) / 0.22);

    float cliffWarm = smoothstep(0.28, 0.76, lit) * smoothstep(0.12, 0.52, slope);
    reliefCol = mix(reliefCol, cSand, cliffWarm * 0.24);
    reliefCol *= (0.78 + 0.26 * hn);
  } else {
    // ── CHASSIS: HIGH-BITE SWISS CARTOGRAPHIC ENGRAVING ON COTTON RAG (#f2efe8) ──
    float key  = pow(ndKey, 0.92) * (0.44 + 0.56 * cav);
    float fill = ndFill * (0.20 + 0.12 * hn) * (0.50 + 0.50 * cav);
    float lit  = clamp(key * 0.98 + fill * 0.32, 0.0, 1.0);

    vec3 cInk   = toLin(vec3(0.095, 0.085, 0.075));
    vec3 cSlate = toLin(vec3(0.305, 0.280, 0.248));
    vec3 cStone = toLin(vec3(0.585, 0.552, 0.498));
    vec3 cParch = toLin(vec3(0.845, 0.820, 0.772));
    vec3 cPaper = toLin(vec3(0.955, 0.942, 0.916));

    if (lit < 0.22)      reliefCol = mix(cInk,   cSlate, lit / 0.22);
    else if (lit < 0.50) reliefCol = mix(cSlate, cStone, (lit - 0.22) / 0.28);
    else if (lit < 0.78) reliefCol = mix(cStone, cParch, (lit - 0.50) / 0.28);
    else                 reliefCol = mix(cParch, cPaper, (lit - 0.78) / 0.22);

    float gorgeSepia = (1.0 - smoothstep(0.18, 0.56, lit)) * smoothstep(0.16, 0.52, slope);
    reliefCol = mix(reliefCol, toLin(vec3(0.32, 0.20, 0.12)), gorgeSepia * 0.18);
    reliefCol *= (0.90 + 0.12 * hn);
  }

  if (u_residual <= 0.001) return reliefCol;

  // <30m Fine-Relief Residual Lens: vividly isolates sub-30m reconstructed cliff networks
  vec3 resCol;
  if (u_face < 0.5) {
    vec3 baseDark = reliefCol * 0.24 + toLin(vec3(0.022, 0.030, 0.038));
    vec3 midTeal  = toLin(vec3(0.14, 0.44, 0.52));
    vec3 hiAmber  = toLin(vec3(0.98, 0.68, 0.12));
    vec3 peakBone = toLin(vec3(0.99, 0.96, 0.88));
    float e = pow(fineEnergy, 0.92);
    if (e < 0.35)      resCol = mix(baseDark, midTeal, e / 0.35);
    else if (e < 0.72) resCol = mix(midTeal, hiAmber, (e - 0.35) / 0.37);
    else               resCol = mix(hiAmber, peakBone, (e - 0.72) / 0.28);
  } else {
    vec3 baseRag  = mix(toLin(vec3(0.945, 0.935, 0.910)), reliefCol, 0.22);
    vec3 midInk   = toLin(vec3(0.14, 0.34, 0.44));
    vec3 hiOchre  = toLin(vec3(0.76, 0.36, 0.06));
    vec3 peakInk  = toLin(vec3(0.12, 0.06, 0.04));
    float e = pow(fineEnergy, 0.95);
    if (e < 0.40)      resCol = mix(baseRag, midInk, e / 0.40);
    else if (e < 0.78) resCol = mix(midInk, hiOchre, (e - 0.40) / 0.38);
    else               resCol = mix(hiOchre, peakInk, (e - 0.78) / 0.22);
  }
  return mix(reliefCol, resCol, u_residual);
}

vec3 evalSharpField(vec2 uv, bool useSurvey) {
  vec4 p = useSurvey ? sampleSurveyLod(uv, 0.0) : sampleLeftLayerLod(uv, 0.0);
  vec4 c = (u_residual > 0.001)
    ? (useSurvey ? sampleSurveyLod(uv, 2.5) : sampleLeftLayerLod(uv, 2.5))
    : p;
  return shadeTopography(p, c);
}

/**
 * Strictly monotonic, positive-Jacobian cast optical quartz refraction.
 * maxDisp is explicitly bounded below 0.38 * halfWidth so d(uv.x + bend.x)/dx > 0.5 everywhere,
 * making mirrored cliff Rorschach folding mathematically impossible while delivering crisp
 * beveled quartz optical dispersion, Beer-Lambert basalt absorption, and emitter-driven frost.
 */
vec3 evalCastQuartz(vec2 uv, float xNorm, float maxDisp, bool useSurvey, float frostLod) {
  float cuspTaper = 1.0 - 0.68 * pow(abs(xNorm), 4.0);
  float nxRef = sin(xNorm * 1.5707963) * cuspTaper;
  float nxShd = clamp(xNorm * 0.86, -0.90, 0.90);
  float nz    = sqrt(max(0.16, 1.0 - nxShd * nxShd));
  float nzRef = sqrt(max(0.24, 1.0 - nxRef * nxRef));
  vec3 Nref = normalize(vec3(nxRef, 0.0, nzRef));
  vec3 I    = vec3(0.0, 0.0, -1.0);

  float faceScale = (u_face < 0.5) ? 1.0 : 0.72;
  float depth = maxDisp * faceScale * clamp(u_refract, 0.65, 1.35);
  vec3 Tr = refract(I, Nref, 1.0 / 1.490);
  vec3 Tg = refract(I, Nref, 1.0 / 1.522);
  vec3 Tb = refract(I, Nref, 1.0 / 1.560);

  // Subtle physical quartz chromatic dispersion strictly proportional to prism half-width
  float dispSplit = maxDisp * 0.10;
  vec2 bendG = vec2((Tg.x / max(abs(Tg.z), 0.42)) * depth, 0.0);
  vec2 bendR = vec2((Tr.x / max(abs(Tr.z), 0.42)) * depth - dispSplit, 0.0);
  vec2 bendB = vec2((Tb.x / max(abs(Tb.z), 0.42)) * depth + dispSplit, 0.0);

  // 5-tap tight focal cone (zero muddy blur bar — preserves tack-sharp cliff strata through quartz)
  float shoulder = pow(abs(xNorm), 1.7);
  float coneStep = mix(0.00018, maxDisp * 0.18, shoulder);
  float lod = mix(0.0, frostLod, shoulder);

  vec3 accG = vec3(0.0);
  vec3 accR = vec3(0.0);
  vec3 accB = vec3(0.0);
  float wSum = 0.0;
  for (int k = -2; k <= 2; k++) {
    float fk = float(k);
    float w = exp(-0.52 * fk * fk);
    vec2 off = vec2(fk * coneStep, 0.0);
    vec4 sG = useSurvey ? sampleSurveyLod(uv + bendG + off, lod) : sampleLeftLayerLod(uv + bendG + off, lod);
    vec4 sR = useSurvey ? sampleSurveyLod(uv + bendR + off, lod) : sampleLeftLayerLod(uv + bendR + off, lod);
    vec4 sB = useSurvey ? sampleSurveyLod(uv + bendB + off, lod) : sampleLeftLayerLod(uv + bendB + off, lod);
    vec4 cG = (u_residual > 0.001) ? (useSurvey ? sampleSurveyLod(uv + bendG + off, 2.5) : sampleLeftLayerLod(uv + bendG + off, 2.5)) : sG;
    vec4 cR = (u_residual > 0.001) ? (useSurvey ? sampleSurveyLod(uv + bendR + off, 2.5) : sampleLeftLayerLod(uv + bendR + off, 2.5)) : sR;
    vec4 cB = (u_residual > 0.001) ? (useSurvey ? sampleSurveyLod(uv + bendB + off, 2.5) : sampleLeftLayerLod(uv + bendB + off, 2.5)) : sB;
    accG += shadeTopography(sG, cG) * w;
    accR += shadeTopography(sR, cR) * w;
    accB += shadeTopography(sB, cB) * w;
    wSum += w;
  }
  accG /= wSum;
  accR /= wSum;
  accB /= wSum;

  float dispW = (u_face < 0.5) ? 0.58 : 0.30;
  vec3 emitterLin = vec3(mix(accG.r, accR.r, dispW), accG.g, mix(accG.b, accB.b, dispW));

  float seam = smoothstep(0.84, 0.995, abs(xNorm));
  float edge = 1.0 - nz;
  float fres = fresnelSchlick(nz, 1.522);
  float envSheen = exp(-pow((uv.x * 0.60 + uv.y * 0.42 - 0.52 - clamp(u_vel * 0.08, -0.06, 0.06)) / 0.34, 2.0));

  if (u_face < 0.5) {
    float eLum = luma(emitterLin);
    float litVis = smoothstep(0.018, 0.16, eLum);
    vec3 absorb = vec3(0.32, 0.40, 0.50); // smoked obsidian quartz
    float pathLen = 0.16 + 0.62 * edge + 0.20 * seam;
    vec3 beer = exp(-absorb * pathLen * 0.48);
    vec3 trans = emitterLin * beer;
    vec3 reEmit = (vec3(1.0) - beer) * trans * 0.28 * litVis;
    vec3 sheen = toLin(vec3(0.92, 0.87, 0.79)) * (fres * 0.08 + edge * 0.025) * envSheen * (0.20 + 0.80 * litVis);
    vec3 outLin = trans + reEmit + sheen;
    outLin *= 1.0 - seam * 0.12;
    return outLin;
  } else {
    float pLum = luma(emitterLin);
    float inkD = smoothstep(0.04, 0.42, 1.0 - clamp(pLum / 0.88, 0.0, 1.0));
    vec3 outLin = emitterLin * (1.0 - (seam * 0.05 + edge * 0.04) * (0.35 + 0.65 * inkD));
    outLin = mix(outLin, toLin(vec3(0.96, 0.95, 0.93)), envSheen * edge * 0.08);
    return outLin;
  }
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  float aspect = u_res.x / max(u_res.y, 1.0);
  float pxW = 1.0 / max(u_res.x, 1.0);
  vec2 dc = uv - 0.5;
  float r2 = dot(dc, dc);

  // Split position between Left (Selected layer: Copernicus 30m or Pilgrim 7.5m) and Right (USGS 10m Survey)
  float dx = uv.x - u_paneX;
  float absDx = abs(dx);

  // Tactile machined 42px 3-flute physical Snell-refracting cast-quartz prism divider (~21 CSS px half-width)
  float dividerVis = 1.0 - smoothstep(0.65, 0.98, u_wUsgs);
  float cssWidth = max(u_res.x / max(u_dpr, 1.0), 320.0);
  float bladeHalfW = mix(0.0, clamp(21.0 / cssWidth, 0.013, 0.028), dividerVis);

  bool onRight = dx >= 0.0;
  vec3 sharpLeft  = evalSharpField(uv, false);
  vec3 sharpRight = evalSharpField(uv, true);
  vec3 baseLin = onRight ? sharpRight : sharpLeft;

  // Tactile 120 Hz 42px 3-Flute Cast-Quartz Prism Bar straddling the split seam + machined sodium vernier ticks
  if (bladeHalfW > 0.0005 && absDx < bladeHalfW + pxW * 3.5) {
    float inBlade = 1.0 - smoothstep(bladeHalfW - pxW * 1.1, bladeHalfW + pxW * 1.1, absDx);
    if (inBlade > 0.001) {
      float bSigned = clamp(dx / max(bladeHalfW, 1e-4), -1.0, 1.0); // -1..+1 across 42px quartz prism
      float bU = bSigned * 0.5 + 0.5;
      // 3 physical cylindrical quartz flutes across the 42px prism bar with crisp Snell optical magnification
      float fluteLocal = fract(bU * 3.0) * 2.0 - 1.0;
      float prismMaxDisp = bladeHalfW * 0.36; // strictly positive Jacobian -> zero Rorschach folding!
      vec2 prismUv = uv - vec2(fluteLocal * bladeHalfW * 0.08, 0.0);
      vec3 leftPrism  = evalCastQuartz(prismUv, fluteLocal, prismMaxDisp, false, 0.18);
      vec3 rightPrism = evalCastQuartz(prismUv, fluteLocal, prismMaxDisp, true,  0.18);
      float crossT = smoothstep(0.42, 0.58, bU);
      vec3 bladeCol = mix(leftPrism, rightPrism, crossT);
      float fluteCrown = sqrt(max(0.16, 1.0 - fluteLocal * fluteLocal));
      float macroDome = sqrt(max(0.16, 1.0 - bSigned * bSigned));
      bladeCol *= (u_face < 0.5)
        ? mix(vec3(0.68, 0.66, 0.63), vec3(1.22, 1.18, 1.10), fluteCrown * 0.68 + macroDome * 0.32)
        : mix(vec3(0.82, 0.81, 0.79), vec3(1.06, 1.05, 1.03), fluteCrown * 0.68 + macroDome * 0.32);
      baseLin = mix(baseLin, bladeCol, inBlade);
    }

    float outerEdge = 1.0 - smoothstep(0.0, pxW * 1.6, abs(absDx - bladeHalfW));
    float innerTir  = 1.0 - smoothstep(0.0, pxW * 2.6, abs(absDx - (bladeHalfW - pxW * 1.8)));
    float centerSplit = (1.0 - smoothstep(0.0, pxW * 1.45, absDx)) * dividerVis;
    // Tactile top, bottom, and mid-height machined sodium caliper grip tabs inviting drag
    float endCapY = step(0.86, abs(uv.y * 2.0 - 1.0));
    float gripTick = endCapY * (1.0 - smoothstep(bladeHalfW * 0.52, bladeHalfW * 0.58, absDx))
                   * (1.0 - smoothstep(0.0, pxW * 2.2, abs(abs(uv.y * 2.0 - 1.0) - 0.91)));
    float midNotch = (1.0 - smoothstep(0.0, 0.038, abs(uv.y - 0.5)))
                   * (1.0 - smoothstep(bladeHalfW * 0.28, bladeHalfW * 0.34, absDx))
                   * step(0.002, abs(absDx - bladeHalfW * 0.14));
    float localLit  = smoothstep(0.02, 0.24, luma(baseLin));

    if (u_face < 0.5) {
      baseLin *= 1.0 - innerTir * 0.52;
      baseLin += toLin(vec3(0.98, 0.94, 0.86)) * outerEdge * (0.18 + 0.14 * localLit);
      baseLin = mix(baseLin, toLin(vec3(1.0, 0.69, 0.0)), clamp(centerSplit * 0.94 + gripTick * 0.92 + midNotch * 0.78, 0.0, 1.0));
    } else {
      baseLin *= 1.0 - outerEdge * 0.44;
      baseLin += vec3(0.99, 0.985, 0.975) * innerTir * 0.20;
      baseLin = mix(baseLin, toLin(vec3(0.68, 0.40, 0.0)), clamp(centerSplit * 0.90 + gripTick * 0.88 + midNotch * 0.76, 0.0, 1.0));
    }
  }

  // Optional 4x4 Order-Free Apple Neural Engine tile cascade visualizer (crisp 1px hairlines + traveling synthesis pulse!)
  if (u_cascade > 0.005) {
    vec2 tileUv = mapToTile(uv) * 4.0;
    vec2 tid = floor(tileUv);
    vec2 tf = fract(tileUv);
    vec2 fw = max(fwidth(tileUv), vec2(0.002));
    float seamX = 1.0 - smoothstep(0.0, fw.x * 1.45, min(tf.x, 1.0 - tf.x));
    float seamY = 1.0 - smoothstep(0.0, fw.y * 1.45, min(tf.y, 1.0 - tf.y));
    float seam = max(seamX, seamY);
    float orderSlot = fract(sin(dot(tid + vec2(3.1, 7.3), vec2(12.9898, 78.233))) * 43758.5453) * 16.0;
    float head = mod(u_time * 3.8, 16.0);
    float dist = min(abs(head - orderSlot), 16.0 - abs(head - orderSlot));
    float activeTile = exp(-dist * dist * 1.15);
    vec3 goldCol = (u_face < 0.5) ? toLin(vec3(1.0, 0.72, 0.16)) : toLin(vec3(0.68, 0.40, 0.04));
    baseLin = mix(baseLin, goldCol, seam * 0.34 * u_cascade);
    baseLin += goldCol * activeTile * (0.065 + seam * 0.58) * u_cascade;
  }

  // Gentle vignette containment
  baseLin *= clamp(1.0 - r2 * ((u_face < 0.5) ? 0.12 : 0.04), 0.88, 1.0);

  vec3 finalCol = toSRGB(clamp(baseLin, 0.0, 1.0));
  finalCol = applySilverHalideGrain(finalCol, gl_FragCoord.xy, u_dpr, 709.0, (u_face < 0.5) ? 0.060 : 0.038);
  outColor = vec4(finalCol, 1.0);
}`;async function ae(o){if(typeof createImageBitmap=="function")try{const p=await fetch(o);if(p.ok){const r=await p.blob();return await createImageBitmap(r,{premultiplyAlpha:"none",colorSpaceConversion:"none"})}}catch{}const c=new Image;return c.decoding="async",c.src=o,await c.decode(),c}async function Ge(o,c=1){const p=await ae(o),r="width"in p?p.width:p.naturalWidth,i="height"in p?p.height:p.naturalHeight,C=document.createElement("canvas");C.width=r,C.height=i;const S=C.getContext("2d",{willReadFrequently:!0});if(!S)return C;S.drawImage(p,0,0),"close"in p&&typeof p.close=="function"&&p.close();const D=S.getImageData(0,0,r,i).data,l=new Float32Array(r*i);let w=1,T=0;for(let f=0;f<r*i;f++){const M=f*4,h=(D[M]*256+D[M+1])/65535;l[f]=h,h<w&&(w=h),h>T&&(T=h)}const A=1/Math.max(.004,T-w),q=r*.76*c,O=S.createImageData(r,i),B=O.data;for(let f=0;f<i;f++){const M=f>0?f-1:0,h=f+1<i?f+1:i-1,U=Math.max(0,f-4),G=Math.min(i-1,f+4);for(let v=0;v<r;v++){const V=v>0?v-1:0,Y=v+1<r?v+1:r-1,E=Math.max(0,v-4),g=Math.min(r-1,v+4),u=f*r+v,_=l[u],z=(l[f*r+Y]-l[f*r+V])*.5*A*q,N=(l[h*r+v]-l[M*r+v])*.5*A*q,W=1/Math.hypot(-z,N,1),ne=-z*W,oe=N*W,R=(l[M*r+V]+l[M*r+Y]+l[h*r+V]+l[h*r+Y])*.25,le=(l[U*r+E]+l[U*r+g]+l[G*r+E]+l[G*r+g])*.25,x=Math.max(0,Math.min(1,.7+(_-R)*A*42+(_-le)*A*22)),b=Math.max(0,Math.min(1,(_-w)*A)),t=u*4;B[t]=Math.max(0,Math.min(255,Math.round((ne*.5+.5)*255))),B[t+1]=Math.max(0,Math.min(255,Math.round((oe*.5+.5)*255))),B[t+2]=Math.max(0,Math.min(255,Math.round(b*255))),B[t+3]=Math.max(128,Math.min(255,Math.round((.502+x*.498)*255)))}}return S.putImageData(O,0,0),C}async function ze(o,c={}){const p=c.basePath??"/data/ground-truth";let r=c.face??"screen",i=c.base??1,C=c.rightBase??2,S=C===1?1:0,D=c.lensMode==="residual"?1:0,l=D,w=0,T=0,A=!1,q=0,O=0,B=0,f=0,M=0,h=c.flutes??18,U=h,G=c.refraction??1,v=G;const V=.08,Y=.92,E=e=>Math.max(V,Math.min(Y,e));let g=E(c.paneX??.52),u=g,_=0,z=i===0?1:0,N=i===1?1:0,W=i===2?1:0;const ne=new URLSearchParams(window.location.search),oe=window.matchMedia("(prefers-reduced-motion: reduce)").matches,R=oe||ne.get("static")==="1",le=oe?.55:1,x=o.querySelector("canvas")??document.createElement("canvas");x.parentElement||(x.setAttribute("aria-hidden","true"),o.prepend(x));let b="fallback",t=null,ee=null,K=null,Q=null,$=null,m={},J=2,j=2,ye=1,P=!1,H=null,Se=0;const se=e=>{const a=e.createTexture();return a?(e.bindTexture(e.TEXTURE_2D,a),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),a):null},_e=()=>{const e=x.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0});if(!e)return!1;const a=e.createShader(e.VERTEX_SHADER),n=e.createShader(e.FRAGMENT_SHADER);if(!a||!n)return!1;if(e.shaderSource(a,Be),e.compileShader(a),!e.getShaderParameter(a,e.COMPILE_STATUS))return console.error("HeroCanyon VS error:",e.getShaderInfoLog(a)),!1;if(e.shaderSource(n,Ue),e.compileShader(n),!e.getShaderParameter(n,e.COMPILE_STATUS))return console.error("HeroCanyon FS error:",e.getShaderInfoLog(n)),!1;const d=e.createProgram();if(!d)return!1;if(e.attachShader(d,a),e.attachShader(d,n),e.linkProgram(d),e.deleteShader(a),e.deleteShader(n),!e.getProgramParameter(d,e.LINK_STATUS))return console.error("HeroCanyon link error:",e.getProgramInfoLog(d)),e.deleteProgram(d),!1;t=e,ee=d,K=se(e),Q=se(e),$=se(e),m={};const F=["u_texInput","u_texModel","u_texSurvey","u_res","u_dpr","u_face","u_wSat","u_wMod","u_wUsgs","u_rMod","u_flutes","u_refract","u_paneX","u_vel","u_residual","u_sunShift","u_cascade","u_time"];for(const I of F)m[I]=e.getUniformLocation(d,I);return!0};let ce=!1;_e()&&(b="webgl2");const fe=(e,a)=>{!t||!e||(t.bindTexture(t.TEXTURE_2D,e),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,0),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,0),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,a),t.generateMipmap(t.TEXTURE_2D))},ue=()=>!t||!H?!1:(fe(K,H[0]),fe(Q,H[1]),fe($,H[2]),!0),me=()=>{const e=o.getBoundingClientRect(),a=Math.max(2,e.width),n=Math.max(2,e.height),d=Math.min(window.devicePixelRatio||1,2),F=Math.max(2,Math.round(a*d)),I=Math.max(2,Math.round(n*d)),Z=Math.min(1,2048/Math.max(F,I)),y=Math.min(1,Math.sqrt(24e5/Math.max(1,F*I))),L=Math.min(Z,y);J=Math.max(2,Math.round(F*L)),j=Math.max(2,Math.round(I*L)),ye=d*L,(x.width!==J||x.height!==j)&&(x.width=J,x.height=j)};let re=8.33,de=.4,we=0;const k=(e,a)=>{if(!t||!ee||!K||!Q||!$||!P||ce)return!1;let n=!1;if(R||a<=0)g=u,_=0,U=h,v=G,l=D,T=w,f=O,M=B,z=i===0?1:0,N=i===1?1:0,W=i===2?1:0,S=C===1?1:0;else{q+=a*le,A||(O=Math.sin(q*.44)*.42,B=Math.cos(q*.31)*.22);const I=260,Z=u-g;_+=Z*I*a,_*=Math.exp(-29*a),g+=_*a,Math.abs(Z)<25e-5&&Math.abs(_)<8e-4?(g=u,_=0):n=!0;const y=1-Math.exp(-a*12),L=1-Math.exp(-a*7.5);U+=(h-U)*y,v+=(G-v)*y,l+=(D-l)*y,T+=(w-T)*y,f+=(O-f)*L,M+=(B-M)*L;const ge=i===0?1:0,xe=i===1?1:0,be=i===2?1:0,Le=C===1?1:0;z+=(ge-z)*y,N+=(xe-N)*y,W+=(be-W)*y,S+=(Le-S)*y,n=!0,Math.abs(w-T)<.002&&(T=w),Math.abs(h-U)<.04&&(U=h),Math.abs(G-v)<.002&&(v=G),Math.abs(D-l)<.002&&(l=D),Math.abs(ge-z)<.002&&(z=ge),Math.abs(xe-N)<.002&&(N=xe),Math.abs(be-W)<.002&&(W=be),Math.abs(Le-S)<.002&&(S=Le)}const d=performance.now();t.viewport(0,0,J,j),t.useProgram(ee),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,K),t.uniform1i(m.u_texInput,0),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,Q),t.uniform1i(m.u_texModel,1),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,$),t.uniform1i(m.u_texSurvey,2),t.uniform2f(m.u_res,J,j),t.uniform1f(m.u_dpr,ye),t.uniform1f(m.u_face,r==="chassis"?1:0),t.uniform1f(m.u_wSat,z),t.uniform1f(m.u_wMod,N),t.uniform1f(m.u_wUsgs,W),t.uniform1f(m.u_rMod,S),t.uniform1f(m.u_flutes,U),t.uniform1f(m.u_refract,v),t.uniform1f(m.u_paneX,g),t.uniform1f(m.u_vel,_),t.uniform1f(m.u_residual,l),t.uniform2f(m.u_sunShift,f,M),t.uniform1f(m.u_cascade,T),t.uniform1f(m.u_time,q),t.drawArrays(t.TRIANGLES,0,3);const F=performance.now()-d;return c.onPaneChange?.(g),c.onTelemetry&&(e-we>=100||!n)&&(we=e,a>.001&&(re=re*.8+a*1e3*.2),de=de*.8+F*.2,c.onTelemetry({tier:b,still:R||b!=="webgl2",fps:Math.round(1e3/Math.max(1,re)),frameMs:re,drawMs:de,width:J,height:j,paneX:g,active:n})),n};let X=0,ve=performance.now(),te=!0;const s=()=>{if(!P||b!=="webgl2")return;if(R){k(performance.now(),0);return}if(X||!te||document.hidden)return;ve=performance.now();const e=a=>{X=0;const n=Math.min(.05,Math.max(.001,(a-ve)*.001));ve=a,k(a,n)&&te&&!document.hidden&&(X=requestAnimationFrame(e))};X=requestAnimationFrame(e)};if(b==="webgl2")try{const[e,a,n]=await Promise.all([ae(`${p}/hero-canyon-input.png`),ae(`${p}/hero-canyon-model.png`),ae(`${p}/hero-canyon-survey.png`)]);H=[e,a,n],ue()&&(P=!0,me(),k(performance.now(),0),o.dataset.live="1",s())}catch(e){console.error("HeroCanyon 3-layer load error:",e),b="fallback"}const Te=e=>{e.preventDefault(),ce=!0,X&&(cancelAnimationFrame(X),X=0)},Me=()=>{ce=!1,_e()&&(b="webgl2",ue()&&(P=!0,me(),k(performance.now(),0),s()))};x.addEventListener("webglcontextlost",Te),x.addEventListener("webglcontextrestored",Me);let pe=!1,he=0;const Ee=e=>{const a=o.getBoundingClientRect();return(e-a.left)/Math.max(1,a.width)},Re=e=>{if(e.button!==0||b!=="webgl2")return;const a=e.target?.closest("button, a, input, select");if(a&&a!==o)return;const n=Ee(e.clientX);i===2&&(i=1,c.onBaseChange?.(1)),Math.abs(n-g)<=.03?he=n-g:(he=0,u=E(n),s()),pe=!0,o.classList.add("is-dragging");try{o.setPointerCapture(e.pointerId)}catch{}},Ce=e=>{const a=o.getBoundingClientRect();a.width>1&&a.height>1&&!R&&(A=!0,O=((e.clientX-a.left)/a.width-.5)*1.4,B=(.5-(e.clientY-a.top)/a.height)*1.2,s()),pe&&(u=E(Ee(e.clientX)-he),s())},De=()=>{A=!1,R||s()},ie=()=>{pe=!1,o.classList.remove("is-dragging")},Pe=e=>{if(b!=="webgl2")return;const a=e.shiftKey?.1:.04;e.key==="ArrowLeft"?(e.preventDefault(),i===2&&(i=1,c.onBaseChange?.(1)),u=E(u-a),s()):e.key==="ArrowRight"?(e.preventDefault(),i===2&&(i=1,c.onBaseChange?.(1)),u=E(u+a),s()):e.key==="PageDown"?(e.preventDefault(),u=E(u-.12),s()):e.key==="PageUp"?(e.preventDefault(),u=E(u+.12),s()):e.key==="Home"?(e.preventDefault(),u=V,s()):e.key==="End"&&(e.preventDefault(),u=Y,s())};o.addEventListener("pointerdown",Re),o.addEventListener("pointermove",Ce),o.addEventListener("pointerleave",De),o.addEventListener("lostpointercapture",ie),o.addEventListener("pointercancel",ie),o.addEventListener("keydown",Pe);const ke=new ResizeObserver(()=>{me(),P&&k(performance.now(),0)});ke.observe(o);const Ie=new IntersectionObserver(e=>{te=e[0]?.isIntersecting??!0,te&&s()},{threshold:.01});Ie.observe(o);const Ae=()=>{!document.hidden&&te&&s()};return document.addEventListener("visibilitychange",Ae),{setBase(e){i=e,s()},setRightBase(e){C=e,s()},setFace(e){r=e,P&&k(performance.now(),0)},setLensMode(e){D=e==="residual"?1:0,R?(l=D,P&&k(performance.now(),0)):s()},setFlutes(e){h=Math.max(12,Math.min(32,e)),s()},setRefraction(e){G=Math.max(.5,Math.min(1.5,e)),s()},setPaneX(e,a=!1){u=E(e),a||R?(g=u,_=0,P&&k(performance.now(),0)):s()},setCascadePulse(e){w=e?1:0,R?(T=w,P&&k(performance.now(),0)):s()},async setLayers(e){if(b!=="webgl2")return;const a=++Se,n=e.normalGain??1,d=e.is16Bit?L=>Ge(L,n):L=>ae(L),[F,I,Z]=await Promise.all([d(e.inputUrl),d(e.modelUrl),d(e.truthUrl)]);if(a!==Se)return;const y=H;if(H=[F,I,Z],ue()&&(P=!0,k(performance.now(),0),s()),y)for(const L of y)"close"in L&&typeof L.close=="function"&&L.close()},getPaneX:()=>g,getTier:()=>b,isStill:()=>R||b!=="webgl2",destroy(){if(X&&cancelAnimationFrame(X),ke.disconnect(),Ie.disconnect(),document.removeEventListener("visibilitychange",Ae),o.removeEventListener("pointerdown",Re),o.removeEventListener("pointermove",Ce),o.removeEventListener("pointerleave",De),o.removeEventListener("lostpointercapture",ie),o.removeEventListener("pointercancel",ie),o.removeEventListener("keydown",Pe),x.removeEventListener("webglcontextlost",Te),x.removeEventListener("webglcontextrestored",Me),t&&(K&&t.deleteTexture(K),Q&&t.deleteTexture(Q),$&&t.deleteTexture($),ee&&t.deleteProgram(ee)),H)for(const e of H)"close"in e&&typeof e.close=="function"&&e.close()}}}export{ze as m};
