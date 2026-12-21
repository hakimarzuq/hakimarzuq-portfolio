import type { ProjectVisualMotif } from "@/types/project";

// Exact 16:9 virtual coordinate space (matches 1920x1080 backing canvas & 3D panel aspect 1:1)
export const POSTER_VIRTUAL_W = 2048;
export const POSTER_VIRTUAL_H = 1152;

const W = POSTER_VIRTUAL_W;
const H = POSTER_VIRTUAL_H;
const LEGACY_H = 920;
const Y_OFFSET = (H - LEGACY_H) * 0.5; // +116px centers 920px artwork inside 1152px

function drawCoopPoster(ctx: CanvasRenderingContext2D) {
  // 01 Poly & Olly — Deep Obsidian Studio Sculpture (Dark)
  ctx.fillStyle = "#070708";
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.translate(0, Y_OFFSET);

  const spot = ctx.createRadialGradient(1024, 360, 40, 1024, 460, 740);
  spot.addColorStop(0, "rgba(255,255,255,0.13)");
  spot.addColorStop(0.55, "rgba(255,255,255,0.025)");
  spot.addColorStop(1, "rgba(7,7,8,0)");
  ctx.fillStyle = spot;
  ctx.fillRect(0, -Y_OFFSET, W, H);

  ctx.strokeStyle = "rgba(255,255,255,0.13)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.ellipse(1024, 455, 520, 195, -0.05, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "rgba(255,255,255,0.22)";
  ctx.beginPath();
  ctx.ellipse(1024, 455, 345, 132, 0.06, 0, Math.PI * 2);
  ctx.stroke();

  // Faceted origami prism (Poly)
  const polyGrad = ctx.createLinearGradient(640, 240, 910, 620);
  polyGrad.addColorStop(0, "#ffffff");
  polyGrad.addColorStop(0.62, "#d0d0d4");
  polyGrad.addColorStop(1, "#4a4a52");
  ctx.fillStyle = polyGrad;
  ctx.beginPath();
  ctx.moveTo(785, 240);
  ctx.lineTo(955, 368);
  ctx.lineTo(890, 585);
  ctx.lineTo(680, 585);
  ctx.lineTo(615, 368);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "rgba(255,255,255,0.34)";
  ctx.beginPath();
  ctx.moveTo(785, 240);
  ctx.lineTo(955, 368);
  ctx.lineTo(785, 438);
  ctx.lineTo(615, 368);
  ctx.closePath();
  ctx.fill();

  // Matte studio sphere (Olly)
  const sphereGrad = ctx.createRadialGradient(1205, 350, 18, 1265, 435, 196);
  sphereGrad.addColorStop(0, "#ffffff");
  sphereGrad.addColorStop(0.45, "#a3a3ab");
  sphereGrad.addColorStop(0.84, "#1e1e23");
  sphereGrad.addColorStop(1, "#08080a");
  ctx.fillStyle = sphereGrad;
  ctx.beginPath();
  ctx.arc(1260, 435, 170, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.26)";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.restore();
}

function drawCombatPoster(ctx: CanvasRenderingContext2D) {
  // 02 AetherBlade — Stark Gallery White Brutalist Slash Poster fallback (Light)
  ctx.fillStyle = "#fafaf8";
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.translate(0, Y_OFFSET);

  ctx.save();
  ctx.fillStyle = "#0a0a0b";
  ctx.font = '600 260px "Manrope", system-ui, sans-serif';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("Aether", W * 0.49, LEGACY_H * 0.48);
  ctx.restore();

  ctx.save();
  ctx.fillStyle = "#fafaf8";
  ctx.beginPath();
  ctx.moveTo(220, 680);
  ctx.quadraticCurveTo(1010, 320, 1860, 175);
  ctx.quadraticCurveTo(1080, 415, 310, 748);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = "#0a0a0b";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(240, 706);
  ctx.quadraticCurveTo(1045, 362, 1845, 192);
  ctx.stroke();
  ctx.restore();

  ctx.strokeStyle = "rgba(10,10,11,0.14)";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(W * 0.5, LEGACY_H * 0.49, 250, 0, Math.PI * 2);
  ctx.stroke();

  ctx.restore();
}

function drawHorrorPoster(ctx: CanvasRenderingContext2D) {
  // 03 Niskala — Atmospheric Lunar Eclipse & Arched Threshold fallback (Dark)
  ctx.fillStyle = "#050506";
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.translate(0, Y_OFFSET);

  const halo = ctx.createRadialGradient(1024, 420, 120, 1024, 420, 440);
  halo.addColorStop(0, "rgba(255,255,255,0.28)");
  halo.addColorStop(0.35, "rgba(255,255,255,0.06)");
  halo.addColorStop(1, "rgba(5,5,6,0)");
  ctx.fillStyle = halo;
  ctx.fillRect(0, -Y_OFFSET, W, H);

  ctx.fillStyle = "#050506";
  ctx.beginPath();
  ctx.arc(1024, 420, 168, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.88)";
  ctx.lineWidth = 2.4;
  ctx.stroke();

  ctx.fillStyle = "#020203";
  ctx.beginPath();
  ctx.moveTo(936, 820);
  ctx.lineTo(936, 556);
  ctx.arc(1024, 556, 88, Math.PI, 0, false);
  ctx.lineTo(1112, 820);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.26)";
  ctx.lineWidth = 1.4;
  ctx.stroke();

  ctx.strokeStyle = "rgba(255,255,255,0.14)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(280, 420);
  ctx.lineTo(800, 420);
  ctx.moveTo(1248, 420);
  ctx.lineTo(1768, 420);
  ctx.stroke();

  ctx.restore();
}

function drawDioramaPoster(ctx: CanvasRenderingContext2D) {
  // 04 Stylized 3D Art — Split Shaded / Wireframe Polyhedron on Porcelain White (Light)
  ctx.fillStyle = "#f2f2ef";
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = "rgba(10,10,11,0.055)";
  ctx.lineWidth = 1;
  for (let x = 96; x < W; x += 96) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, H);
    ctx.stroke();
  }
  for (let y = 96; y < H; y += 96) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }

  const cx = W * 0.5;
  const cy = H * 0.5;
  const r = 285;
  const pts = [
    [cx, cy - r],
    [cx + r * 0.88, cy - r * 0.46],
    [cx + r * 0.88, cy + r * 0.46],
    [cx, cy + r],
    [cx - r * 0.88, cy + r * 0.46],
    [cx - r * 0.88, cy - r * 0.46],
  ];

  ctx.fillStyle = "#0a0a0b";
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  ctx.lineTo(pts[3][0], pts[3][1]);
  ctx.lineTo(pts[4][0], pts[4][1]);
  ctx.lineTo(pts[5][0], pts[5][1]);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = "#0a0a0b";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath();
  ctx.stroke();

  ctx.strokeStyle = "rgba(10,10,11,0.48)";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  ctx.lineTo(pts[3][0], pts[3][1]);
  ctx.moveTo(pts[1][0], pts[1][1]);
  ctx.lineTo(pts[4][0], pts[4][1]);
  ctx.moveTo(pts[2][0], pts[2][1]);
  ctx.lineTo(pts[5][0], pts[5][1]);
  ctx.moveTo(cx, cy - r * 0.5);
  ctx.lineTo(pts[1][0], pts[1][1]);
  ctx.lineTo(cx, cy + r * 0.5);
  ctx.stroke();

  ctx.font = '400 22px "IBM Plex Mono", monospace';
  ctx.fillStyle = "rgba(10,10,11,0.58)";
  ctx.textAlign = "left";
  ctx.fillText("REAL-TIME .GLB", cx + 310, cy - 16);
  ctx.fillText("SHADED — WIREFRAME", cx + 310, cy + 22);
}

function drawWeb3dPoster(ctx: CanvasRenderingContext2D) {
  // 05 Interactive 3D Portfolio — Iconic Swiss Specimen Tile (Dark)
  ctx.fillStyle = "#08080a";
  ctx.fillRect(0, 0, W, H);

  const box = 520;
  const bx = (W - box) / 2;
  const by = (H - box) / 2;

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(bx, by, box, box);

  ctx.fillStyle = "#08080a";
  ctx.font = '500 380px "Manrope", system-ui, sans-serif';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("h", W / 2, by + box / 2 + 12);

  ctx.font = '400 22px "IBM Plex Mono", monospace';
  ctx.fillStyle = "rgba(255,255,255,0.6)";
  ctx.textAlign = "right";
  ctx.fillText("HAKIMARZUQ.MY.ID", bx - 48, by + 40);
  ctx.fillText("WEBGL / GLSL", bx - 48, by + 78);

  ctx.textAlign = "left";
  ctx.fillText("LIGHTROOM ORBIT", bx + box + 48, by + box - 48);
  ctx.fillText("60 FPS STUDIO", bx + box + 48, by + box - 12);
}

function drawFullstackPoster(ctx: CanvasRenderingContext2D) {
  // 06 Full-Stack Systems — Swiss Architectural Composition (Light)
  ctx.fillStyle = "#f4f4f1";
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.translate(0, Y_OFFSET);

  ctx.fillStyle = "#0a0a0b";
  ctx.fillRect(340, 224, 960, 456);

  ctx.strokeStyle = "#0a0a0b";
  ctx.lineWidth = 2;
  ctx.strokeRect(1350, 224, 358, 456);

  ctx.fillStyle = "#ffffff";
  ctx.font = '500 54px "Manrope", system-ui, sans-serif';
  ctx.textAlign = "left";
  ctx.fillText("Dentalink", 396, 326);
  ctx.font = '400 20px "IBM Plex Mono", monospace';
  ctx.fillStyle = "rgba(255,255,255,0.68)";
  ctx.fillText("FLUTTER · LARAVEL · MYSQL", 396, 374);

  ctx.fillStyle = "#0a0a0b";
  ctx.font = '400 20px "IBM Plex Mono", monospace';
  ctx.fillText("MOBILE", 1390, 286);
  ctx.fillText("CLINIC", 1390, 320);
  ctx.fillText("SYSTEM", 1390, 354);

  ctx.restore();
}

const POSTER_RENDERERS: Record<
  ProjectVisualMotif,
  (ctx: CanvasRenderingContext2D) => void
> = {
  coop: drawCoopPoster,
  combat: drawCombatPoster,
  horror: drawHorrorPoster,
  diorama: drawDioramaPoster,
  web3d: drawWeb3dPoster,
  fullstack: drawFullstackPoster,
};

export function drawEditorialPoster(
  ctx: CanvasRenderingContext2D,
  motif: ProjectVisualMotif
) {
  const render = POSTER_RENDERERS[motif] ?? drawFullstackPoster;
  render(ctx);
}
