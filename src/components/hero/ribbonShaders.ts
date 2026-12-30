import * as THREE from "three";

export const CYLINDER_RADIUS = 5.6;
// Exact 16:9 physical arc aspect for 6 panels: (5.6 * 2π / 6) / 3.2987 = 1.7778
export const RIBBON_HEIGHT = 3.2987;
export const CURVE_RADIAL_SEGMENTS = 24;
export const CURVE_HEIGHT_SEGMENTS = 1;
export const TEX_ASPECT = 16 / 9;
export const HERO_TARGET_DIST = 4.0; // World distance in front of camera for flattened Hero plane

export const RIBBON_VERTEX_SHADER = /* glsl */ `
  uniform float uVelocity;
  uniform float uHover;
  uniform float uExpand;          // 0 = curved 3D cylinder panel, 1 = 100% flat exact Hero DOM box
  uniform float uPushBack;        // 0..1 gently pushes neighbor cards backward during isolation
  uniform vec3 uTargetCenterView; // Exact camera VIEW-SPACE center of DOM Hero banner (accounts for camera lookAt tilt!)
  uniform vec2 uTargetSizeView;   // Exact camera VIEW-SPACE (width, height) of DOM Hero banner

  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying float vViewDepth;

  void main() {
    vUv = uv;
    vec3 pos = position;

    float active3d = 1.0 - uExpand;
    float clampedVel = clamp(uVelocity, -0.35, 0.35) * active3d;
    float archWave = sin(uv.x * 3.14159265);
    pos.z += archWave * clampedVel * 1.15;
    pos.y += (uv.x - 0.5) * clampedVel * 0.28;

    // Subtle gallery inward breath on hover + push neighbor cards gently back on isolate
    pos.xz *= mix(1.0, 0.986, uHover * active3d);
    pos.xz *= (1.0 + uPushBack * 0.14);

    // Compute curved position directly in camera VIEW SPACE
    vec3 curvedView = (viewMatrix * modelMatrix * vec4(pos, 1.0)).xyz;

    // Exact flat VIEW-SPACE Hero rectangle -> 0.00px pixel match to left:0, top:64px, w:100vw, h:heroH
    vec3 flatView = vec3(
      uTargetCenterView.x + (uv.x - 0.5) * uTargetSizeView.x,
      uTargetCenterView.y + (uv.y - 0.5) * uTargetSizeView.y,
      uTargetCenterView.z
    );

    vec3 finalView = mix(curvedView, flatView, uExpand);

    vec3 curvedNormal = normalize(mat3(modelMatrix) * normal);
    vWorldNormal = normalize(mix(curvedNormal, vec3(0.0, 0.0, 1.0), uExpand));
    vViewDepth = -finalView.z;

    gl_Position = projectionMatrix * vec4(finalView, 1.0);
  }
`;

export const RIBBON_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform sampler2D uTexture;     // Pure clean artwork (no baked corner text)
  uniform sampler2D uMetaTexture; // Transparent corner metadata layer
  uniform vec3 uFogColor;
  uniform float uFogNear;
  uniform float uFogFar;
  uniform float uHover;
  uniform float uDarkMode;        // 0 = Porcelain Light, 1 = Obsidian Darkroom (subtle gallery rim + separation)
  uniform float uPointerX;        // Smoothed normalized cursor X (-1..1) for subtle satin gallery sheen
  uniform float uOpacity;         // Neighbor fade-out (1 -> 0 in 250ms)
  uniform float uMetaOpacity;     // Selected card 3D text fade-out (1 -> 0 in 200ms)
  uniform float uExpand;          // 0 = curved 3D look, 1 = flat exact DOM 100vw Hero Banner
  uniform float uPanelAspect;     // Curved 3D panel physical aspect (16:9)
  uniform float uTexAspect;       // Dynamic loaded artwork aspect (e.g. 21:9 wide cover or 16:9 poster)
  uniform float uHeroAspect;      // Target Hero Banner aspect (vw / heroH ~ 2.34:1)
  uniform vec3 uWingColorSrgb;    // Exact sRGB wing color for 16:9 fallback posters

  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying float vViewDepth;

  vec2 computeCoverUv(vec2 uv, float targetAspect, float texAspect) {
    vec2 outUv = uv;
    if (targetAspect > texAspect) {
      float scaleY = texAspect / max(targetAspect, 0.001);
      outUv.y = (uv.y - 0.5) * scaleY + 0.5;
    } else {
      float scaleX = targetAspect / max(texAspect, 0.001);
      outUv.x = (uv.x - 0.5) * scaleX + 0.5;
    }
    return outUv;
  }

  void main() {
    if (uOpacity <= 0.002) discard;

    // Wide 21:9 cover -> pure panoramic un-crop from 16:9 center to full 100vw (0% stretch, 0% side bars!)
    // Standard 16:9 poster -> uncropped 16:9 center + exact 0/255 studio wings
    bool isWideCover = uTexAspect > (uPanelAspect + 0.12);

    vec2 artUv;
    float edgeMask = 1.0;

    if (isWideCover) {
      float curAspect = mix(uPanelAspect, uHeroAspect, uExpand);
      artUv = computeCoverUv(vUv, curAspect, uTexAspect);
    } else {
      float targetAspect = max(uHeroAspect, uTexAspect);
      float curAspect = mix(uTexAspect, targetAspect, uExpand);
      vec2 containUv = vec2(
        (vUv.x - 0.5) * (curAspect / max(uTexAspect, 0.001)) + 0.5,
        vUv.y
      );
      artUv = vec2(clamp(containUv.x, 0.002, 0.998), containUv.y);
      float feather = 0.08;
      float leftFade = clamp(containUv.x / feather, 0.0, 1.0);
      float rightFade = clamp((1.0 - containUv.x) / feather, 0.0, 1.0);
      edgeMask = leftFade * rightFade;
    }

    float active3d = 1.0 - uExpand;

    // Slight negative mipmap LOD bias (-0.35) keeps curved 3D artwork razor-sharp against trilinear blur
    vec3 artColor = texture2D(uTexture, artUv, -0.35 * active3d).rgb;

    // Composite corner metadata overlay (fades out cleanly in first 200ms!)
    vec4 meta = texture2D(uMetaTexture, vUv);
    vec3 baseColor = mix(artColor, meta.rgb, meta.a * uMetaOpacity);

    // Subtle gallery depth falloff along curved cylinder (pure multiplicative, zero center glare!)
    vec3 nrm = normalize(vWorldNormal);
    vec3 lightDir = normalize(vec3(-0.22, 0.32, 0.92));
    float ndotl = max(dot(nrm, lightDir), 0.0);
    float minShade = mix(0.94, 0.97, uDarkMode);
    float edgeShade = mix(1.0, mix(minShade, 1.0, smoothstep(0.15, 0.85, ndotl)), active3d);

    vec3 color = baseColor * edgeShade;

    // Tactile satin-glass gallery sheen gliding subtly across the curved surface with cursor movement
    vec3 sheenDir = normalize(vec3(uPointerX * 0.65 - 0.25, 0.28, 0.88));
    float sheenBand = pow(max(dot(nrm, sheenDir), 0.0), 10.0) * (1.0 - abs(vUv.y - 0.5) * 0.8);
    float sheenIntensity = mix(0.032, 0.048, uDarkMode) * active3d;
    color += vec3(0.95, 0.96, 1.0) * sheenBand * sheenIntensity;

    float hoverBoost = mix(1.035, 1.065, uDarkMode);
    color = mix(color, color * hoverBoost, uHover * active3d);

    float fogFactor = smoothstep(uFogNear, uFogFar, vViewDepth) * active3d;

    // Gentle peripheral depth focus: distant side panels subtly soften saturation (~14%)
    float luma = dot(color, vec3(0.299, 0.587, 0.114));
    color = mix(color, vec3(luma), fogFactor * 0.22);
    color = mix(color, uFogColor, fogFactor);

    gl_FragColor = vec4(color, uOpacity);
    #include <colorspace_fragment>

    if (!isWideCover) {
      gl_FragColor.rgb = mix(uWingColorSrgb, gl_FragColor.rgb, mix(1.0, edgeMask, uExpand));
    }

    // Subtle architectural rim framing:
    // - Dark Mode: delicate silver catch-light along top/bottom + card seams (separates dark covers cleanly)
    // - Light Mode: whisper-quiet hairline edge definition along top/bottom silhouette
    if (active3d > 0.005) {
      float topBottomRim = smoothstep(0.011, 0.002, vUv.y) + smoothstep(0.989, 0.998, vUv.y);
      float sideSeam = smoothstep(0.0045, 0.0005, vUv.x) + smoothstep(0.9955, 0.9995, vUv.x);
      float darkRim = clamp(topBottomRim * 0.22 + sideSeam * 0.15, 0.0, 0.26)
        * uDarkMode
        * active3d
        * (1.0 - fogFactor * 0.72);
      gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.92, 0.93, 0.96), darkRim);

      float lightHairline = clamp(topBottomRim * 0.08 + sideSeam * 0.06, 0.0, 0.1)
        * (1.0 - uDarkMode)
        * active3d
        * (1.0 - fogFactor * 0.75);
      gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.06, 0.06, 0.08), lightHairline);
    }
  }
`;

// =============================================================================
// Curved Gallery Floor Reflection Shader (Reuses exact panel geometry & artTexture)
// =============================================================================

export const REFLECTION_VERTEX_SHADER = /* glsl */ `
  uniform float uVelocity;
  uniform float uHover;
  uniform float uPushBack;

  varying vec2 vUv;
  varying float vViewDepth;

  void main() {
    vUv = uv;
    vec3 pos = position;

    float clampedVel = clamp(uVelocity, -0.35, 0.35);
    float archWave = sin(uv.x * 3.14159265);
    pos.z += archWave * clampedVel * 1.15;
    pos.y += (uv.x - 0.5) * clampedVel * 0.28;

    pos.xz *= mix(1.0, 0.986, uHover);
    pos.xz *= (1.0 + uPushBack * 0.14);

    vec4 viewPos = viewMatrix * modelMatrix * vec4(pos, 1.0);
    vViewDepth = -viewPos.z;
    gl_Position = projectionMatrix * viewPos;
  }
`;

export const REFLECTION_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform sampler2D uTexture;
  uniform vec3 uFogColor;
  uniform float uFogNear;
  uniform float uFogFar;
  uniform float uDarkMode;
  uniform float uOpacity;
  uniform float uPanelAspect;
  uniform float uTexAspect;

  varying vec2 vUv;
  varying float vViewDepth;

  vec2 computeCoverUv(vec2 uv, float targetAspect, float texAspect) {
    vec2 outUv = uv;
    if (targetAspect > texAspect) {
      float scaleY = texAspect / max(targetAspect, 0.001);
      outUv.y = (uv.y - 0.5) * scaleY + 0.5;
    } else {
      float scaleX = targetAspect / max(texAspect, 0.001);
      outUv.x = (uv.x - 0.5) * scaleX + 0.5;
    }
    return outUv;
  }

  void main() {
    if (uOpacity <= 0.003) discard;

    bool isWideCover = uTexAspect > (uPanelAspect + 0.12);
    vec2 baseUv = isWideCover ? computeCoverUv(vUv, uPanelAspect, uTexAspect) : vUv;

    // Single-tap hardware trilinear mipmap bias (4x faster than 4-tap blur + creamier frosted falloff!)
    float mipBias = 2.2 + vUv.y * 1.5;
    vec3 color = texture2D(uTexture, clamp(baseUv, 0.002, 0.998), mipBias).rgb;

    float fogFactor = smoothstep(uFogNear, uFogFar, vViewDepth);
    color = mix(color, uFogColor, fogFactor);

    // Rapid natural distance falloff from top edge (vUv.y = 0, touching card base) to bottom (vUv.y = 1)
    float vertFade = pow(clamp(1.0 - vUv.y, 0.0, 1.0), 2.85);
    float topSoft = smoothstep(0.0, 0.06, vUv.y);
    float peakAlpha = mix(0.14, 0.24, uDarkMode);
    float alpha = vertFade * topSoft * peakAlpha * uOpacity * (1.0 - fogFactor * 0.85);

    if (alpha <= 0.002) discard;

    gl_FragColor = vec4(color, alpha);
    #include <colorspace_fragment>
  }
`;

export function createCurvedPanelGeometry(
  radius: number,
  height: number,
  arcAngle: number
): THREE.BufferGeometry {
  const geo = new THREE.BufferGeometry();
  const cols = CURVE_RADIAL_SEGMENTS;
  const rows = CURVE_HEIGHT_SEGMENTS;

  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const halfArc = arcAngle / 2;
  const halfH = height / 2;

  for (let r = 0; r <= rows; r++) {
    const v = r / rows;
    const y = -halfH + v * height;

    for (let c = 0; c <= cols; c++) {
      const u = c / cols;
      const theta = -halfArc + u * arcAngle;

      const x = radius * Math.sin(theta);
      const z = -radius * Math.cos(theta);

      positions.push(x, y, z);
      normals.push(-Math.sin(theta), 0, Math.cos(theta));
      uvs.push(u, v);
    }
  }

  const stride = cols + 1;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const a = r * stride + c;
      const b = a + 1;
      const d = (r + 1) * stride + c;
      const e = d + 1;
      indices.push(a, b, e, a, e, d);
    }
  }

  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);

  return geo;
}
