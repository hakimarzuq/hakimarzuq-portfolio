import type { Project } from "@/types/project";

export const polyAndOllyProject: Project = {
  slug: "poly-and-olly",
  index: "01",
  title: "Poly & Olly (The Missing Pages)",
  subtitle: "3D Cooperative Educational Puzzle-Platformer",
  category: "Games",
  statusBadge: "In Development • Final Academic Project",
  role: "Unity Gameplay, 3D Character & Technical Art Developer",
  timeline: "2025 — Present",
  techStack: [
    "Unity 6",
    "C#",
    "Blender 5.2",
    "URP HLSL",
    "Mixamo",
    "Input System",
    "Cinemachine",
  ],
  summary:
    "A five-chapter 3D local cooperative educational puzzle-platformer with a stylized papercraft world built for elementary students (grades 4–6). Players control Poly and Olly using complementary spatial abilities to rebuild missing geometry chapters across floating islands, snowy valleys, and desert ruins.",
  technicalHighlights: [
    "Asymmetric 2-Player Local Co-op (C# & Input System): Engineered split-keyboard and dual-gamepad co-op pairing Poly (3-state size shifting 0.33× / 1.0× / 1.5×, double jump, ground slam) with Olly (8m telekinesis and snap-to-socket relic placement).",
    "Character Rigging & Cloth Bake (Blender 5.2): Finalized Poly and Olly (5,795 faces, 9-region 2048×2048 Cycles-baked texture atlas) on a 61-bone Mixamo rig with braided hair chains and radial skirt bones driven by Blender Cloth Physics baked into clean FK keyframes.",
    "Modular Papercraft Kits & Editor Scene Builders (Blender bpy + Unity C#): Authored modular low-poly papercraft kits across chapters (62 jungle assets, 175 snow valley meshes, 23 desert mechanics & living props) paired with procedural C# level builders for rapid layout iteration.",
    "Custom URP HLSL Shaders & Puzzle Mechanics: Built custom shaders for NetBuild monument materialization (Ch3_MagicMaterializeLit), wind-sway pennants, quicksand dissolve, and volumetric canyon god-rays along a 1.5 km S-curve desert canyon.",
  ],
  visualMotif: "coop",
  thumbnail: "/images/poly-and-olly/00-cover-wide.webp",
  // Intentionally omits `youtubeId` until the gameplay trailer is finished —
  // CaseStudySections cleanly hides the video showcase when youtubeId is absent.
  links: {
    github: "https://github.com/hakimarzuq/polyandolly_TheMissingPages",
  },
  pipelineIntro:
    "From Blender 5.2 character rigging and papercraft kits to Unity 6 URP co-op mechanics and custom shaders.",
  pipeline: [
    {
      index: "01",
      stage: "Characters",
      tool: "Blender 5.2",
      title: "Character Atlas & Cloth Bake",
      detail:
        "Sculpted custom outfits and braided pigtails, baked 2K Cycles atlases, and baked skirt/hair cloth physics into 61-bone FK rigs.",
    },
    {
      index: "02",
      stage: "Assets",
      tool: "Blender bpy",
      title: "Modular Papercraft Kits",
      detail:
        "Built reusable low-poly environment props, terrain modules, and desert puzzle contraptions via headless Python scripts.",
    },
    {
      index: "03",
      stage: "Tooling",
      tool: "Unity Editor C#",
      title: "Procedural Chapter Builders",
      detail:
        "Automated terrain dressing, lantern placement, and canyon layouts with deterministic C# Editor scripts.",
    },
    {
      index: "04",
      stage: "Gameplay",
      tool: "Unity 6 · C#",
      title: "Asymmetric Co-op Mechanics",
      detail:
        "Implemented Poly's 3-state size shifting, Olly's 8m telekinesis, dynamic co-op camera framing, and interactive math sockets.",
    },
    {
      index: "05",
      stage: "Shaders",
      tool: "URP HLSL",
      title: "Materialize & Atmosphere VFX",
      detail:
        "Wrote HLSL shaders for monument materialization, animated pennant wind sway, quicksand dissolve, and desert god-rays.",
    },
    {
      index: "06",
      stage: "Verification",
      tool: "Play Mode QA",
      title: "Automated Gameplay Passes",
      detail:
        "Validated co-op bridges, shockwave knockback, ferry crossings, and monument reveals with scripted Unity Play Mode captures.",
    },
  ],
  systems: [
    {
      label: "Local 2-Player Co-op Input",
      detail:
        "Unified CoopInputManager supporting dual gamepads, gamepad + arrow keys, or single-keyboard split co-op (WASD + Arrows) with instant pairing.",
    },
    {
      label: "Poly — 3-State Size Shifting",
      detail:
        "Toggle smoothly between Small (0.333×) for narrow passages, Normal (1.0×) for platforming, and Large (1.5×) for heavy floor switches and counterweights.",
    },
    {
      label: "Olly — Spatial Telekinesis",
      detail:
        "8-meter telekinetic grab and lift system allowing Olly to carry, align, and snap geometric relics and movable blocks into cooperative puzzle sockets.",
    },
    {
      label: "Curriculum 3D Math Puzzles",
      detail:
        "Translates grades 4–6 geometry into physical world mechanics — glass shape bridges, 3D solid beacons, NetBuild monuments, and interactive guides via Mr. Kalkulator.",
    },
  ],
  codeIntro:
    "Direct excerpts from the Unity C# gameplay scripts and custom URP HLSL shaders powering cooperative mechanics.",
  codeSnippets: [
    {
      id: "poly-size-shift",
      label: "Size Shifting",
      language: "C# · Unity 6",
      filePath: "Scripts/Player/PolyController.cs",
      summary:
        "Guards Poly's 3-state scale transitions (0.333× / 1.0× / 1.5×) with overhead ceiling clearance checks before launching the animated shift coroutine.",
      code: `private bool CanTriggerSizeShift(bool grow)
{
    if (grow)
    {
        if (currentSizeState == PolySizeState.Large) return false;
        PolySizeState targetState = currentSizeState == PolySizeState.Small
            ? PolySizeState.Normal
            : PolySizeState.Large;
        return HasCeilingClearanceFor(targetState);
    }
    return currentSizeState != PolySizeState.Small;
}

private void TriggerSizeShiftWithAnim(bool grow)
{
    if (isSizeShiftRoutineRunning || !CanTriggerSizeShift(grow))
    {
        return;
    }
    sizeShiftCoroutine = StartCoroutine(ExecuteSizeShiftSequence(grow));
}`,
    },
    {
      id: "olly-telekinesis",
      label: "Telekinesis",
      language: "C# · Unity 6",
      filePath: "Scripts/Player/OllyTelekinesis.cs",
      summary:
        "Handles debounced 8m telekinetic pickup and prioritizes nearby geometric socket snapping before falling back to physics release.",
      code: `public void TryPickupObject()
{
    if (isHolding) return;
    if (Time.time - lastToggleTime < TOGGLE_COOLDOWN || Time.time < grabCooldownUntil) return;

    lastToggleTime = Time.time;
    TryGrabObject();
}

public void TryReleaseOrSnapObject()
{
    if (!isHolding) return;
    if (Time.time - lastToggleTime < TOGGLE_COOLDOWN) return;

    lastToggleTime = Time.time;
    if (TryConfirmNearbySocketSnap())
    {
        return;
    }

    ReleaseObject();
}`,
    },
    {
      id: "coop-input",
      label: "Co-op Input",
      language: "C# · Input System",
      filePath: "Scripts/Core/CoopInputManager.cs",
      summary:
        "Dynamically routes dual gamepads, gamepad + keyboard, or split-keyboard profiles to Poly and Olly based on whichever character is assigned as P1.",
      code: `PlayerType activeChar = DetermineActiveCharacter();
bool isPolyPrimary = (activeChar == PlayerType.Poly);

var p1Source = (gamepad1 != null)
    ? PolyAndOlly.Lobby.InputSourceType.GamepadDevice
    : PolyAndOlly.Lobby.InputSourceType.KeyboardProfile1;

var p2Source = (gamepad2 != null)
    ? PolyAndOlly.Lobby.InputSourceType.GamepadDevice
    : PolyAndOlly.Lobby.InputSourceType.KeyboardProfile2;

var polySource = isPolyPrimary ? p1Source : p2Source;
var polyPad    = isPolyPrimary ? gamepad1 : gamepad2;
var ollySource = isPolyPrimary ? p2Source : p1Source;
var ollyPad    = isPolyPrimary ? gamepad2 : gamepad1;

if (polyController != null) polyController.SetInputProfile(polySource, polyPad);
if (ollyController != null) ollyController.SetInputProfile(ollySource, ollyPad);`,
    },
    {
      id: "netbuild-shader",
      label: "Materialize HLSL",
      language: "HLSL · URP",
      filePath: "Shaders/Ch3_MagicMaterializeLit.shader",
      summary:
        "Custom URP fragment pass driving the shimmering gold-turquoise growth frontier and anticipation charge pulse as Chapter 3 NetBuild monuments materialize.",
      code: `// Radiant golden-turquoise magic edge band right under the growth frontier
if (_RevealProgress < 0.995 && distBelow < _EdgeWidth)
{
    float edgeT = pow(1.0 - saturate(distBelow / max(0.05, _EdgeWidth)), 1.5);
    float shimmer = 0.75 + 0.25 * sin(input.positionWS.x * 4.5 + input.positionWS.z * 3.8 + _Time.y * 14.0);
    float sparkle = step(0.86, hash31(floor(input.positionWS * 3.2) + floor(_Time.y * 12.0)));
    half3 edgeCol = lerp(_EdgeColor2.rgb, _EdgeColor.rgb, saturate(edgeT * 1.15 + 0.15 * sin(input.positionWS.y * 2.0)));
    col += edgeCol * (_EdgeIntensity * edgeT * shimmer + sparkle * edgeT * 1.8);
}

// Whole-object anticipation charge glow before block transformation
if (_ChargeGlow > 0.001)
{
    float pulse = 0.78 + 0.22 * sin(_Time.y * 18.0 + input.positionWS.y * 1.4);
    half3 chargeTint = lerp(_EdgeColor.rgb, _EdgeColor2.rgb, 0.5 + 0.5 * sin(_Time.y * 9.0 + input.positionWS.x * 0.4));
    col = lerp(col, chargeTint * (1.55 * pulse), saturate(_ChargeGlow * 0.78));
}

col = MixFog(col, input.fogCoord);
return half4(col, 1.0);`,
    },
  ],
  chapters: [
    {
      index: "01",
      title: "Floating Island — 2D Shapes (Playable & Polished)",
      detail:
        "Twilight sky islands featuring a 62-asset papercraft jungle kit, 143-mesh Intro Caves, firefly atmosphere, tutorial guide Mr. Kalkulator, and a 4-stage Glass Bridge.",
    },
    {
      index: "02",
      title: "Snowy Paper Valley — 3D Solids (Playable & Polished)",
      detail:
        "175 snow valley meshes, a 3-phase Capsule Roller-Coaster, Thermal Geyser lifts, Cryo-Fold rising ice bridges, and symmetric Dual Beacon summit trials.",
    },
    {
      index: "03",
      title: "Arid Canyon & Desert Ruins — 3D Nets (Playable & Featured)",
      detail:
        "1.5 km S-curve desert canyon combining Mirage Relay Bridges, Quicksand slabs, Shockwave Pillars, Sandstone Ferries, and 3 NetBuild monuments materializing in real time.",
    },
    {
      index: "04",
      title: "Misty Highland — Perimeter & Area (Core Gameplay WIP)",
      detail:
        "Core cooperative puzzle mechanics and progression logic implemented; environment art dressing and visual polish are actively in development.",
    },
    {
      index: "05",
      title: "Cloud Citadel — Surface Area & Volume (Core Gameplay WIP)",
      detail:
        "Climactic spatial puzzles and core gameplay loop implemented; final visual pass, lighting polish, and ending sequence are in progress.",
    },
  ],
  screenshots: [
    {
      src: "/images/poly-and-olly/01-duo-studio-showcase.webp",
      tag: "BLENDER 5.2 · HERO DUO",
      caption:
        "Poly & Olly studio showcase rendered in Blender 5.2 — pairing Poly's navy cat-eared hoodie and gold scarf with Olly's coral bear-eared hoodie and braided pigtails.",
    },
    {
      src: "/images/poly-and-olly/02-poly-front-3q.webp",
      tag: "BLENDER 5.2 · POLY",
      caption:
        "Poly_Final front and three-quarter turnaround render inspecting silhouette clarity, low-poly hoodie folds, and baked papercraft shading.",
    },
    {
      src: "/images/poly-and-olly/03-olly-front-3q.webp",
      tag: "BLENDER 5.2 · OLLY",
      caption:
        "Olly_Final front and three-quarter studio render (5,795 faces) with custom sculpted braided pigtails and 2048×2048 Cycles-baked texture atlas.",
    },
    {
      src: "/images/poly-and-olly/04-olly-turnaround.webp",
      tag: "BLENDER 5.2 · TURNAROUND",
      caption:
        "Five-angle Blender turnaround sheet validating Olly's silhouette, scarf drape, and texture seam continuity across 360 degrees.",
    },
    {
      src: "/images/poly-and-olly/05-olly-cloth-bake.webp",
      tag: "BLENDER 5.2 · CLOTH BAKE",
      caption:
        "Eight-frame cloth and hair simulation sequence showing skirt and braided pigtail physics baked cleanly into 61-bone FK keyframes for Unity.",
    },
    {
      src: "/images/poly-and-olly/11-blender-living-props.webp",
      tag: "BLENDER 5.2 · LIVING PROPS",
      caption:
        "Ten-piece Chapter 3 modular desert living props kit rendered in Blender — market awning, campfire, ceramic vessels, palm, bunting, and obelisk.",
    },
    {
      src: "/images/poly-and-olly/13-unity-ch1-overview.webp",
      tag: "UNITY 6 · CH. 1 OVERVIEW",
      caption:
        "Chapter 1 Floating Island panoramic twilight archipelago featuring suspended grass islands, geodesic dome trees, and the multi-stage Glass Bridge.",
    },
    {
      src: "/images/poly-and-olly/14-unity-ch1-glass-bridge.webp",
      tag: "UNITY 6 · CH. 1 PUZZLE",
      caption:
        "Chapter 1 Stage 1 Glass Bridge — twin cyan/gold cooperative floor pads leading into parallel 2D geometry shape-recognition tile lanes.",
    },
    {
      src: "/images/poly-and-olly/15-unity-ch1-updraft-fan.webp",
      tag: "UNITY 6 · CH. 1 CO-OP FAN",
      caption:
        "Chapter 1 cooperative Slam Button paired with the giant folded palm-leaf Updraft Wind Fan suspended across the twilight floating islands.",
    },
    {
      src: "/images/poly-and-olly/16-unity-ch1-pendulums.webp",
      tag: "UNITY 6 · CH. 1 OBSTACLES",
      caption:
        "Chapter 1 obstacle course linking swinging red pendulums and rhythmic glowing yellow timing tiles over the starry twilight sky.",
    },
    {
      src: "/images/poly-and-olly/10-unity-ch2-snow-valley.webp",
      tag: "UNITY 6 · CH. 2 SNOW VALLEY",
      caption:
        "Chapter 2 Snowy Paper Valley summit view with crisp faceted snow cliffs, glowing lantern trails, and cooperative beacon landmarks.",
    },
    {
      src: "/images/poly-and-olly/17-unity-ch2-cryo-fold.webp",
      tag: "UNITY 6 · CH. 2 CRYO-FOLD",
      caption:
        "Chapter 2 Cryo-Fold rising ice bridge stepping across the frozen valley toward the suspended Capsule Roller-Coaster track.",
    },
    {
      src: "/images/poly-and-olly/06-unity-coop-arrival.webp",
      tag: "UNITY 6 · CH. 3 CO-OP DUO",
      caption:
        "Poly and Olly arriving together in the sunlit Chapter 3 desert camp plaza surrounded by papercraft awnings, pottery, and warm campfire lighting.",
    },
    {
      src: "/images/poly-and-olly/07-unity-sun-altar.webp",
      tag: "UNITY 6 · CH. 3 SUN ALTAR",
      caption:
        "Poly holding the Sun Altar pressure plate in Unity Play Mode to keep the Mirage Relay Bridge extended across the canyon chasm.",
    },
    {
      src: "/images/poly-and-olly/18-unity-ch3-ferry.webp",
      tag: "UNITY 6 · CH. 3 OASIS FERRY",
      caption:
        "Poly riding the moving Sandstone Ferry across the turquoise canyon oasis while collecting coin trails toward the upper ruins.",
    },
    {
      src: "/images/poly-and-olly/08-unity-ch3-canyon.webp",
      tag: "UNITY 6 · CH. 3 GOD-RAYS",
      caption:
        "Chapter 3 Arid Canyon vista showcasing custom volumetric god-rays, layered sandstone cliffs, and the Ruined Recall Bridge landmark.",
    },
    {
      src: "/images/poly-and-olly/09-unity-netbuild-vfx.webp",
      tag: "UNITY 6 · NETBUILD VFX",
      caption:
        "Real-time Desert Citadel monument materialization driven by the custom Ch3_MagicMaterializeLit URP HLSL shader upon solving a 3D net puzzle.",
    },
    {
      src: "/images/poly-and-olly/12-blender-mechanics-kit.webp",
      tag: "BLENDER 5.2 · MECHANICS KIT",
      caption:
        "Thirteen-piece Chapter 3 cooperative mechanics kit in Blender — Recall Bridge segments, Sun Altar, Quicksand slab, Ferry, and rune flags.",
    },
  ],
};
