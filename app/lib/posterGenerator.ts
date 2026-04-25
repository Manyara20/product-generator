import { ProductData, StoreConfig } from "@/app/types";

const W = 900;
const H = 1200;

function hexToRgb(hex: string): [number, number, number] {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return [r, g, b];
}

function hexToRgba(hex: string, alpha: number): string {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r},${g},${b},${alpha})`;
}

function darkenHex(hex: string, factor: number): string {
  const [r, g, b] = hexToRgb(hex);
  return `rgb(${Math.round(r * factor)},${Math.round(g * factor)},${Math.round(b * factor)})`;
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): number {
  const words = text.split(" ");
  let line = "";
  let currentY = y;

  for (let i = 0; i < words.length; i++) {
    const testLine = line + words[i] + " ";
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && i > 0) {
      ctx.fillText(line.trim(), x, currentY);
      line = words[i] + " ";
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), x, currentY);
  return currentY + lineHeight;
}

async function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

// ── Geometry helpers ──────────────────────────────────────────────────────────

function drawHexagon(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number) {
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3 - Math.PI / 6;
    if (i === 0) ctx.moveTo(cx + r * Math.cos(a), cy + r * Math.sin(a));
    else ctx.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a));
  }
  ctx.closePath();
}

function drawStar5(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  outerR: number,
  innerR: number,
  color: string
) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 5 - Math.PI / 2;
    const r = i % 2 === 0 ? outerR : innerR;
    if (i === 0) ctx.moveTo(x + r * Math.cos(a), y + r * Math.sin(a));
    else ctx.lineTo(x + r * Math.cos(a), y + r * Math.sin(a));
  }
  ctx.closePath();
  ctx.fill();
}

function drawSparkle4(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  color: string
) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const rad = i % 2 === 0 ? r : r * 0.28;
    if (i === 0) ctx.moveTo(x + rad * Math.cos(a), y + rad * Math.sin(a));
    else ctx.lineTo(x + rad * Math.cos(a), y + rad * Math.sin(a));
  }
  ctx.closePath();
  ctx.fill();
}

function drawTinyHeart(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  s: number,
  color: string
) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y + s * 0.35);
  ctx.bezierCurveTo(x, y - s * 0.25, x - s, y - s * 0.25, x - s, y + s * 0.3);
  ctx.bezierCurveTo(x - s, y + s * 0.8, x, y + s * 1.2, x, y + s * 1.2);
  ctx.bezierCurveTo(x, y + s * 1.2, x + s, y + s * 0.8, x + s, y + s * 0.3);
  ctx.bezierCurveTo(x + s, y - s * 0.25, x, y - s * 0.25, x, y + s * 0.35);
  ctx.closePath();
  ctx.fill();
}

// ── Backgrounds ───────────────────────────────────────────────────────────────

function drawCabelloBackground(ctx: CanvasRenderingContext2D, _config: StoreConfig) {
  // ── White base with subtle tint ──────────────────────────────────────────
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, W, H);

  const tint = ctx.createLinearGradient(0, 0, W, H);
  tint.addColorStop(0, "rgba(235,245,255,0.45)");
  tint.addColorStop(1, "rgba(255,235,252,0.45)");
  ctx.fillStyle = tint;
  ctx.fillRect(0, 0, W, H);

  // ── Hexagonal grid ───────────────────────────────────────────────────────
  ctx.save();
  ctx.globalAlpha = 0.055;
  ctx.strokeStyle = "#2596be";
  ctx.lineWidth = 1;
  const hexR = 42;
  const hexW = hexR * 2;
  const hexH = hexR * Math.sqrt(3);
  for (let row = -1; row * hexH < H + hexH; row++) {
    for (let col = -1; col * (hexW * 0.75) < W + hexW; col++) {
      const cx = col * hexW * 0.75;
      const cy = row * hexH + (col % 2 === 0 ? 0 : hexH / 2);
      drawHexagon(ctx, cx, cy, hexR);
      ctx.stroke();
    }
  }
  ctx.restore();

  // ── Corner filled geometry ───────────────────────────────────────────────

  // Top-left: overlapping translucent circles
  ctx.save();
  ([
    [0, 0, 190, "#2596be", 0.09],
    [80, 0, 140, "#d022b8", 0.07],
    [0, 90, 130, "#a01b88", 0.07],
  ] as [number, number, number, string, number][]).forEach(([cx, cy, r, col, a]) => {
    ctx.globalAlpha = a;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();

  // Bottom-right: mirrored circles
  ctx.save();
  ([
    [W, H, 190, "#d022b8", 0.09],
    [W - 80, H, 140, "#2596be", 0.07],
    [W, H - 90, 130, "#a01b88", 0.07],
  ] as [number, number, number, string, number][]).forEach(([cx, cy, r, col, a]) => {
    ctx.globalAlpha = a;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();

  // Top-right: filled triangle
  ctx.save();
  ctx.globalAlpha = 0.07;
  ctx.fillStyle = "#2596be";
  ctx.beginPath();
  ctx.moveTo(W, 0);
  ctx.lineTo(W - 220, 0);
  ctx.lineTo(W, 220);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Bottom-left: filled triangle
  ctx.save();
  ctx.globalAlpha = 0.07;
  ctx.fillStyle = "#a01b88";
  ctx.beginPath();
  ctx.moveTo(0, H);
  ctx.lineTo(220, H);
  ctx.lineTo(0, H - 220);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // ── Scattered mid-field geometric accents ────────────────────────────────

  // Outlined diamonds
  const diamonds: [number, number, string][] = [
    [148, 380, "#2596be"], [748, 195, "#d022b8"],
    [820, 680, "#a01b88"], [245, 890, "#2596be"],
    [598, 1090, "#d022b8"], [68, 640, "#a01b88"],
    [852, 1010, "#2596be"],
  ];
  ctx.save();
  ctx.globalAlpha = 0.1;
  ctx.lineWidth = 1.8;
  diamonds.forEach(([dx, dy, col]) => {
    ctx.strokeStyle = col;
    ctx.beginPath();
    ctx.moveTo(dx, dy - 22);
    ctx.lineTo(dx + 14, dy);
    ctx.lineTo(dx, dy + 22);
    ctx.lineTo(dx - 14, dy);
    ctx.closePath();
    ctx.stroke();
  });
  ctx.restore();

  // Small filled triangles
  const tris: [number, number, string][] = [
    [380, 285, "#d022b8"], [695, 450, "#2596be"],
    [195, 620, "#a01b88"], [545, 830, "#2596be"],
    [850, 360, "#d022b8"], [430, 1115, "#a01b88"],
  ];
  ctx.save();
  ctx.globalAlpha = 0.08;
  tris.forEach(([tx, ty, col]) => {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(tx, ty - 18);
    ctx.lineTo(tx + 16, ty + 10);
    ctx.lineTo(tx - 16, ty + 10);
    ctx.closePath();
    ctx.fill();
  });
  ctx.restore();

  // Diagonal accent lines (bottom-left to top-right sweep)
  ctx.save();
  ctx.globalAlpha = 0.06;
  ctx.lineWidth = 1.2;
  const lineGradDiag = ctx.createLinearGradient(0, H, W, 0);
  lineGradDiag.addColorStop(0, "#a01b88");
  lineGradDiag.addColorStop(0.5, "#d022b8");
  lineGradDiag.addColorStop(1, "#2596be");
  ctx.strokeStyle = lineGradDiag;
  for (let i = -4; i <= 8; i++) {
    const offset = i * 130;
    ctx.beginPath();
    ctx.moveTo(offset, H);
    ctx.lineTo(offset + H, 0);
    ctx.stroke();
  }
  ctx.restore();

  // ── Top & bottom gradient bars ───────────────────────────────────────────
  const bar = ctx.createLinearGradient(0, 0, W, 0);
  bar.addColorStop(0, "#2596be");
  bar.addColorStop(0.5, "#d022b8");
  bar.addColorStop(1, "#a01b88");
  ctx.fillStyle = bar;
  ctx.fillRect(0, 0, W, 12);
  ctx.fillRect(0, H - 12, W, 12);
}

function drawProtouchBackground(ctx: CanvasRenderingContext2D) {
  // White base with subtle blue tint
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, W, H);

  const tint = ctx.createLinearGradient(0, 0, W, H);
  tint.addColorStop(0, "rgba(235,248,255,0.55)");
  tint.addColorStop(1, "rgba(224,242,254,0.45)");
  ctx.fillStyle = tint;
  ctx.fillRect(0, 0, W, H);

  // Fine grid (graph paper)
  ctx.save();
  ctx.globalAlpha = 0.055;
  ctx.strokeStyle = "#2596be";
  ctx.lineWidth = 0.8;
  for (let x = 0; x < W; x += 36) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
  }
  for (let y = 0; y < H; y += 36) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  }
  ctx.restore();

  // Circuit trace lines (right-angle paths)
  ctx.save();
  ctx.globalAlpha = 0.13;
  ctx.strokeStyle = "#0ea5e9";
  ctx.lineWidth = 1.5;
  ctx.lineCap = "square";
  const traces: [number, number][][] = [
    [[60, 155], [200, 155], [200, 285], [360, 285]],
    [[360, 285], [360, 185], [510, 185]],
    [[130, 390], [130, 505], [270, 505]],
    [[700, 210], [840, 210], [840, 330]],
    [[840, 330], [720, 330], [720, 445], [840, 445]],
    [[110, 810], [255, 810], [255, 925], [440, 925]],
    [[610, 860], [750, 860], [750, 955]],
    [[395, 610], [545, 610], [545, 690], [700, 690]],
    [[60, 640], [170, 640], [170, 730]],
    [[820, 580], [820, 700], [680, 700]],
  ];
  traces.forEach((trace) => {
    ctx.beginPath();
    trace.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
    ctx.stroke();
  });
  ctx.restore();

  // Circuit nodes at trace junctions
  const nodes = [
    [200, 155], [200, 285], [360, 285], [360, 185],
    [840, 210], [840, 330], [720, 330], [720, 445],
    [130, 505], [255, 810], [255, 925], [750, 860],
    [395, 610], [545, 610], [545, 690], [700, 690],
    [170, 640], [820, 700],
  ];
  ctx.save();
  nodes.forEach(([nx, ny]) => {
    ctx.globalAlpha = 0.22;
    ctx.fillStyle = "#2596be";
    ctx.beginPath();
    ctx.arc(nx, ny, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 0.08;
    ctx.beginPath();
    ctx.arc(nx, ny, 10, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();

  // Corner concentric tech rings
  const corners: [number, number][] = [[0, 0], [W, 0], [0, H], [W, H]];
  ctx.save();
  corners.forEach(([cx, cy]) => {
    [130, 85, 48].forEach((r, i) => {
      ctx.globalAlpha = 0.035 + i * 0.018;
      ctx.strokeStyle = i % 2 === 0 ? "#2596be" : "#0ea5e9";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    });
  });
  ctx.restore();

  // Corner filled triangles
  ctx.save();
  ctx.globalAlpha = 0.07;
  ctx.fillStyle = "#2596be";
  ctx.beginPath(); ctx.moveTo(W, 0); ctx.lineTo(W - 200, 0); ctx.lineTo(W, 200); ctx.closePath(); ctx.fill();
  ctx.globalAlpha = 0.06;
  ctx.fillStyle = "#0ea5e9";
  ctx.beginPath(); ctx.moveTo(0, H); ctx.lineTo(200, H); ctx.lineTo(0, H - 200); ctx.closePath(); ctx.fill();
  ctx.restore();

  // Scattered outlined diamonds
  ctx.save();
  ctx.globalAlpha = 0.09;
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = "#2596be";
  [[148,380],[748,195],[820,680],[245,890],[598,1090],[68,640],[852,1010]].forEach(([dx, dy]) => {
    ctx.beginPath();
    ctx.moveTo(dx, dy - 18); ctx.lineTo(dx + 12, dy); ctx.lineTo(dx, dy + 18); ctx.lineTo(dx - 12, dy);
    ctx.closePath(); ctx.stroke();
  });
  ctx.restore();

  // Top & bottom gradient bars
  const bar = ctx.createLinearGradient(0, 0, W, 0);
  bar.addColorStop(0, "#2596be");
  bar.addColorStop(0.5, "#0ea5e9");
  bar.addColorStop(1, "#2596be");
  ctx.fillStyle = bar;
  ctx.fillRect(0, 0, W, 10);
  ctx.fillRect(0, H - 10, W, 10);
}

// ── Watermark ─────────────────────────────────────────────────────────────────

async function drawWatermark(ctx: CanvasRenderingContext2D, watermarkSrc: string) {
  try {
    const img = await loadImage(watermarkSrc);
    const size = 110;
    const x = W - size - 28;
    const y = H - size - 28;

    ctx.save();
    ctx.globalAlpha = 0.22;
    ctx.beginPath();
    ctx.arc(x + size / 2, y + size / 2, size / 2, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(img, x, y, size, size);
    ctx.restore();
  } catch {
    // non-fatal
  }
}

// ── Headers ───────────────────────────────────────────────────────────────────

function drawCabelloHeader(ctx: CanvasRenderingContext2D, config: StoreConfig) {
  // Store name badge — compact
  roundRect(ctx, 36, 18, 272, 44, 22);
  const badgeGrad = ctx.createLinearGradient(36, 18, 308, 62);
  badgeGrad.addColorStop(0, "#2596be");
  badgeGrad.addColorStop(1, "#d022b8");
  ctx.fillStyle = badgeGrad;
  ctx.fill();

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 18px 'Geist', system-ui, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(config.name, 54, 46);

  // Category pill
  roundRect(ctx, W - 208, 18, 180, 40, 20);
  const pillGrad = ctx.createLinearGradient(W - 208, 0, W - 28, 0);
  pillGrad.addColorStop(0, "rgba(37,150,190,0.15)");
  pillGrad.addColorStop(1, "rgba(208,34,184,0.15)");
  ctx.fillStyle = pillGrad;
  ctx.fill();
  ctx.strokeStyle = "#d022b8";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  const catTextGrad = ctx.createLinearGradient(W - 208, 0, W - 28, 0);
  catTextGrad.addColorStop(0, "#2596be");
  catTextGrad.addColorStop(1, "#d022b8");
  ctx.fillStyle = catTextGrad;
  ctx.font = "bold italic 13px Georgia, 'Times New Roman', serif";
  ctx.textAlign = "center";
  ctx.fillText("✦ " + config.category + " ✦", W - 118, 43);

  // Tagline — compact
  ctx.fillStyle = "#5060a8";
  ctx.font = "italic 13px Georgia, serif";
  ctx.textAlign = "left";
  ctx.fillText(`"${config.tagline}"`, 38, 74);
}

function drawProtouchHeader(ctx: CanvasRenderingContext2D, config: StoreConfig) {
  ctx.font = "bold 30px 'Geist', system-ui, sans-serif";
  ctx.textAlign = "left";
  ctx.fillStyle = "#0f172a";
  ctx.fillText("PRO", 44, 54);

  ctx.fillStyle = "#2596be";
  ctx.fillText("TOUCH", 44 + ctx.measureText("PRO").width + 5, 54);

  const lineGrad = ctx.createLinearGradient(44, 62, 260, 62);
  lineGrad.addColorStop(0, "#2596be");
  lineGrad.addColorStop(1, "transparent");
  ctx.fillStyle = lineGrad;
  ctx.fillRect(44, 62, 200, 2);

  ctx.fillStyle = "#1e4a6e";
  ctx.font = "13px system-ui, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(config.tagline, 44, 78);

  roundRect(ctx, W - 208, 18, 180, 40, 6);
  ctx.fillStyle = "rgba(37,150,190,0.12)";
  ctx.fill();
  ctx.strokeStyle = "#2596be";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = "#2596be";
  ctx.font = "bold 13px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(config.category.toUpperCase(), W - 118, 43);
}

// ── Product images ────────────────────────────────────────────────────────────

function drawProductImageCabello(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  badge?: string
) {
  const imgX = 40;
  const imgY = 92;
  const imgW = W - 80;
  const imgH = 660; // 55% of H=1200

  // Card shadow
  ctx.save();
  ctx.shadowColor = "rgba(208,34,184,0.18)";
  ctx.shadowBlur = 32;
  ctx.shadowOffsetY = 8;
  roundRect(ctx, imgX - 3, imgY - 3, imgW + 6, imgH + 6, 20);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.restore();

  // Card background + clipped image (contain — full image always visible)
  ctx.save();
  roundRect(ctx, imgX, imgY, imgW, imgH, 16);
  ctx.clip();

  ctx.fillStyle = "#f7f4fb";
  ctx.fillRect(imgX, imgY, imgW, imgH);

  const aspect = img.naturalWidth / img.naturalHeight;
  let dw: number, dh: number;
  if (aspect > imgW / imgH) {
    dw = imgW;
    dh = imgW / aspect;
  } else {
    dh = imgH;
    dw = imgH * aspect;
  }
  ctx.drawImage(img, imgX + (imgW - dw) / 2, imgY + (imgH - dh) / 2, dw, dh);
  ctx.restore();

  // Border glow
  ctx.save();
  ctx.strokeStyle = "#d022b8";
  ctx.lineWidth = 1.5;
  ctx.globalAlpha = 0.4;
  roundRect(ctx, imgX, imgY, imgW, imgH, 16);
  ctx.stroke();
  ctx.restore();

  // Corner sparkle
  ctx.save();
  ctx.globalAlpha = 0.8;
  drawSparkle4(ctx, imgX + imgW - 26, imgY + 26, 16, "#d022b8");
  ctx.restore();

  // Badge overlaid on bottom-left of image card
  if (badge) {
    const bW = 160, bH = 38;
    const bX = imgX + 18;
    const bY = imgY + imgH - bH - 16;
    roundRect(ctx, bX, bY, bW, bH, 19);
    const bgGrad = ctx.createLinearGradient(bX, 0, bX + bW, 0);
    bgGrad.addColorStop(0, "#2596be");
    bgGrad.addColorStop(1, "#d022b8");
    ctx.fillStyle = bgGrad;
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 15px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(badge, bX + bW / 2, bY + 25);
  }
}

function drawProductImageProtouch(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  badge?: string
) {
  const imgX = 40;
  const imgY = 95;
  const imgW = W - 80;
  const imgH = 660; // 55% of H=1200

  // Glowing card bg
  ctx.save();
  ctx.shadowColor = "rgba(37,150,190,0.45)";
  ctx.shadowBlur = 50;
  roundRect(ctx, imgX - 2, imgY - 2, imgW + 4, imgH + 4, 16);
  const cardGrad = ctx.createLinearGradient(imgX, imgY, imgX, imgY + imgH);
  cardGrad.addColorStop(0, "rgba(37,150,190,0.25)");
  cardGrad.addColorStop(1, "rgba(14,165,233,0.08)");
  ctx.fillStyle = cardGrad;
  ctx.fill();
  ctx.restore();

  // Clipped image (contain — full image always visible)
  ctx.save();
  roundRect(ctx, imgX, imgY, imgW, imgH, 14);
  ctx.clip();

  ctx.fillStyle = "#eef9ff";
  ctx.fillRect(imgX, imgY, imgW, imgH);

  const aspect = img.naturalWidth / img.naturalHeight;
  let dw: number, dh: number;
  if (aspect > imgW / imgH) {
    dw = imgW;
    dh = imgW / aspect;
  } else {
    dh = imgH;
    dw = imgH * aspect;
  }
  ctx.drawImage(img, imgX + (imgW - dw) / 2, imgY + (imgH - dh) / 2, dw, dh);
  ctx.restore();

  // Tech corner brackets
  ctx.save();
  ctx.strokeStyle = "#2596be";
  ctx.lineWidth = 2;
  ctx.globalAlpha = 0.8;
  const c = 22;
  ctx.beginPath(); ctx.moveTo(imgX + c, imgY); ctx.lineTo(imgX, imgY); ctx.lineTo(imgX, imgY + c); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(imgX + imgW - c, imgY); ctx.lineTo(imgX + imgW, imgY); ctx.lineTo(imgX + imgW, imgY + c); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(imgX + c, imgY + imgH); ctx.lineTo(imgX, imgY + imgH); ctx.lineTo(imgX, imgY + imgH - c); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(imgX + imgW - c, imgY + imgH); ctx.lineTo(imgX + imgW, imgY + imgH); ctx.lineTo(imgX + imgW, imgY + imgH - c); ctx.stroke();
  ctx.restore();

  // Badge overlaid on bottom-left of image card
  if (badge) {
    const bW = 160, bH = 38;
    const bX = imgX + 18;
    const bY = imgY + imgH - bH - 16;
    roundRect(ctx, bX, bY, bW, bH, 6);
    ctx.fillStyle = "#2596be";
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 15px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(badge, bX + bW / 2, bY + 25);
  }
}

function drawPlaceholderImage(
  ctx: CanvasRenderingContext2D,
  config: StoreConfig,
  isCabello: boolean
) {
  const imgX = 40;
  const imgY = isCabello ? 92 : 95;
  const imgW = W - 80;
  const imgH = 660; // 55% of H=1200

  roundRect(ctx, imgX, imgY, imgW, imgH, 16);
  const ph = ctx.createLinearGradient(imgX, imgY, imgX + imgW, imgY + imgH);
  if (isCabello) {
    ph.addColorStop(0, "#f0eeff");
    ph.addColorStop(1, "#ffe0f8");
  } else {
    ph.addColorStop(0, "#e0f2fe");
    ph.addColorStop(1, "#bae6fd");
  }
  ctx.fillStyle = ph;
  ctx.fill();

  ctx.fillStyle = isCabello ? "rgba(160,27,136,0.45)" : "rgba(37,150,190,0.3)";
  ctx.font = "bold 22px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("No image uploaded", W / 2, imgY + imgH / 2);
}

// ── Product info ──────────────────────────────────────────────────────────────

function drawCabelloProductInfo(ctx: CanvasRenderingContext2D, product: ProductData) {
  const baseY = 788; // image ends at y=92+660=752; 36px gap

  // Product name — dark on white
  ctx.fillStyle = "#1a0630";
  ctx.font = "bold 34px 'Geist', system-ui, sans-serif";
  ctx.textAlign = "left";
  wrapText(ctx, product.name || "Product Name", 52, baseY, W - 120, 42);

  // Divider — blue to pink
  const divGrad = ctx.createLinearGradient(52, baseY + 56, W - 52, baseY + 56);
  divGrad.addColorStop(0, "#2596be");
  divGrad.addColorStop(0.5, "#d022b8");
  divGrad.addColorStop(1, "transparent");
  ctx.fillStyle = divGrad;
  ctx.fillRect(52, baseY + 58, W - 104, 3);

  // Price badge
  const priceStr = `${product.currency || "KSh"} ${product.price || "0"}`;
  const priceX = 52;
  const priceY = baseY + 110;

  ctx.save();
  ctx.shadowColor = "#d022b8";
  ctx.shadowBlur = 18;
  roundRect(ctx, priceX - 8, priceY - 44, 230, 56, 12);
  const priceGrad = ctx.createLinearGradient(priceX, priceY - 44, priceX + 230, priceY + 12);
  priceGrad.addColorStop(0, "#2596be");
  priceGrad.addColorStop(1, "#d022b8");
  ctx.fillStyle = priceGrad;
  ctx.fill();
  ctx.restore();

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 30px 'Geist', system-ui, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(priceStr, priceX + 4, priceY);

  // Discount badge
  if (product.discount) {
    roundRect(ctx, priceX + 240, priceY - 44, 120, 56, 12);
    ctx.fillStyle = "#ef4444";
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 18px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`${product.discount}% OFF`, priceX + 300, priceY - 8);
  }

  // Description
  ctx.fillStyle = "#4a3068";
  ctx.font = "17px Georgia, serif";
  ctx.textAlign = "left";
  wrapText(ctx, product.description || "", 52, baseY + 148, W - 120, 27);
}

function drawProtouchProductInfo(ctx: CanvasRenderingContext2D, product: ProductData) {
  const baseY = 800; // image ends at y=95+660=755; 36px gap

  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 34px 'Geist', system-ui, sans-serif";
  ctx.textAlign = "left";
  wrapText(ctx, product.name || "Product Name", 52, baseY, W - 120, 42);

  const divGrad = ctx.createLinearGradient(52, baseY + 56, W - 52, baseY + 56);
  divGrad.addColorStop(0, "#2596be");
  divGrad.addColorStop(0.5, "#0ea5e9");
  divGrad.addColorStop(1, "transparent");
  ctx.fillStyle = divGrad;
  ctx.fillRect(52, baseY + 58, W - 104, 2);

  const priceStr = `${product.currency || "KSh"} ${product.price || "0"}`;
  const priceX = 52;
  const priceY = baseY + 110;

  ctx.save();
  ctx.shadowColor = "#2596be";
  ctx.shadowBlur = 20;
  roundRect(ctx, priceX - 8, priceY - 44, 250, 56, 8);
  const priceGrad = ctx.createLinearGradient(priceX, priceY - 44, priceX + 250, priceY + 12);
  priceGrad.addColorStop(0, "#2596be");
  priceGrad.addColorStop(1, "#0ea5e9");
  ctx.fillStyle = priceGrad;
  ctx.fill();
  ctx.restore();

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 30px 'Geist', system-ui, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(priceStr, priceX + 4, priceY);

  if (product.discount) {
    roundRect(ctx, priceX + 260, priceY - 44, 120, 56, 8);
    ctx.fillStyle = "#ef4444";
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 18px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`${product.discount}% OFF`, priceX + 320, priceY - 8);
  }

  ctx.fillStyle = "#1e4a6e";
  ctx.font = "17px system-ui, sans-serif";
  ctx.textAlign = "left";
  wrapText(ctx, product.description || "", 52, baseY + 148, W - 120, 27);
}

// ── Custom store drawing ──────────────────────────────────────────────────────

function drawCustomBackground(ctx: CanvasRenderingContext2D, config: StoreConfig) {
  const p = config.primaryColor;

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, W, H);

  const tint = ctx.createLinearGradient(0, 0, W, H);
  tint.addColorStop(0, hexToRgba(p, 0.05));
  tint.addColorStop(1, hexToRgba(p, 0.1));
  ctx.fillStyle = tint;
  ctx.fillRect(0, 0, W, H);

  // Hex grid
  ctx.save();
  ctx.globalAlpha = 0.055;
  ctx.strokeStyle = p;
  ctx.lineWidth = 1;
  const hexR = 42, hexW = hexR * 2, hexH = hexR * Math.sqrt(3);
  for (let row = -1; row * hexH < H + hexH; row++) {
    for (let col = -1; col * (hexW * 0.75) < W + hexW; col++) {
      const cx = col * hexW * 0.75;
      const cy = row * hexH + (col % 2 === 0 ? 0 : hexH / 2);
      drawHexagon(ctx, cx, cy, hexR);
      ctx.stroke();
    }
  }
  ctx.restore();

  // Corner circles
  ctx.save();
  ([
    [0, 0, 190, 0.09], [80, 0, 140, 0.07], [0, 90, 130, 0.07],
    [W, H, 190, 0.09], [W - 80, H, 140, 0.07], [W, H - 90, 130, 0.07],
  ] as [number, number, number, number][]).forEach(([cx, cy, r, a]) => {
    ctx.globalAlpha = a;
    ctx.fillStyle = p;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();

  // Corner triangles
  ctx.save();
  ctx.globalAlpha = 0.07;
  ctx.fillStyle = p;
  ctx.beginPath(); ctx.moveTo(W, 0); ctx.lineTo(W - 220, 0); ctx.lineTo(W, 220); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(0, H); ctx.lineTo(220, H); ctx.lineTo(0, H - 220); ctx.closePath(); ctx.fill();
  ctx.restore();

  // Diamonds
  ctx.save();
  ctx.globalAlpha = 0.1;
  ctx.lineWidth = 1.8;
  ctx.strokeStyle = p;
  [[148,380],[748,195],[820,680],[245,890],[598,1090],[68,640],[852,1010]].forEach(([dx, dy]) => {
    ctx.beginPath();
    ctx.moveTo(dx, dy-22); ctx.lineTo(dx+14, dy); ctx.lineTo(dx, dy+22); ctx.lineTo(dx-14, dy);
    ctx.closePath(); ctx.stroke();
  });
  ctx.restore();

  // Small triangles
  ctx.save();
  ctx.globalAlpha = 0.08;
  ctx.fillStyle = p;
  [[380,285],[695,450],[195,620],[545,830],[850,360],[430,1115]].forEach(([tx, ty]) => {
    ctx.beginPath();
    ctx.moveTo(tx, ty-18); ctx.lineTo(tx+16, ty+10); ctx.lineTo(tx-16, ty+10);
    ctx.closePath(); ctx.fill();
  });
  ctx.restore();

  // Diagonal lines
  ctx.save();
  ctx.globalAlpha = 0.05;
  ctx.lineWidth = 1.2;
  ctx.strokeStyle = p;
  for (let i = -4; i <= 8; i++) {
    const offset = i * 130;
    ctx.beginPath(); ctx.moveTo(offset, H); ctx.lineTo(offset + H, 0); ctx.stroke();
  }
  ctx.restore();

  // Top & bottom bars
  const bar = ctx.createLinearGradient(0, 0, W, 0);
  bar.addColorStop(0, p);
  bar.addColorStop(0.5, darkenHex(p, 0.75));
  bar.addColorStop(1, p);
  ctx.fillStyle = bar;
  ctx.fillRect(0, 0, W, 12);
  ctx.fillRect(0, H - 12, W, 12);
}

function drawCustomHeader(
  ctx: CanvasRenderingContext2D,
  config: StoreConfig,
  logoImg?: HTMLImageElement
) {
  const p = config.primaryColor;

  if (logoImg) {
    // Circular logo on the left
    const cx = 60, cy = 44, r = 30;
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(logoImg, cx - r, cy - r, r * 2, r * 2);
    ctx.restore();

    // Logo border ring
    ctx.save();
    ctx.strokeStyle = p;
    ctx.lineWidth = 2;
    ctx.globalAlpha = 0.55;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Store name + tagline beside logo
    ctx.fillStyle = "#1a0630";
    ctx.font = "bold 20px 'Geist', system-ui, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(config.name, cx + r + 14, 38);

    ctx.fillStyle = "#5060a8";
    ctx.font = "italic 12px Georgia, serif";
    ctx.fillText(`"${config.tagline}"`, cx + r + 14, 58);
  } else {
    // Name badge (no logo)
    const nameW = Math.min(ctx.measureText(config.name).width + 48, 300);
    ctx.font = "bold 18px 'Geist', system-ui, sans-serif";
    roundRect(ctx, 36, 18, nameW, 44, 22);
    const badgeGrad = ctx.createLinearGradient(36, 0, 36 + nameW, 0);
    badgeGrad.addColorStop(0, p);
    badgeGrad.addColorStop(1, darkenHex(p, 0.75));
    ctx.fillStyle = badgeGrad;
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "left";
    ctx.fillText(config.name, 54, 46);

    ctx.fillStyle = "#5060a8";
    ctx.font = "italic 13px Georgia, serif";
    ctx.fillText(`"${config.tagline}"`, 38, 74);
  }

  // Category pill (right side)
  roundRect(ctx, W - 208, 18, 180, 40, 20);
  const pillGrad = ctx.createLinearGradient(W - 208, 0, W - 28, 0);
  pillGrad.addColorStop(0, hexToRgba(p, 0.12));
  pillGrad.addColorStop(1, hexToRgba(p, 0.18));
  ctx.fillStyle = pillGrad;
  ctx.fill();
  ctx.strokeStyle = p;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = p;
  ctx.font = "bold italic 13px Georgia, 'Times New Roman', serif";
  ctx.textAlign = "center";
  ctx.fillText(config.category, W - 118, 43);
}

function drawProductImageCustom(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  config: StoreConfig,
  badge?: string
) {
  const imgX = 40, imgY = 92, imgW = W - 80, imgH = 660;
  const p = config.primaryColor;

  ctx.save();
  ctx.shadowColor = hexToRgba(p, 0.2);
  ctx.shadowBlur = 32;
  ctx.shadowOffsetY = 8;
  roundRect(ctx, imgX - 3, imgY - 3, imgW + 6, imgH + 6, 20);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.restore();

  ctx.save();
  roundRect(ctx, imgX, imgY, imgW, imgH, 16);
  ctx.clip();
  ctx.fillStyle = "#f7f4fb";
  ctx.fillRect(imgX, imgY, imgW, imgH);

  const aspect = img.naturalWidth / img.naturalHeight;
  let dw: number, dh: number;
  if (aspect > imgW / imgH) { dw = imgW; dh = imgW / aspect; }
  else { dh = imgH; dw = imgH * aspect; }
  ctx.drawImage(img, imgX + (imgW - dw) / 2, imgY + (imgH - dh) / 2, dw, dh);
  ctx.restore();

  ctx.save();
  ctx.strokeStyle = p;
  ctx.lineWidth = 1.5;
  ctx.globalAlpha = 0.4;
  roundRect(ctx, imgX, imgY, imgW, imgH, 16);
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.globalAlpha = 0.8;
  drawSparkle4(ctx, imgX + imgW - 26, imgY + 26, 16, p);
  ctx.restore();

  if (badge) {
    const bW = 160, bH = 38, bX = imgX + 18, bY = imgY + imgH - bH - 16;
    roundRect(ctx, bX, bY, bW, bH, 19);
    const bgGrad = ctx.createLinearGradient(bX, 0, bX + bW, 0);
    bgGrad.addColorStop(0, p);
    bgGrad.addColorStop(1, darkenHex(p, 0.75));
    ctx.fillStyle = bgGrad;
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 15px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(badge, bX + bW / 2, bY + 25);
  }
}

function drawCustomProductInfo(
  ctx: CanvasRenderingContext2D,
  product: ProductData,
  config: StoreConfig
) {
  const baseY = 788;
  const p = config.primaryColor;

  ctx.fillStyle = "#1a0630";
  ctx.font = "bold 34px 'Geist', system-ui, sans-serif";
  ctx.textAlign = "left";
  wrapText(ctx, product.name || "Product Name", 52, baseY, W - 120, 42);

  const divGrad = ctx.createLinearGradient(52, baseY + 56, W - 52, baseY + 56);
  divGrad.addColorStop(0, p);
  divGrad.addColorStop(0.5, darkenHex(p, 0.75));
  divGrad.addColorStop(1, "transparent");
  ctx.fillStyle = divGrad;
  ctx.fillRect(52, baseY + 58, W - 104, 3);

  const priceStr = `${product.currency || "KSh"} ${product.price || "0"}`;
  const priceX = 52, priceY = baseY + 110;

  ctx.save();
  ctx.shadowColor = hexToRgba(p, 0.45);
  ctx.shadowBlur = 18;
  roundRect(ctx, priceX - 8, priceY - 44, 230, 56, 12);
  const priceGrad = ctx.createLinearGradient(priceX, priceY - 44, priceX + 230, priceY + 12);
  priceGrad.addColorStop(0, p);
  priceGrad.addColorStop(1, darkenHex(p, 0.75));
  ctx.fillStyle = priceGrad;
  ctx.fill();
  ctx.restore();

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 30px 'Geist', system-ui, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(priceStr, priceX + 4, priceY);

  if (product.discount) {
    roundRect(ctx, priceX + 240, priceY - 44, 120, 56, 12);
    ctx.fillStyle = "#ef4444";
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 18px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`${product.discount}% OFF`, priceX + 300, priceY - 8);
  }

  ctx.fillStyle = "#4a3068";
  ctx.font = "17px Georgia, serif";
  ctx.textAlign = "left";
  wrapText(ctx, product.description || "", 52, baseY + 148, W - 120, 27);
}

// ── Footer ────────────────────────────────────────────────────────────────────

function drawFooter(ctx: CanvasRenderingContext2D, config: StoreConfig, isCabello: boolean) {
  if (isCabello) {
    ctx.fillStyle = "rgba(208,34,184,0.05)";
    ctx.fillRect(0, H - 68, W, 68);

    const lineGrad = ctx.createLinearGradient(0, H - 68, W, H - 68);
    lineGrad.addColorStop(0, "transparent");
    lineGrad.addColorStop(0.3, "#2596be");
    lineGrad.addColorStop(0.7, "#d022b8");
    lineGrad.addColorStop(1, "transparent");
    ctx.fillStyle = lineGrad;
    ctx.fillRect(0, H - 68, W, 1.5);

    ctx.fillStyle = "#a01b88";
    ctx.font = "15px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(config.name + " · " + config.tagline, W / 2, H - 36);
  } else if (config.id !== "custom") {
    ctx.fillStyle = "rgba(37,150,190,0.1)";
    ctx.fillRect(0, H - 68, W, 68);

    const lineGrad = ctx.createLinearGradient(0, H - 68, W, H - 68);
    lineGrad.addColorStop(0, "transparent");
    lineGrad.addColorStop(0.5, "#2596be");
    lineGrad.addColorStop(1, "transparent");
    ctx.fillStyle = lineGrad;
    ctx.fillRect(0, H - 68, W, 1);

    ctx.fillStyle = "#1e4a6e";
    ctx.font = "15px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("PROTOUCH · " + config.tagline, W / 2, H - 36);
  } else {
    // Custom store footer (light background)
    const p = config.primaryColor;
    ctx.fillStyle = hexToRgba(p, 0.05);
    ctx.fillRect(0, H - 68, W, 68);

    const lineGrad = ctx.createLinearGradient(0, H - 68, W, H - 68);
    lineGrad.addColorStop(0, "transparent");
    lineGrad.addColorStop(0.4, p);
    lineGrad.addColorStop(1, "transparent");
    ctx.fillStyle = lineGrad;
    ctx.fillRect(0, H - 68, W, 1.5);

    ctx.fillStyle = darkenHex(p, 0.6);
    ctx.font = "15px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(config.name + " · " + config.tagline, W / 2, H - 36);
  }
}

// ── Main export ───────────────────────────────────────────────────────────────

export async function generatePoster(
  canvas: HTMLCanvasElement,
  product: ProductData,
  config: StoreConfig
) {
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const isCabello = config.id === "cabello";
  const isCustom = config.id === "custom";

  if (isCabello) {
    drawCabelloBackground(ctx, config);
  } else if (isCustom) {
    drawCustomBackground(ctx, config);
  } else {
    drawProtouchBackground(ctx);
  }

  // Load custom logo if needed
  let customLogoImg: HTMLImageElement | undefined;
  if (isCustom) {
    try { customLogoImg = await loadImage(config.logoUrl ?? "/logo.png"); } catch {}
  }

  if (isCabello) {
    drawCabelloHeader(ctx, config);
  } else if (isCustom) {
    drawCustomHeader(ctx, config, customLogoImg);
  } else {
    drawProtouchHeader(ctx, config);
  }

  if (product.imageUrl) {
    try {
      const img = await loadImage(product.imageUrl);
      if (isCabello) {
        drawProductImageCabello(ctx, img, product.badge);
      } else if (isCustom) {
        drawProductImageCustom(ctx, img, config, product.badge);
      } else {
        drawProductImageProtouch(ctx, img, product.badge);
      }
    } catch {
      drawPlaceholderImage(ctx, config, isCabello || isCustom);
    }
  } else {
    drawPlaceholderImage(ctx, config, isCabello || isCustom);
  }

  if (isCabello) {
    drawCabelloProductInfo(ctx, product);
  } else if (isCustom) {
    drawCustomProductInfo(ctx, product, config);
  } else {
    drawProtouchProductInfo(ctx, product);
  }

  drawFooter(ctx, config, isCabello);

  if (config.watermark) {
    await drawWatermark(ctx, config.watermark);
  }
}
