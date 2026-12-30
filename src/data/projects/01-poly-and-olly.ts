import type { Project } from "@/types/project";

export const polyAndOllyProject: Project = {
  slug: "poly-and-olly",
  index: "01",
  title: "Poly & Olly (The Missing Pages)",
  subtitle: "3D Co-op Puzzle Platformer",
  category: "Games",
  statusBadge: "In Development · Final Project",
  role: "Unity Gameplay, 3D Character & Technical Artist",
  timeline: "2025 to Present",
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
    "A five chapter local co-op puzzle platformer with a stylized papercraft world for elementary students in grades 4 to 6. Two players control Poly and Olly, combining size shifting and telekinesis to rebuild missing geometry chapters across floating islands, snowy valleys, and desert ruins.",
  technicalHighlights: [
    "Local 2 player co-op with split keyboard or dual gamepads. Poly shifts between 3 sizes (0.33x, 1.0x, 1.5x) and slams switches, while Olly lifts and snaps objects from up to 8 meters away.",
    "Rigged Poly and Olly in Blender 5.2 (5,795 faces, 2048x2048 Cycles atlas) on a 61 bone Mixamo skeleton, baking skirt and braided hair cloth physics cleanly into FK keyframes.",
    "Built modular low-poly papercraft kits in Blender Python (62 jungle assets, 175 snow valley meshes, 23 desert mechanics) paired with Unity C# scripts to speed up level assembly.",
    "Wrote custom URP HLSL shaders for monument materialization, waving banners, quicksand dissolve, and desert canyon god rays.",
  ],
  visualMotif: "coop",
  thumbnail: "/images/poly-and-olly/00-cover-wide.webp",
  links: {
    github: "https://github.com/hakimarzuq/polyandolly_TheMissingPages",
  },
  pipelineIntro:
    "From Blender 5.2 characters and papercraft kits to Unity 6 co-op gameplay and custom shaders.",
  pipeline: [
    {
      index: "01",
      stage: "Characters",
      tool: "Blender 5.2",
      title: "Character Atlas & Cloth Bake",
      detail:
        "Sculpted outfits and braided pigtails, baked 2K Cycles textures, and baked cloth physics into 61 bone FK rigs.",
    },
    {
      index: "02",
      stage: "Assets",
      tool: "Blender bpy",
      title: "Modular Papercraft Kits",
      detail:
        "Generated low-poly props, terrain modules, and desert puzzle pieces with Blender Python scripts.",
    },
    {
      index: "03",
      stage: "Tooling",
      tool: "Unity Editor C#",
      title: "Level Builder Scripts",
      detail:
        "Automated terrain dressing, lantern rows, and canyon layouts using custom C# Editor tools.",
    },
    {
      index: "04",
      stage: "Gameplay",
      tool: "Unity 6 · C#",
      title: "Co-op Abilities",
      detail:
        "Built Poly's size shifting, Olly's 8m telekinesis, dynamic co-op camera framing, and puzzle sockets.",
    },
    {
      index: "05",
      stage: "Shaders",
      tool: "URP HLSL",
      title: "Materialize & Desert VFX",
      detail:
        "Wrote HLSL shaders for monument reveals, wind sway flags, quicksand dissolve, and canyon god rays.",
    },
    {
      index: "06",
      stage: "Testing",
      tool: "Play Mode QA",
      title: "Gameplay Checks",
      detail:
        "Tested co-op bridges, shockwaves, ferry crossings, and monument reveals with scripted Unity Play Mode runs.",
    },
  ],
  systems: [
    {
      label: "Local 2 Player Input",
      detail:
        "CoopInputManager supports two gamepads, gamepad plus keyboard, or split keyboard (WASD and Arrow keys) with instant character pairing.",
    },
    {
      label: "Poly: Size Shifting",
      detail:
        "Switch between Small (0.333x) for tight paths, Normal (1.0x) for jumping, and Large (1.5x) for heavy floor buttons and counterweights.",
    },
    {
      label: "Olly: Telekinesis",
      detail:
        "Grab and carry geometric relics or movable blocks from up to 8 meters away, then snap them straight into puzzle sockets.",
    },
    {
      label: "3D Math Puzzles",
      detail:
        "Turns grades 4 to 6 geometry into interactive puzzles like glass shape bridges, 3D solid beacons, NetBuild monuments, and hints from Mr. Kalkulator.",
    },
  ],
  codeIntro:
    "A few Unity C# gameplay scripts and a custom URP HLSL shader from the project.",
  codeSnippets: [
    {
      id: "poly-size-shift",
      label: "Size Shifting",
      language: "C# · Unity 6",
      filePath: "Scripts/Player/PolyController.cs",
      summary:
        "Checks ceiling clearance before letting Poly grow to Normal or Large size.",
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
        "Handles telekinetic pickup with cooldown protection and snaps held objects into nearby puzzle sockets.",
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
        "Routes gamepads or split keyboard layouts to Poly and Olly depending on who Player 1 picked.",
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
        "Drives the glowing gold and turquoise edge band as Chapter 3 NetBuild monuments materialize.",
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
      title: "Floating Island: 2D Shapes (Playable)",
      detail:
        "Twilight sky islands with a 62 piece jungle kit, intro caves, Mr. Kalkulator's tutorial, and a 4 stage Glass Bridge.",
    },
    {
      index: "02",
      title: "Snowy Paper Valley: 3D Solids (Playable)",
      detail:
        "175 snow valley meshes, a capsule coaster ride, thermal geyser lifts, rising ice bridges, and Dual Beacon summit puzzles.",
    },
    {
      index: "03",
      title: "Arid Canyon: 3D Nets (Playable)",
      detail:
        "A 1.5 km desert canyon featuring relay bridges, quicksand slabs, shockwave pillars, oasis ferries, and 3 NetBuild monuments.",
    },
    {
      index: "04",
      title: "Misty Highland: Perimeter & Area (WIP)",
      detail:
        "Core co-op puzzles and progression are playable, while environment dressing and visual polish are in progress.",
    },
    {
      index: "05",
      title: "Cloud Citadel: Surface Area & Volume (WIP)",
      detail:
        "Final spatial puzzles and gameplay loop are in place, with lighting polish and the ending sequence still in progress.",
    },
  ],
  screenshots: [
    {
      src: "/images/poly-and-olly/01-duo-studio-showcase.webp",
      tag: "BLENDER 5.2 · HERO DUO",
      caption:
        "Poly and Olly rendered together in Blender 5.2.",
    },
    {
      src: "/images/poly-and-olly/02-poly-front-3q.webp",
      tag: "BLENDER 5.2 · POLY",
      caption:
        "Front and three quarter views of Poly checking silhouette and hoodie shading.",
    },
    {
      src: "/images/poly-and-olly/03-olly-front-3q.webp",
      tag: "BLENDER 5.2 · OLLY",
      caption:
        "Front and three quarter renders of Olly (5,795 faces) with a 2K Cycles baked atlas.",
    },
    {
      src: "/images/poly-and-olly/04-olly-turnaround.webp",
      tag: "BLENDER 5.2 · TURNAROUND",
      caption:
        "Olly 360° turnaround in Blender to check proportions and texture seams.",
    },
    {
      src: "/images/poly-and-olly/05-olly-cloth-bake.webp",
      tag: "BLENDER 5.2 · CLOTH BAKE",
      caption:
        "Skirt and braided hair physics baked into 61 bone FK keyframes for Unity.",
    },
    {
      src: "/images/poly-and-olly/11-blender-living-props.webp",
      tag: "BLENDER 5.2 · LIVING PROPS",
      caption:
        "Chapter 3 desert props kit: awning, campfire, ceramic pots, palm, bunting, and obelisk.",
    },
    {
      src: "/images/poly-and-olly/13-unity-ch1-overview.webp",
      tag: "UNITY 6 · CH. 1 OVERVIEW",
      caption:
        "Chapter 1 twilight floating islands and the Glass Bridge path.",
    },
    {
      src: "/images/poly-and-olly/14-unity-ch1-glass-bridge.webp",
      tag: "UNITY 6 · CH. 1 PUZZLE",
      caption:
        "Chapter 1 Glass Bridge with co-op floor pads and 2D shape tile lanes.",
    },
    {
      src: "/images/poly-and-olly/15-unity-ch1-updraft-fan.webp",
      tag: "UNITY 6 · CH. 1 CO-OP FAN",
      caption:
        "Co-op slam button linked to a giant palm leaf wind fan.",
    },
    {
      src: "/images/poly-and-olly/16-unity-ch1-pendulums.webp",
      tag: "UNITY 6 · CH. 1 OBSTACLES",
      caption:
        "Swinging pendulums and timed glowing tiles above the twilight sky.",
    },
    {
      src: "/images/poly-and-olly/10-unity-ch2-snow-valley.webp",
      tag: "UNITY 6 · CH. 2 SNOW VALLEY",
      caption:
        "Chapter 2 Snowy Paper Valley summit with lantern paths and beacon landmarks.",
    },
    {
      src: "/images/poly-and-olly/17-unity-ch2-cryo-fold.webp",
      tag: "UNITY 6 · CH. 2 CRYO FOLD",
      caption:
        "Rising Cryo Fold ice bridge leading toward the suspended coaster track.",
    },
    {
      src: "/images/poly-and-olly/06-unity-coop-arrival.webp",
      tag: "UNITY 6 · CH. 3 CO-OP DUO",
      caption:
        "Poly and Olly arriving at the Chapter 3 desert camp plaza.",
    },
    {
      src: "/images/poly-and-olly/07-unity-sun-altar.webp",
      tag: "UNITY 6 · CH. 3 SUN ALTAR",
      caption:
        "Poly holding the Sun Altar plate so the Mirage Relay Bridge stays extended.",
    },
    {
      src: "/images/poly-and-olly/18-unity-ch3-ferry.webp",
      tag: "UNITY 6 · CH. 3 OASIS FERRY",
      caption:
        "Crossing the turquoise canyon oasis on the moving sandstone ferry.",
    },
    {
      src: "/images/poly-and-olly/08-unity-ch3-canyon.webp",
      tag: "UNITY 6 · CH. 3 GOD RAYS",
      caption:
        "Chapter 3 canyon view with custom volumetric god rays and sandstone cliffs.",
    },
    {
      src: "/images/poly-and-olly/09-unity-netbuild-vfx.webp",
      tag: "UNITY 6 · NETBUILD VFX",
      caption:
        "Desert monument materializing in real time after solving a 3D net puzzle.",
    },
    {
      src: "/images/poly-and-olly/12-blender-mechanics-kit.webp",
      tag: "BLENDER 5.2 · MECHANICS KIT",
      caption:
        "Chapter 3 desert mechanics kit built in Blender: bridge segments, altar, quicksand, ferry, and flags.",
    },
  ],
};
