import type { InteractiveCoursewareItem } from '../interactiveCourseware'

export const solidRevolutionCourseware: InteractiveCoursewareItem = {
  id: 'cw-solid-revolution',
  title: '🌀 旋转体体积（圆盘法 vs 柱壳法）考场选法实战台',
  domain: 'math',
  subject: '高等数学',
  difficulty: '每年必考大题',
  tags: ['考研数学', '高等数学', '旋转体体积', '圆盘法', '柱壳法', '反函数难易度', '微元法', '即场自测'],
  summary: '专为考研高数“旋转体体积选法犹豫”痛点打造！内置 4 道高频模型（含 y=sin x、y=x−x² 绕 y 轴迫使使用柱壳法的经典真题），支持圆盘/柱壳动画剖切、双方法积分式与反函数难易度直观对照，以及考场秒选即场自测。',
  learningPoints: [
    '圆盘法 vs 柱壳法核心区别：微元切片垂直于旋转轴用圆盘法，平行于旋转轴用柱壳法',
    '绕 y 轴但 y = f(x) 反解困难（如 y = sin x、y = x − x²）：果断选柱壳法 V = ∫ 2πx f(x) dx',
    '动态累积体积条：实时看到微元扫掠叠加出精确解析结果',
    '绕 x 轴且给出 y = f(x)：首选圆盘法 V = ∫ π[f(x)]² dx，无需绕弯'
  ],
  embedHtml: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
  :root {
    --bg-color: #0b0f19; --card-bg: #121827; --border-color: #1f293d;
    --text-primary: #f1f5f9; --text-secondary: #94a3b8;
    --accent: #38bdf8; --emerald: #10b981; --pink: #ec4899;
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
  .sim-panel {
    background: radial-gradient(circle at 50% 50%, #131b2e 0%, #0a0e1a 100%);
    position: relative; display: flex; flex-direction: column; padding: 0; overflow: hidden;
  }
  .label { font-size: 11px; font-weight: 700; color: var(--text-secondary); letter-spacing: 0.4px; }
  .model-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
  .model-btn {
    background: #0a101d; border: 1px solid var(--border-color); color: var(--text-primary);
    padding: 6px 8px; border-radius: 8px; font-size: 11px; cursor: pointer; text-align: left; line-height: 1.35;
  }
  .model-btn.active { border-color: #38bdf8; background: rgba(56,189,248,0.14); color: #e0f2fe; }
  .btn-row { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
  .mode-btn {
    background: #1e293b; border: 1px solid var(--border-color); color: #e2e8f0;
    padding: 7px; border-radius: 8px; font-size: 11px; font-weight: 600; cursor: pointer;
  }
  .mode-btn.active { background: #0284c7; border-color: #38bdf8; color: #fff; }
  .slider-box { background: #080c14; padding: 9px 10px; border-radius: 8px; border: 1px solid var(--border-color); }
  input[type="range"] { width: 100%; accent-color: var(--pink); cursor: pointer; margin-top: 4px; }
  .formula-card {
    background: #080c14; border: 1px solid var(--border-color); border-radius: 8px;
    padding: 9px 10px; font-size: 11px; line-height: 1.6; font-family: ui-monospace, monospace;
  }
  .quiz-box {
    background: rgba(99,102,241,0.10); border: 1px solid rgba(129,140,248,0.32);
    border-radius: 9px; padding: 9px 10px; font-size: 11px; line-height: 1.5;
  }
  .quiz-opts { display: flex; gap: 6px; margin-top: 6px; flex-wrap: wrap; }
  .quiz-opt {
    border: 1px solid rgba(148,163,184,0.3); background: #0f172a; color: #e2e8f0;
    padding: 4px 9px; border-radius: 6px; font-size: 11px; cursor: pointer; font-weight: 600;
  }
  .quiz-opt.right { background: #10b981; border-color: #34d399; color: #052e16; }
  .quiz-opt.wrong { background: #f43f5e; border-color: #fb7185; color: #fff; }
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
    .sim-panel { height: 340px; }
  }
</style>
</head>
<body>

<header>
  <h1><span>🌀</span> 旋转体体积 · 圆盘法 vs 柱壳法选法实战台</h1>
  <span class="badge">真题实战 + 即场自测</span>
</header>

<div class="layout">
  <div class="panel">
    <div style="display:flex;flex-direction:column;gap:6px;">
      <div class="label">选择考研高频旋转体模型</div>
      <div class="model-grid" id="modelGrid"></div>
    </div>

    <div style="display:flex;flex-direction:column;gap:6px;">
      <div class="label">微元剖切方法</div>
      <div class="btn-row">
        <button type="button" class="mode-btn active" id="btnDisc" onclick="setMethod('disc')">圆盘切片法</button>
        <button type="button" class="mode-btn" id="btnShell" onclick="setMethod('shell')">同心柱壳法</button>
      </div>
    </div>

    <div class="slider-box">
      <div style="display:flex;justify-content:space-between;font-size:12px;">
        <span>微元扫掠位置 x：</span>
        <b id="xVal" style="color:#ec4899;font-variant-numeric:tabular-nums;">1.00</b>
      </div>
      <input type="range" id="sliceRange" min="0.05" max="0.98" step="0.01" value="0.55" oninput="updateAll()">
    </div>

    <div class="formula-card" id="compareCard">计算中...</div>

    <div class="quiz-box">
      <div id="quizQ" style="font-weight:700;color:#e0e7ff;"></div>
      <div class="quiz-opts" id="quizOpts"></div>
      <div id="quizFb" style="margin-top:6px;font-size:11px;display:none;"></div>
    </div>
  </div>

  <div class="panel sim-panel">
    <div class="hud">
      <div class="hud-pill" id="hudLegend">圆盘切片 dV = π[f(x)]² dx</div>
      <div class="hud-pill" id="hudVol">累计 V = 0.00</div>
    </div>
    <canvas id="solidCanvas"></canvas>
  </div>
</div>

<script>
const canvas = document.getElementById('solidCanvas');
const ctx = canvas.getContext('2d');

const MODELS = [
  {
    id: 'sqrt', label: 'y = √x', sub: '绕 x 轴 [0, 4]',
    axis: 'x', a: 0, b: 4, f: x => Math.sqrt(x),
    best: 'disc', invDiff: '极易（x=y²）',
    exactStr: '8π ≈ 25.13',
    discFormula: '∫₀⁴ π(√x)² dx = 8π',
    shellFormula: '绕 y 轴才用柱壳：∫₀⁴ 2πx√x dx',
    quizQ: '自测：y=√x 在 [0,4] 绕 x 轴旋转，首选哪种方法？',
    quizAns: '圆盘切片法'
  },
  {
    id: 'parabola', label: 'y = x²', sub: '绕 y 轴 [0, 2]',
    axis: 'y', a: 0, b: 2, f: x => x * x,
    best: 'shell', invDiff: '中等（需改写 x=√y）',
    exactStr: '8π ≈ 25.13',
    discFormula: '需反解：∫₀⁴ π(2²−y) dy = 8π',
    shellFormula: '直写：∫₀² 2πx·x² dx = 8π',
    quizQ: '自测：y=x² 在 [0,2] 绕 y 轴旋转，哪种列式更直接？',
    quizAns: '同心柱壳法'
  },
  {
    id: 'sinx', label: 'y = sin x', sub: '绕 y 轴 [0, π]',
    axis: 'y', a: 0, b: Math.PI, f: x => Math.sin(x),
    best: 'shell', invDiff: '极难（arcsin 双值）',
    exactStr: '2π² ≈ 19.74',
    discFormula: '⚠ 极难！需拆 π−arcsin y 与 arcsin y',
    shellFormula: '秒杀：∫₀ᵖⁱ 2πx·sin x dx = 2π²',
    quizQ: '自测：y=sin x（[0,π]）绕 y 轴，考场首选？',
    quizAns: '同心柱壳法'
  },
  {
    id: 'arch', label: 'y = x − x²', sub: '抛物线拱门绕 y 轴',
    axis: 'y', a: 0, b: 1, f: x => x - x * x,
    best: 'shell', invDiff: '困难（需解一元二次反函数）',
    exactStr: 'π/6 ≈ 0.5236',
    discFormula: '⚠ 繁琐！需用求根公式拆左右两枝',
    shellFormula: '秒杀：∫₀¹ 2πx(x−x²) dx = π/6',
    quizQ: '自测：抛物线拱门 y=x−x² 绕 y 轴旋转，首选？',
    quizAns: '同心柱壳法'
  }
];

let activeIdx = 2;
let method = 'shell';
let logicW = 460, logicH = 340;

function renderModels() {
  document.getElementById('modelGrid').innerHTML = MODELS.map((m, i) =>
    '<button type="button" class="model-btn ' + (i === activeIdx ? 'active' : '') + '" onclick="selectModel(' + i + ')">' +
    '<div style="font-weight:700;">' + m.label + '</div>' +
    '<div style="font-size:10px;opacity:0.75;">' + m.sub + '</div></button>'
  ).join('');
}

function selectModel(i) {
  activeIdx = i;
  method = MODELS[i].best;
  syncMethodButtons();
  renderModels();
  renderQuiz();
  updateAll();
}

function setMethod(next) {
  method = next;
  syncMethodButtons();
  updateAll();
}

function syncMethodButtons() {
  document.getElementById('btnDisc').classList.toggle('active', method === 'disc');
  document.getElementById('btnShell').classList.toggle('active', method === 'shell');
}

function renderQuiz() {
  const m = MODELS[activeIdx];
  document.getElementById('quizQ').textContent = m.quizQ;
  document.getElementById('quizFb').style.display = 'none';
  document.getElementById('quizOpts').innerHTML = ['圆盘切片法', '同心柱壳法'].map(opt =>
    '<button type="button" class="quiz-opt" onclick="answerQuiz(this,' + JSON.stringify(opt).replace(/"/g, '&quot;') + ')">' + opt + '</button>'
  ).join('');
}

function answerQuiz(btn, opt) {
  const m = MODELS[activeIdx];
  document.querySelectorAll('.quiz-opt').forEach(b => b.classList.remove('right', 'wrong'));
  const fb = document.getElementById('quizFb');
  if (opt === m.quizAns) {
    btn.classList.add('right');
    fb.style.color = '#34d399';
    fb.textContent = '✓ 选法精准！解析结果 = ' + m.exactStr + '。';
  } else {
    btn.classList.add('wrong');
    fb.style.color = '#fda4af';
    fb.textContent = '✗ 再对比上方“反函数难易度”：' + m.invDiff + '！';
  }
  fb.style.display = 'block';
}

function computePartialVolume(m, frac) {
  const steps = 120;
  const end = m.a + (m.b - m.a) * frac;
  const dx = (end - m.a) / steps;
  let sum = 0;
  for (let i = 0; i < steps; i++) {
    const x = m.a + (i + 0.5) * dx;
    const y = Math.max(0, m.f(x));
    sum += (m.axis === 'x' ? Math.PI * y * y : 2 * Math.PI * x * y) * dx;
  }
  return sum;
}

function updateAll() {
  const m = MODELS[activeIdx];
  const frac = parseFloat(document.getElementById('sliceRange').value);
  const xPos = m.a + (m.b - m.a) * frac;
  document.getElementById('xVal').textContent = xPos.toFixed(2);
  const partialV = computePartialVolume(m, frac);
  document.getElementById('hudLegend').textContent = method === 'shell' ? '柱壳微元 dV = 2πx·f(x) dx' : '圆盘微元 dV = π[f(x)]² dx';
  document.getElementById('hudVol').textContent = '累计 V = ' + partialV.toFixed(3) + ' / 解析 ' + m.exactStr;

  document.getElementById('compareCard').innerHTML =
    '<div style="color:#fbbf24;">反函数难易度：' + m.invDiff + '</div>' +
    '<div style="color:' + (m.best === 'disc' ? '#34d399' : '#fda4af') + ';">圆盘：' + m.discFormula + '</div>' +
    '<div style="color:' + (m.best === 'shell' ? '#34d399' : '#93c5fd') + ';">柱壳：' + m.shellFormula + '</div>' +
    '<div style="color:#e2e8f0;margin-top:2px;">推荐首选：<b style="color:#34d399;">' + (m.best === 'shell' ? '同心柱壳法' : '圆盘切片法') + '</b></div>';
  draw();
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

function draw() {
  const m = MODELS[activeIdx];
  const frac = parseFloat(document.getElementById('sliceRange').value);
  const w = logicW, h = logicH;
  ctx.clearRect(0, 0, w, h);

  let maxY = 0.01;
  for (let i = 0; i <= 80; i++) {
    maxY = Math.max(maxY, m.f(m.a + (m.b - m.a) * (i / 80)));
  }

  if (m.axis === 'x') {
    const ox = w * 0.14, oy = h * 0.54;
    const sx = (w * 0.72) / (m.b - m.a);
    const sy = (h * 0.30) / maxY;
    ctx.strokeStyle = 'rgba(148,163,184,0.45)'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(20, oy); ctx.lineTo(w - 20, oy); ctx.stroke();
    ctx.fillStyle = 'rgba(56,189,248,0.14)'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i <= 60; i++) {
      const t = i / 60, x = m.a + (m.b - m.a) * t;
      const px = ox + (x - m.a) * sx, py = oy - m.f(x) * sy;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    for (let i = 60; i >= 0; i--) {
      const t = i / 60, x = m.a + (m.b - m.a) * t;
      ctx.lineTo(ox + (x - m.a) * sx, oy + m.f(x) * sy);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();

    const xCur = m.a + (m.b - m.a) * frac;
    const px = ox + (xCur - m.a) * sx;
    const ry = Math.max(4, m.f(xCur) * sy);
    ctx.fillStyle = 'rgba(236,72,153,0.42)';
    ctx.strokeStyle = '#f472b6'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(px, oy, 14, ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else {
    const ox = w * 0.50, oy = h * 0.78;
    const sx = (w * 0.36) / m.b;
    const sy = (h * 0.54) / maxY;
    ctx.strokeStyle = 'rgba(148,163,184,0.45)'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(ox, 28); ctx.lineTo(ox, oy + 20); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(28, oy); ctx.lineTo(w - 28, oy); ctx.stroke();
    ctx.fillStyle = '#94a3b8'; ctx.font = 'bold 11px sans-serif'; ctx.fillText('y (旋转轴)', ox + 8, 42);

    [-1, 1].forEach(dir => {
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2;
      ctx.fillStyle = 'rgba(56,189,248,0.10)';
      ctx.beginPath();
      ctx.moveTo(ox + dir * m.a * sx, oy);
      for (let i = 0; i <= 60; i++) {
        const x = m.a + (m.b - m.a) * (i / 60);
        ctx.lineTo(ox + dir * x * sx, oy - m.f(x) * sy);
      }
      ctx.lineTo(ox + dir * m.b * sx, oy);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    });

    const xCur = m.a + (m.b - m.a) * frac;
    const yCur = Math.max(0, m.f(xCur));
    const rx = Math.max(6, xCur * sx);
    const ch = yCur * sy;
    if (method === 'shell') {
      ctx.fillStyle = 'rgba(236,72,153,0.28)';
      ctx.strokeStyle = '#f472b6'; ctx.lineWidth = 2;
      ctx.fillRect(ox - rx, oy - ch, rx * 2, ch);
      ctx.strokeRect(ox - rx, oy - ch, rx * 2, ch);
      ctx.beginPath(); ctx.ellipse(ox, oy - ch, rx, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(ox, oy, rx, 10, 0, 0, Math.PI * 2); ctx.stroke();
    } else {
      ctx.fillStyle = 'rgba(16,185,129,0.34)';
      ctx.strokeStyle = '#34d399'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(ox, oy - ch, rx, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
  }
}

new ResizeObserver(resize).observe(canvas.parentElement);
renderModels();
syncMethodButtons();
renderQuiz();
setTimeout(() => { resize(); updateAll(); }, 30);
</script>
</body>
</html>`
}
