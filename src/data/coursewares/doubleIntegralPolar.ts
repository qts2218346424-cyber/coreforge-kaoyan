import type { InteractiveCoursewareItem } from '../interactiveCourseware'

export const doubleIntegralPolarCourseware: InteractiveCoursewareItem = {
  id: 'cw-double-integral-polar',
  title: '📐 二重积分极坐标穿线定限与漏乘 r 排雷实战台',
  domain: 'math',
  subject: '高等数学',
  difficulty: '每年必考大题',
  tags: ['考研数学', '高等数学', '二重积分', '极坐标', '穿线定限', '偏心圆', 'rdrdθ', '即场自测'],
  summary: '直击考研二重积分“极坐标定错上下限 + 漏乘因子 r”两大丢分重灾区！支持 4 大必考区域一键切换、自动扫掠穿线标注 r₁(θ)/r₂(θ) 入出点、实时模拟漏乘 r 算偏多少百分比，以及每题即场定限自测。',
  learningPoints: [
    '穿线定限铁律：从极点出发画射线，穿入边界为下限 r₁(θ)（绿点），穿出边界为上限 r₂(θ)（红点）',
    '偏心圆经典公式：x²+y²≤2x 化为 r ≤ 2cosθ（θ ∈ [-π/2, π/2]），圆心不在原点极易错！',
    '漏乘因子 r 误差对比：一键开启对比，直观看到少乘雅可比因子 r 后体积会算偏多大比例',
    '扇环微元面积 dA = (r dθ) × dr = r dr dθ，离极点越远同样 dθ 扫出的弧长越长'
  ],
  embedHtml: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
  :root {
    --bg-color: #0b0f19;
    --card-bg: #121827;
    --border-color: #1f293d;
    --text-primary: #f1f5f9;
    --text-secondary: #94a3b8;
    --accent: #38bdf8;
    --sector-color: #ec4899;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    background: var(--bg-color); color: var(--text-primary);
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", sans-serif;
    padding: 14px; height: 100vh; display: flex; flex-direction: column; overflow: hidden;
  }
  header {
    display: flex; justify-content: space-between; align-items: center;
    padding-bottom: 10px; border-bottom: 1px solid var(--border-color); margin-bottom: 10px;
    flex-shrink: 0; gap: 8px; flex-wrap: wrap;
  }
  h1 { font-size: 15px; font-weight: 700; color: var(--accent); display: flex; align-items: center; gap: 8px; }
  .badge { background: rgba(16,185,129,0.16); color: #34d399; font-size: 11px; padding: 2px 9px; border-radius: 999px; border: 1px solid rgba(16,185,129,0.32); font-weight: 600; }
  .layout { display: grid; grid-template-columns: 332px 1fr; gap: 12px; flex: 1; min-height: 0; }
  .panel {
    background: var(--card-bg); border: 1px solid var(--border-color); border-radius: 12px;
    padding: 12px; display: flex; flex-direction: column; gap: 10px; overflow-y: auto;
  }
  .canvas-panel {
    background: radial-gradient(circle at 50% 50%, #151d30 0%, #0b101d 100%);
    position: relative; display: flex; flex-direction: column; padding: 0; overflow: hidden;
  }
  .controls-group { display: flex; flex-direction: column; gap: 6px; }
  .label { font-size: 11px; font-weight: 700; color: var(--text-secondary); letter-spacing: 0.4px; }
  .region-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
  .region-btn {
    text-align: left; background: #0a101d; border: 1px solid var(--border-color); border-radius: 8px;
    color: var(--text-primary); padding: 6px 8px; font-size: 11px; cursor: pointer; line-height: 1.35;
  }
  .region-btn.active { border-color: #38bdf8; background: rgba(56,189,248,0.14); color: #e0f2fe; }
  .slider-box { background: #080c14; padding: 9px 10px; border-radius: 8px; border: 1px solid var(--border-color); }
  input[type="range"] { width: 100%; accent-color: var(--accent); cursor: pointer; margin-top: 4px; }
  .btn-row { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
  .action-btn {
    background: #1e293b; border: 1px solid var(--border-color); color: #e2e8f0;
    padding: 7px 9px; border-radius: 8px; font-size: 11px; font-weight: 600; cursor: pointer;
  }
  .action-btn.primary { background: #0284c7; border-color: #38bdf8; color: #fff; }
  .action-btn.warn-on { background: rgba(244,63,94,0.22); border-color: #f43f5e; color: #fecdd3; }
  .formula-card {
    background: #080c14; border: 1px solid var(--border-color); border-radius: 8px;
    padding: 9px 10px; font-size: 11.5px; line-height: 1.65; font-family: ui-monospace, monospace;
  }
  .warn-card {
    background: rgba(244,63,94,0.12); border: 1px solid rgba(244,63,94,0.4);
    border-radius: 8px; padding: 9px 10px; font-size: 11px; color: #fecdd3; line-height: 1.55;
  }
  .quiz-box {
    background: rgba(99,102,241,0.10); border: 1px solid rgba(129,140,248,0.32);
    border-radius: 9px; padding: 9px 10px; font-size: 11px; line-height: 1.5;
  }
  .quiz-opts { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 6px; }
  .quiz-opt {
    border: 1px solid rgba(148,163,184,0.3); background: #0f172a; color: #e2e8f0;
    padding: 4px 8px; border-radius: 6px; font-size: 11px; cursor: pointer; font-weight: 600;
  }
  .quiz-opt.right { background: #10b981; border-color: #34d399; color: #052e16; }
  .quiz-opt.wrong { background: #f43f5e; border-color: #fb7185; color: #fff; }
  .tips-card {
    background: rgba(236,72,153,0.08); border: 1px solid rgba(236,72,153,0.25);
    border-radius: 8px; padding: 9px 10px; font-size: 11px; color: #f472b6; line-height: 1.55;
  }
  .hud {
    position: absolute; top: 10px; left: 12px; right: 12px; z-index: 10;
    display: flex; flex-wrap: wrap; justify-content: space-between; gap: 6px; pointer-events: none;
  }
  .hud-pill {
    font-size: 11px; color: var(--text-secondary); background: rgba(15,23,42,0.88);
    padding: 5px 10px; border-radius: 8px; border: 1px solid rgba(148,163,184,0.22);
    display: inline-flex; gap: 10px; font-variant-numeric: tabular-nums;
  }
  canvas { width: 100%; height: 100%; display: block; }
  @media (max-width: 780px) {
    body { height: auto; overflow-y: auto; }
    .layout { grid-template-columns: 1fr; }
    .canvas-panel { height: 340px; }
  }
</style>
</head>
<body>

<header>
  <h1><span>📐</span> 二重积分极坐标穿线定限实战台</h1>
  <span class="badge">真题实战 + 即场自测</span>
</header>

<div class="layout">
  <div class="panel">
    <div class="controls-group">
      <div class="label">选择考研高频积分区域 D</div>
      <div class="region-grid" id="regionGrid"></div>
    </div>

    <div class="controls-group">
      <div class="label">极角 θ 射线穿线控制</div>
      <div class="slider-box">
        <div style="display:flex;justify-content:space-between;font-size:12px;">
          <span>当前射线角 θ：</span>
          <b id="thetaVal" style="color:#fbbf24;font-variant-numeric:tabular-nums;">30°</b>
        </div>
        <input type="range" id="rangeTheta" min="-90" max="90" step="1" value="30" oninput="onThetaInput()">
      </div>
      <div class="btn-row">
        <button type="button" class="action-btn primary" id="btnPlay" onclick="toggleSweep()">▶ 自动扫掠穿线</button>
        <button type="button" class="action-btn" id="btnMissR" onclick="toggleMissR()">⚠ 模拟漏乘 r</button>
      </div>
    </div>

    <div class="controls-group">
      <div class="label">实时累次积分式与面积积分</div>
      <div class="formula-card" id="areaInfo">计算中...</div>
    </div>

    <div id="missRCard" class="warn-card" style="display:none;"></div>

    <div class="quiz-box">
      <div id="quizQ" style="font-weight:700;color:#e0e7ff;"></div>
      <div class="quiz-opts" id="quizOpts"></div>
      <div id="quizFb" style="margin-top:6px;font-size:11px;display:none;"></div>
    </div>

    <div class="tips-card">
      <b>穿线口诀：</b>极点发射射线 → <b>绿点 r₁(θ) 为下限</b>，<b>红点 r₂(θ) 为上限</b>；扇环面积 dA = (r dθ)·dr = <b>r dr dθ</b>，绝不可漏乘 r！
    </div>
  </div>

  <div class="panel canvas-panel">
    <div class="hud">
      <div class="hud-pill">
        <span style="color:#34d399;">● 入点 r₁</span>
        <span style="color:#fb7185;">● 出点 r₂</span>
        <span style="color:#ec4899;">▮ 微元 r dr dθ</span>
      </div>
      <div class="hud-pill" id="rayReadout">r ∈ [0, 1.73]</div>
    </div>
    <canvas id="polarCanvas"></canvas>
  </div>
</div>

<script>
const canvas = document.getElementById('polarCanvas');
const ctx = canvas.getContext('2d');

const REGIONS = [
  {
    id: 'ecc-x',
    name: 'x²+y² ≤ 2x',
    tag: '偏心圆(高频)',
    thetaMin: -90, thetaMax: 90, defaultTheta: 28,
    thetaLabel: '[-π/2, π/2]', r1Label: '0', r2Label: '2cosθ',
    trueArea: Math.PI,
    wrongNoR: 4.0,
    getBounds: rad => (Math.cos(rad) >= 0 ? [0, 2 * Math.cos(rad)] : null),
    quizQ: '自测：偏心圆 x²+y² ≤ 2x 的极坐标上限 r₂(θ) 是？',
    opts: ['2', '2cosθ', '2sinθ', 'cosθ'],
    answer: '2cosθ'
  },
  {
    id: 'ecc-y',
    name: 'x²+y² ≤ 2y',
    tag: 'y轴偏心圆',
    thetaMin: 0, thetaMax: 180, defaultTheta: 60,
    thetaLabel: '[0, π]', r1Label: '0', r2Label: '2sinθ',
    trueArea: Math.PI,
    wrongNoR: 4.0,
    getBounds: rad => (Math.sin(rad) >= 0 ? [0, 2 * Math.sin(rad)] : null),
    quizQ: '自测：偏心圆 x²+y² ≤ 2y 的 θ 积分区间是？',
    opts: ['[-π/2, π/2]', '[0, π]', '[0, π/2]', '[0, 2π]'],
    answer: '[0, π]'
  },
  {
    id: 'annulus',
    name: '1 ≤ x²+y² ≤ 4',
    tag: '第一象限圆环',
    thetaMin: 0, thetaMax: 90, defaultTheta: 45,
    thetaLabel: '[0, π/2]', r1Label: '1', r2Label: '2',
    trueArea: 3 * Math.PI / 4,
    wrongNoR: Math.PI / 2,
    getBounds: rad => (rad >= 0 && rad <= Math.PI / 2 ? [1, 2] : null),
    quizQ: '自测：该第一象限圆环的极径下限 r₁(θ) 是？',
    opts: ['0', '1', '2', 'cosθ'],
    answer: '1'
  },
  {
    id: 'sector',
    name: 'y ≥ x, x²+y² ≤ 4',
    tag: '切分扇区',
    thetaMin: 45, thetaMax: 90, defaultTheta: 65,
    thetaLabel: '[π/4, π/2]', r1Label: '0', r2Label: '2',
    trueArea: Math.PI / 2,
    wrongNoR: Math.PI / 2,
    getBounds: rad => (rad >= Math.PI / 4 && rad <= Math.PI / 2 ? [0, 2] : null),
    quizQ: '自测：直线 y = x 在第一象限对应的极角 θ 是？',
    opts: ['π/6', 'π/4', 'π/3', 'π/2'],
    answer: 'π/4'
  }
];

let activeIdx = 0;
let sweeping = false;
let sweepDir = 1;
let showMissR = false;
let sweepTimer = null;
let logicW = 460, logicH = 340;

function renderRegions() {
  document.getElementById('regionGrid').innerHTML = REGIONS.map((rg, idx) =>
    '<button type="button" class="region-btn ' + (idx === activeIdx ? 'active' : '') + '" onclick="selectRegion(' + idx + ')">' +
    '<div style="font-weight:700;">' + rg.name + '</div>' +
    '<div style="font-size:10px;opacity:0.75;">' + rg.tag + '</div></button>'
  ).join('');
}

function selectRegion(idx) {
  activeIdx = idx;
  const rg = REGIONS[idx];
  const slider = document.getElementById('rangeTheta');
  slider.min = rg.thetaMin;
  slider.max = rg.thetaMax;
  slider.value = rg.defaultTheta;
  renderRegions();
  renderQuiz();
  updateAll();
}

function renderQuiz() {
  const rg = REGIONS[activeIdx];
  document.getElementById('quizQ').textContent = rg.quizQ;
  document.getElementById('quizFb').style.display = 'none';
  document.getElementById('quizOpts').innerHTML = rg.opts.map(opt =>
    '<button type="button" class="quiz-opt" onclick="answerQuiz(this, ' + JSON.stringify(opt).replace(/"/g, '&quot;') + ')">' + opt + '</button>'
  ).join('');
}

function answerQuiz(btn, chosen) {
  const rg = REGIONS[activeIdx];
  document.querySelectorAll('.quiz-opt').forEach(b => b.classList.remove('right', 'wrong'));
  const fb = document.getElementById('quizFb');
  if (chosen === rg.answer) {
    btn.classList.add('right');
    fb.style.color = '#34d399';
    fb.textContent = '✓ 完全正确！已定位到标准累次积分上下限。';
  } else {
    btn.classList.add('wrong');
    fb.style.color = '#fda4af';
    fb.textContent = '✗ 再看一眼画布上绿色入点与红色出点对应的边界方程！';
  }
  fb.style.display = 'block';
}

function toggleSweep() {
  sweeping = !sweeping;
  const btn = document.getElementById('btnPlay');
  btn.textContent = sweeping ? '⏸ 暂停扫掠' : '▶ 自动扫掠穿线';
  if (sweeping) {
    sweepTimer = setInterval(() => {
      const rg = REGIONS[activeIdx];
      const slider = document.getElementById('rangeTheta');
      let v = parseFloat(slider.value) + sweepDir * 1.4;
      if (v >= rg.thetaMax) { v = rg.thetaMax; sweepDir = -1; }
      if (v <= rg.thetaMin) { v = rg.thetaMin; sweepDir = 1; }
      slider.value = v.toFixed(1);
      updateAll();
    }, 30);
  } else if (sweepTimer) {
    clearInterval(sweepTimer);
    sweepTimer = null;
  }
}

function toggleMissR() {
  showMissR = !showMissR;
  const btn = document.getElementById('btnMissR');
  btn.classList.toggle('warn-on', showMissR);
  btn.textContent = showMissR ? '✓ 已开启误差对比' : '⚠ 模拟漏乘 r';
  updateAll();
}

function onThetaInput() {
  updateAll();
}

function resize() {
  const dpr = window.devicePixelRatio || 1;
  logicW = canvas.clientWidth || canvas.parentElement.clientWidth || 460;
  logicH = canvas.clientHeight || canvas.parentElement.clientHeight || 340;
  canvas.width = Math.round(logicW * dpr);
  canvas.height = Math.round(logicH * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  draw();
}

function updateAll() {
  const rg = REGIONS[activeIdx];
  const deg = parseFloat(document.getElementById('rangeTheta').value);
  const rad = deg * Math.PI / 180;
  document.getElementById('thetaVal').textContent = deg.toFixed(0) + '° (' + (rad / Math.PI).toFixed(2) + 'π)';
  const bounds = rg.getBounds(rad) || [0, 0];
  document.getElementById('rayReadout').textContent = 'r₁=' + bounds[0].toFixed(2) + ' → r₂=' + bounds[1].toFixed(2);

  document.getElementById('areaInfo').innerHTML =
    '<div style="color:#93c5fd;">S = ∫<sub>' + rg.thetaLabel + '</sub> dθ ∫<sub>' + rg.r1Label + '</sub><sup>' + rg.r2Label + '</sup> r dr</div>' +
    '<div style="color:#34d399;">精确面积 S = ' + rg.trueArea.toFixed(4) + '</div>' +
    '<div style="color:#cbd5e1;">当前射线穿入长度 Δr = ' + (bounds[1] - bounds[0]).toFixed(3) + '</div>';

  const card = document.getElementById('missRCard');
  if (showMissR) {
    card.style.display = 'block';
    const diff = rg.wrongNoR - rg.trueArea;
    const rel = Math.abs(diff / rg.trueArea) * 100;
    if (rg.id === 'sector') {
      card.innerHTML = '<b>特殊提醒：</b>该扇区因半径恒为 2，凑巧 ∫dr = ∫r dr = π/2；但若被积函数是 <b>f(x,y)=x²+y²</b>，真值 = 2π，漏乘 r 会算成 4π/3（偏差 <b>-33.3%</b>）！';
    } else {
      card.innerHTML = '<b>⚠ 漏乘 r 灾难结果：</b><br>∫∫ 1 dr dθ = <b>' + rg.wrongNoR.toFixed(4) + '</b>，与真值 <b>' + rg.trueArea.toFixed(4) + '</b> 相差 <b>' + (diff > 0 ? '+' : '') + diff.toFixed(4) + '（' + rel.toFixed(1) + '%）</b>！';
    }
  } else {
    card.style.display = 'none';
  }
  draw();
}

function draw() {
  const rg = REGIONS[activeIdx];
  const w = logicW, h = logicH;
  ctx.clearRect(0, 0, w, h);

  const scale = Math.min(w, h) * 0.27;
  const ox = rg.id === 'ecc-x' ? w * 0.30 : rg.id === 'ecc-y' ? w * 0.5 : w * 0.28;
  const oy = rg.id === 'ecc-x' ? h * 0.52 : rg.id === 'ecc-y' ? h * 0.78 : h * 0.78;
  const toX = (r, rad) => ox + r * Math.cos(rad) * scale;
  const toY = (r, rad) => oy - r * Math.sin(rad) * scale;

  ctx.strokeStyle = 'rgba(148,163,184,0.14)';
  ctx.lineWidth = 1;
  [1, 2].forEach(radR => {
    ctx.beginPath(); ctx.arc(ox, oy, radR * scale, 0, Math.PI * 2); ctx.stroke();
  });

  ctx.strokeStyle = 'rgba(148,163,184,0.45)';
  ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(0, oy); ctx.lineTo(w, oy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(ox, 0); ctx.lineTo(ox, h); ctx.stroke();

  ctx.fillStyle = 'rgba(56, 189, 248, 0.16)';
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.85)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  const steps = 120;
  const t0 = rg.thetaMin * Math.PI / 180;
  const t1 = rg.thetaMax * Math.PI / 180;
  for (let i = 0; i <= steps; i++) {
    const a = t0 + (t1 - t0) * (i / steps);
    const b = rg.getBounds(a) || [0, 0];
    const px = toX(b[1], a), py = toY(b[1], a);
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  for (let i = steps; i >= 0; i--) {
    const a = t0 + (t1 - t0) * (i / steps);
    const b = rg.getBounds(a) || [0, 0];
    ctx.lineTo(toX(b[0], a), toY(b[0], a));
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  const deg = parseFloat(document.getElementById('rangeTheta').value);
  const rad = deg * Math.PI / 180;
  const bounds = rg.getBounds(rad) || [0, 0];
  const dTheta = 0.085;
  const rMid = (bounds[0] + bounds[1]) * 0.55;
  const dr = Math.min(0.28, (bounds[1] - bounds[0]) * 0.32);

  ctx.strokeStyle = 'rgba(251,191,36,0.75)';
  ctx.lineWidth = 2;
  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  ctx.moveTo(ox, oy);
  ctx.lineTo(toX(Math.max(2.3, bounds[1] + 0.3), rad), toY(Math.max(2.3, bounds[1] + 0.3), rad));
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.strokeStyle = '#ec4899';
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(toX(bounds[0], rad), toY(bounds[0], rad));
  ctx.lineTo(toX(bounds[1], rad), toY(bounds[1], rad));
  ctx.stroke();

  if (bounds[1] - bounds[0] > 0.15) {
    ctx.fillStyle = showMissR ? 'rgba(244,63,94,0.68)' : 'rgba(236,72,153,0.62)';
    ctx.strokeStyle = '#fdf2f8';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(ox, oy, (rMid + dr) * scale, -(rad + dTheta), -(rad - dTheta));
    ctx.arc(ox, oy, Math.max(0.05, rMid - dr) * scale, -(rad - dTheta), -(rad + dTheta), true);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  ctx.fillStyle = '#10b981';
  ctx.beginPath(); ctx.arc(toX(bounds[0], rad), toY(bounds[0], rad), 5.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f43f5e';
  ctx.beginPath(); ctx.arc(toX(bounds[1], rad), toY(bounds[1], rad), 5.5, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = '#e2e8f0';
  ctx.font = 'bold 11px sans-serif';
  ctx.fillText('O', ox - 14, oy + 14);
}

new ResizeObserver(resize).observe(canvas.parentElement);
renderRegions();
renderQuiz();
setTimeout(() => { resize(); updateAll(); }, 30);
</script>
</body>
</html>`
}
