// Warung Lentera: the painted night scene. Everything on the canvas is drawn
// here with plain shapes — the sky, the moon, the warung, Pak Darno, the
// lanterns, the road — no borrowed image anywhere.
const W = 1280;
const H = 720;

/** Deterministic stars, so every frame of the same night looks the same. */
const STARS = [];
{
  let seed = 20261206;
  const next = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };
  for (let i = 0; i < 90; i += 1) {
    STARS.push({ x: next() * W, y: next() * 300, r: 0.6 + next() * 1.4, tw: next() * Math.PI * 2 });
  }
}

/** Fireflies drifting over the roadside grass. */
const FIREFLIES = [];
for (let i = 0; i < 14; i += 1) {
  FIREFLIES.push({ x: 60 + (i * 83) % 1160, y: 590 + (i * 37) % 110, phase: i * 0.9, speed: 0.4 + (i % 5) * 0.12 });
}

/** Paint the whole scene for the current state and moment. */
export function paintScene(ctx, state, time) {
  drawNightSky(ctx, time);
  drawMoon(ctx);
  drawRooftops(ctx);
  drawRoad(ctx);
  drawBicycle(ctx);
  drawWarung(ctx, state, time);
  drawPakDarno(ctx, state, time);
  drawCounterGoods(ctx, state, time);
  drawFireflies(ctx, time);
  drawLanternGlow(ctx, state, time);
}

function drawNightSky(ctx, time) {
  const sky = ctx.createLinearGradient(0, 0, 0, 460);
  sky.addColorStop(0, '#070a1c');
  sky.addColorStop(0.55, '#101a3d');
  sky.addColorStop(1, '#24365e');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 470);
  for (const star of STARS) {
    const alpha = 0.35 + 0.45 * Math.abs(Math.sin(time / 900 + star.tw));
    ctx.globalAlpha = alpha;
    ctx.fillStyle = '#e8ecff';
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawMoon(ctx) {
  ctx.save();
  ctx.shadowColor = 'rgba(255, 244, 200, 0.9)';
  ctx.shadowBlur = 60;
  ctx.fillStyle = '#fff3c4';
  ctx.beginPath();
  ctx.arc(1080, 110, 52, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = 'rgba(214, 196, 150, 0.5)';
  ctx.beginPath();
  ctx.arc(1062, 96, 10, 0, Math.PI * 2);
  ctx.arc(1096, 126, 13, 0, Math.PI * 2);
  ctx.arc(1078, 138, 7, 0, Math.PI * 2);
  ctx.fill();
}

function drawRooftops(ctx) {
  ctx.fillStyle = '#0a0f24';
  ctx.beginPath();
  ctx.moveTo(0, 470);
  ctx.lineTo(0, 400);
  ctx.lineTo(120, 400);
  ctx.lineTo(150, 360);
  ctx.lineTo(260, 360);
  ctx.lineTo(290, 400);
  ctx.lineTo(430, 400);
  ctx.lineTo(470, 350);
  ctx.lineTo(560, 350);
  ctx.lineTo(600, 400);
  ctx.lineTo(760, 400);
  ctx.lineTo(800, 370);
  ctx.lineTo(900, 370);
  ctx.lineTo(940, 400);
  ctx.lineTo(1080, 400);
  ctx.lineTo(1120, 355);
  ctx.lineTo(1210, 355);
  ctx.lineTo(1240, 400);
  ctx.lineTo(1280, 400);
  ctx.lineTo(1280, 470);
  ctx.closePath();
  ctx.fill();
  // A few lit windows far away.
  ctx.fillStyle = 'rgba(255, 205, 110, 0.75)';
  ctx.fillRect(180, 408, 16, 20);
  ctx.fillRect(500, 402, 14, 18);
  ctx.fillRect(850, 404, 16, 20);
  ctx.fillRect(1150, 400, 14, 18);
  // Palm silhouettes against the sky.
  drawPalm(ctx, 90, 400);
  drawPalm(ctx, 1210, 395);
}

function drawPalm(ctx, x, y) {
  ctx.strokeStyle = '#0a0f24';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + 8, y - 60, x + 26, y - 92);
  ctx.stroke();
  ctx.lineWidth = 6;
  for (let i = 0; i < 6; i += 1) {
    const a = -Math.PI * 0.15 - i * 0.42;
    ctx.beginPath();
    ctx.moveTo(x + 26, y - 92);
    ctx.quadraticCurveTo(x + 26 + Math.cos(a) * 34, y - 92 + Math.sin(a) * 26, x + 26 + Math.cos(a) * 62, y - 92 + Math.sin(a) * 44);
    ctx.stroke();
  }
}

function drawRoad(ctx) {
  ctx.fillStyle = '#141824';
  ctx.fillRect(0, 560, W, 160);
  ctx.fillStyle = '#1d2334';
  ctx.fillRect(0, 560, W, 8);
  ctx.fillStyle = 'rgba(240, 220, 150, 0.5)';
  for (let x = 20; x < W; x += 110) ctx.fillRect(x, 634, 56, 6);
  // Wet shine under the warung light.
  const shine = ctx.createLinearGradient(0, 560, 0, 720);
  shine.addColorStop(0, 'rgba(255, 190, 90, 0.10)');
  shine.addColorStop(1, 'rgba(255, 190, 90, 0)');
  ctx.fillStyle = shine;
  ctx.fillRect(300, 560, 620, 160);
}

/** A battered bicycle leaning by the warung's left post. */
function drawBicycle(ctx) {
  ctx.save();
  ctx.strokeStyle = '#05070f';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(120, 640, 34, 0, Math.PI * 2);
  ctx.arc(240, 640, 34, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(120, 640);
  ctx.lineTo(175, 640);
  ctx.lineTo(205, 600);
  ctx.lineTo(240, 640);
  ctx.moveTo(175, 640);
  ctx.lineTo(160, 592);
  ctx.moveTo(160, 592);
  ctx.lineTo(205, 600);
  ctx.moveTo(205, 600);
  ctx.lineTo(215, 566);
  ctx.moveTo(150, 592);
  ctx.lineTo(185, 592);
  ctx.stroke();
  ctx.fillStyle = '#05070f';
  ctx.fillRect(140, 586, 34, 7);
  ctx.restore();
}

/** The warung itself: tiled roof, signboard, posts, string lights, lanterns. */
function drawWarung(ctx, state, time) {
  // Roof: terracotta tiles over a dark edge.
  ctx.fillStyle = '#7a3b22';
  ctx.beginPath();
  ctx.moveTo(150, 250);
  ctx.lineTo(950, 250);
  ctx.lineTo(920, 170);
  ctx.lineTo(180, 170);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.lineWidth = 2;
  for (let x = 190; x < 930; x += 34) {
    ctx.beginPath();
    ctx.moveTo(x, 176);
    ctx.lineTo(x - 12, 246);
    ctx.stroke();
  }
  ctx.fillStyle = '#4a2413';
  ctx.fillRect(140, 244, 820, 14);
  // Wooden posts.
  ctx.fillStyle = '#5d3d1e';
  ctx.fillRect(180, 258, 20, 300);
  ctx.fillRect(900, 258, 20, 300);
  ctx.fillRect(540, 258, 16, 300);
  // Signboard.
  ctx.fillStyle = '#2c1c0c';
  ctx.fillRect(330, 196, 440, 52);
  ctx.strokeStyle = '#c89b4a';
  ctx.lineWidth = 3;
  ctx.strokeRect(330, 196, 440, 52);
  ctx.fillStyle = '#ffcf7d';
  ctx.font = 'bold 30px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('WARUNG LENTERA', 550, 232);
  // String lights along the roof edge.
  for (let i = 0; i < 12; i += 1) {
    const x = 200 + i * 64;
    const y = 258 + Math.sin(i * 1.2) * 4 + 14;
    const on = (i + Math.floor(time / 700)) % 3 !== 0;
    ctx.fillStyle = on ? '#ffd682' : '#7a6a45';
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  // Three paper lanterns under the roof; the middle one is the hotspot.
  drawLantern(ctx, 300, 300, 34, state.lanternLit, time, 0);
  drawLantern(ctx, 480, 292, 44, state.lanternLit, time, 1.4);
  drawLantern(ctx, 660, 300, 34, state.lanternLit, time, 2.6);
  // Counter and its front planks.
  ctx.fillStyle = '#6b4423';
  ctx.fillRect(200, 470, 700, 18);
  ctx.fillStyle = '#54341a';
  ctx.fillRect(200, 488, 700, 72);
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.4)';
  ctx.lineWidth = 2;
  for (let x = 300; x < 900; x += 100) {
    ctx.beginPath();
    ctx.moveTo(x, 488);
    ctx.lineTo(x, 560);
    ctx.stroke();
  }
  drawDrawer(ctx, state);
  // Shelf crate with the old radio, right of the warung.
  ctx.fillStyle = '#4a2f16';
  ctx.fillRect(950, 520, 110, 40);
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.4)';
  ctx.strokeRect(950, 520, 110, 40);
}

/** One round paper lantern, glowing when lit. */
function drawLantern(ctx, x, y, r, lit, time, phase) {
  const sway = Math.sin(time / 1400 + phase) * 3;
  ctx.save();
  ctx.translate(x + sway, y);
  ctx.strokeStyle = '#3a2a10';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, -r - 18);
  ctx.lineTo(0, -r);
  ctx.stroke();
  if (lit) {
    ctx.shadowColor = 'rgba(255, 180, 70, 0.95)';
    ctx.shadowBlur = 34;
  }
  ctx.fillStyle = lit ? '#ffb347' : '#8a6f4d';
  ctx.beginPath();
  ctx.ellipse(0, 0, r * 0.82, r, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = lit ? '#d98a1f' : '#5d4a2e';
  ctx.lineWidth = 2;
  for (const dy of [-r * 0.55, 0, r * 0.55]) {
    ctx.beginPath();
    ctx.ellipse(0, dy, r * 0.78, 5, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = '#3a2a10';
  ctx.fillRect(-10, -r - 6, 20, 8);
  ctx.fillRect(-10, r - 2, 20, 8);
  ctx.restore();
}

/** The drawer under the counter: shut, or open with a letter inside. */
function drawDrawer(ctx, state) {
  ctx.fillStyle = '#7a5230';
  ctx.fillRect(560, 500, 90, 48);
  ctx.strokeStyle = '#3a2a10';
  ctx.lineWidth = 2;
  ctx.strokeRect(560, 500, 90, 48);
  ctx.fillStyle = '#2c1c0c';
  ctx.beginPath();
  ctx.arc(605, 524, 6, 0, Math.PI * 2);
  ctx.fill();
  if (state.drawerOpen) {
    ctx.fillStyle = '#8a6238';
    ctx.fillRect(560, 530, 90, 22);
    ctx.strokeRect(560, 530, 90, 22);
    if (!state.letterRead) {
      ctx.fillStyle = '#f6ead0';
      ctx.fillRect(572, 534, 66, 14);
      ctx.strokeStyle = '#b09a6a';
      ctx.lineWidth = 1;
      ctx.strokeRect(572, 534, 66, 14);
    }
  }
}

/** Pak Darno behind the counter: peci cap, moustache, apron, warm smile. */
function drawPakDarno(ctx, state, time) {
  const bob = Math.sin(time / 900) * 2;
  ctx.save();
  ctx.translate(730, 400 + bob);
  // Body and apron.
  ctx.fillStyle = '#3f6b4f';
  ctx.beginPath();
  ctx.moveTo(-58, 160);
  ctx.quadraticCurveTo(-62, 40, -30, 18);
  ctx.lineTo(30, 18);
  ctx.quadraticCurveTo(62, 40, 58, 160);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e8dcc0';
  ctx.beginPath();
  ctx.moveTo(-34, 26);
  ctx.lineTo(34, 26);
  ctx.lineTo(26, 160);
  ctx.lineTo(-26, 160);
  ctx.closePath();
  ctx.fill();
  // Arms resting on the counter.
  ctx.strokeStyle = '#3f6b4f';
  ctx.lineWidth = 18;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-44, 60);
  ctx.lineTo(-78, 120);
  ctx.moveTo(44, 60);
  ctx.lineTo(78, 120);
  ctx.stroke();
  // Head.
  ctx.fillStyle = '#c98d5f';
  ctx.beginPath();
  ctx.arc(0, -18, 34, 0, Math.PI * 2);
  ctx.fill();
  // Peci cap.
  ctx.fillStyle = '#1c1c22';
  ctx.beginPath();
  ctx.arc(0, -30, 34, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(-34, -34, 68, 10);
  // Eyes, moustache, smile.
  ctx.fillStyle = '#1c1c22';
  ctx.beginPath();
  ctx.arc(-13, -20, 3.5, 0, Math.PI * 2);
  ctx.arc(13, -20, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#1c1c22';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-14, -6);
  ctx.quadraticCurveTo(0, -2, 14, -6);
  ctx.stroke();
  ctx.strokeStyle = '#5d3d1e';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 2, 12, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  // When the coffee is given, he raises a hand in thanks.
  if (state.coffeeGiven) {
    ctx.strokeStyle = '#c98d5f';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(44, 60);
    ctx.lineTo(84, 10);
    ctx.stroke();
  }
  ctx.restore();
}

/** The goods on the counter: coffee pot, cups, and the old radio. */
function drawCounterGoods(ctx, state, time) {
  // Coffee pot (teko) on the counter's left.
  ctx.save();
  ctx.translate(430, 448);
  ctx.fillStyle = '#4a4a58';
  ctx.beginPath();
  ctx.moveTo(-24, 22);
  ctx.lineTo(-18, -16);
  ctx.quadraticCurveTo(0, -26, 18, -16);
  ctx.lineTo(24, 22);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 220, 150, 0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-14, -12);
  ctx.lineTo(-10, 16);
  ctx.stroke();
  ctx.fillStyle = '#1c1c22';
  ctx.beginPath();
  ctx.arc(0, -20, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#2b2b30';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(20, -6);
  ctx.quadraticCurveTo(38, -2, 30, 14);
  ctx.stroke();
  // Steam curls when the pot is fresh.
  ctx.strokeStyle = 'rgba(230, 230, 230, 0.55)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 2; i += 1) {
    const phase = (time / 1200 + i * 0.5) % 1;
    ctx.globalAlpha = 0.6 * (1 - phase);
    ctx.beginPath();
    ctx.moveTo(-6 + i * 12, -24 - phase * 22);
    ctx.quadraticCurveTo(-2 + i * 12, -32 - phase * 22, -6 + i * 12, -40 - phase * 22);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  ctx.restore();
  // Two small cups beside the pot.
  ctx.fillStyle = '#f3e6c8';
  ctx.fillRect(468, 452, 20, 14);
  ctx.fillRect(494, 452, 20, 14);
  // A hot cup appears once the coffee is bought.
  if (state.coffeeBought && !state.coffeeGiven) {
    ctx.fillStyle = '#fff3d6';
    ctx.beginPath();
    ctx.arc(600, 452, 12, 0, Math.PI * 2);
    ctx.fill();
  }
  // Old radio on its crate.
  ctx.save();
  ctx.translate(1005, 505);
  ctx.fillStyle = '#5d3d1e';
  ctx.fillRect(-42, -18, 84, 36);
  ctx.strokeStyle = '#2c1c0c';
  ctx.lineWidth = 2;
  ctx.strokeRect(-42, -18, 84, 36);
  ctx.fillStyle = '#1c1c22';
  ctx.beginPath();
  ctx.arc(-20, 0, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = state.radioOn ? '#ffb347' : '#3a3a3a';
  ctx.beginPath();
  ctx.arc(-20, 0, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#c8c8c8';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(8, -8);
  ctx.lineTo(34, -8);
  ctx.moveTo(8, 0);
  ctx.lineTo(34, 0);
  ctx.moveTo(8, 8);
  ctx.lineTo(34, 8);
  ctx.stroke();
  // Antenna, wagging with the music.
  const wag = state.radioOn ? Math.sin(time / 180) * 6 : 0;
  ctx.beginPath();
  ctx.moveTo(30, -18);
  ctx.lineTo(52 + wag, -46);
  ctx.stroke();
  ctx.restore();
}

function drawFireflies(ctx, time) {
  for (const fly of FIREFLIES) {
    const x = fly.x + Math.sin(time / 1600 * fly.speed + fly.phase) * 26;
    const y = fly.y + Math.cos(time / 1300 * fly.speed + fly.phase) * 12;
    const glow = 0.35 + 0.45 * Math.abs(Math.sin(time / 500 + fly.phase));
    ctx.globalAlpha = glow;
    ctx.fillStyle = '#d8ff9e';
    ctx.beginPath();
    ctx.arc(x, y, 2.6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

/** Warm light spilling from the lanterns once the middle one is lit. */
function drawLanternGlow(ctx, state, time) {
  if (!state.lanternLit) return;
  const flicker = 0.10 + 0.03 * Math.sin(time / 240) + 0.015 * Math.sin(time / 97);
  const glow = ctx.createRadialGradient(480, 300, 20, 480, 300, 420);
  glow.addColorStop(0, `rgba(255, 180, 80, ${0.34 + flicker})`);
  glow.addColorStop(1, 'rgba(255, 180, 80, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);
  const pool = ctx.createRadialGradient(480, 560, 10, 480, 560, 300);
  pool.addColorStop(0, 'rgba(255, 200, 110, 0.22)');
  pool.addColorStop(1, 'rgba(255, 200, 110, 0)');
  ctx.fillStyle = pool;
  ctx.fillRect(0, 0, W, H);
}
