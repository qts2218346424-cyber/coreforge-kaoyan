import type { InteractiveCoursewareItem } from '../interactiveCourseware'

export const taylorApproxCourseware: InteractiveCoursewareItem = {
  id: 'cw-taylor-approx',
  title: '📐 考研高等数学 · 泰勒展开与未定式极限排雷实战台',
  domain: 'math',
  subject: '高等数学',
  difficulty: '每年必考大题',
  tags: ['考研数学', '高等数学', '泰勒公式', '麦克劳林', '极限排雷', '佩亚诺余项', '上下同阶', '即场自测'],
  summary: '直击考研高数失分重灾区！内置 4 道经典未定式极限排雷真题（首项抵消坍塌预警、3步规范推导、最少展开阶数即时自测），配合鼠标十字误差探针与有效拟合安全区绿带，让你彻底掌握“上下同阶”做题铁律。',
  learningPoints: [
    '真题排雷模式：亲眼看到展阶不足时，首项相减抵消导致的错误结论与红灯告警',
    '十字误差探针：鼠标移至画布任意 x 处实时读出 f(x)、P_n(x) 与绝对误差 |f(x) - P_n(x)|',
    '有效安全区绿带：高亮误差 < 0.05 的局部区间，直观理解佩亚诺余项 o(x^n) 的局部收敛范围',
    '上下同阶铁律：分母为 x^k 时，分子所有差式项必须齐刷刷展到 x^k，切忌提前用等价无穷小替换'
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
    --real-func: #3b82f6;
    --taylor-func: #ec4899;
    --ok: #10b981;
    --bad: #f43f5e;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    background: var(--bg-color);
    color: var(--text-primary);
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", sans-serif;
    padding: 14px;
    height: 100vh;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 10px;
    border-bottom: 1px solid var(--border-color);
    margin-bottom: 10px;
    flex-shrink: 0;
    gap: 8px;
    flex-wrap: wrap;
  }
  h1 { font-size: 15px; font-weight: 700; color: var(--accent); display: flex; align-items: center; gap: 8px; }
  .badge { background: rgba(16,185,129,0.16); color: #34d399; font-size: 11px; padding: 2px 9px; border-radius: 999px; border: 1px solid rgba(16,185,129,0.32); font-weight: 600; }
  .mode-tabs { display: inline-flex; gap: 4px; background: #0f172a; padding: 3px; border-radius: 9px; border: 1px solid var(--border-color); }
  .mode-btn {
    border: none; background: transparent; color: var(--text-secondary); padding: 4px 10px;
    font-size: 11px; font-weight: 600; border-radius: 6px; cursor: pointer; transition: all 0.15s;
  }
  .mode-btn.active { background: #38bdf8; color: #082f49; }
  .layout { display: grid; grid-template-columns: 332px 1fr; gap: 12px; flex: 1; min-height: 0; }
  .panel {
    background: var(--card-bg); border: 1px solid var(--border-color); border-radius: 12px;
    padding: 12px; display: flex; flex-direction: column; gap: 10px; overflow-y: auto;
  }
  .canvas-panel {
    background: radial-gradient(circle at 50% 45%, #151d30 0%, #0b101d 100%);
    position: relative; display: flex; flex-direction: column; padding: 0; overflow: hidden;
  }
  .controls-group { display: flex; flex-direction: column; gap: 6px; }
  .label { font-size: 11px; font-weight: 700; color: var(--text-secondary); letter-spacing: 0.4px; }
  select {
    background: #080c14; border: 1px solid var(--border-color); border-radius: 8px;
    color: #fff; padding: 7px 10px; font-size: 12px; width: 100%; outline: none;
  }
  select:focus { border-color: var(--accent); }
  .exam-pills { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
  .exam-pill {
    text-align: left; background: #0a101d; border: 1px solid var(--border-color); border-radius: 8px;
    color: var(--text-primary); padding: 6px 8px; font-size: 11px; cursor: pointer; line-height: 1.35; transition: all 0.15s;
  }
  .exam-pill.active { border-color: #38bdf8; background: rgba(56,189,248,0.14); color: #e0f2fe; }
  .slider-box { background: #080c14; padding: 9px 10px; border-radius: 8px; border: 1px solid var(--border-color); }
  input[type="range"] { width: 100%; accent-color: var(--taylor-func); cursor: pointer; margin-top: 5px; }
  .diag-box { border-radius: 9px; padding: 9px 10px; font-size: 11px; line-height: 1.55; border: 1px solid; }
  .diag-bad { background: rgba(244,63,94,0.12); border-color: rgba(244,63,94,0.45); color: #fecdd3; }
  .diag-ok { background: rgba(16,185,129,0.12); border-color: rgba(16,185,129,0.42); color: #a7f3d0; }
  .formula-card {
    background: #080c14; border: 1px solid var(--border-color); border-radius: 8px;
    padding: 9px 10px; font-size: 11.5px; line-height: 1.6; font-family: ui-monospace, monospace;
  }
  .quiz-box {
    background: rgba(99,102,241,0.10); border: 1px solid rgba(129,140,248,0.32);
    border-radius: 9px; padding: 9px 10px; font-size: 11px; line-height: 1.5;
  }
  .quiz-opts { display: flex; gap: 6px; margin-top: 6px; flex-wrap: wrap; }
  .quiz-opt {
    border: 1px solid rgba(148,163,184,0.3); background: #0f172a; color: #e2e8f0;
    padding: 4px 9px; border-radius: 6px; font-size: 11px; font-weight: 600; cursor: pointer;
  }
  .quiz-opt.right { background: #10b981; border-color: #34d399; color: #052e16; }
  .quiz-opt.wrong { background: #f43f5e; border-color: #fb7185; color: #fff; }
  .tips-card {
    background: rgba(236,72,153,0.08); border: 1px solid rgba(236,72,153,0.25);
    border-radius: 8px; padding: 9px 10px; font-size: 11px; color: #f472b6; line-height: 1.55;
  }
  .hud {
    position: absolute; top: 10px; left: 12px; right: 12px; z-index: 10;
    display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; pointer-events: none;
  }
  .hud-pill {
    font-size: 11px; color: var(--text-secondary); background: rgba(15,23,42,0.86);
    padding: 5px 10px; border-radius: 8px; border: 1px solid rgba(148,163,184,0.22);
    display: inline-flex; gap: 10px; align-items: center; font-variant-numeric: tabular-nums;
  }
  canvas { width: 100%; height: 100%; cursor: crosshair; display: block; }
  @media (max-width: 780px) {
    body { height: auto; overflow-y: auto; }
    .layout { grid-template-columns: 1fr; }
    .canvas-panel { height: 340px; }
  }
</style>
</head>
<body>

<header>
  <h1><span>📐</span> 泰勒展开与未定式极限排雷实战台</h1>
  <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
    <div class="mode-tabs">
      <button type="button" class="mode-btn active" id="btnModeExam" onclick="setMode('exam')">真题极限排雷</button>
      <button type="button" class="mode-btn" id="btnModeFree" onclick="setMode('free')">自由函数拟合</button>
    </div>
    <span class="badge">真题实战 + 即场自测</span>
  </div>
</header>

<div class="layout">
  <div class="panel">
    <div class="controls-group" id="examGroup">
      <div class="label">选择考研经典未定式极限（默认首项抵消陷阱题）</div>
      <div class="exam-pills" id="examPills"></div>
    </div>

    <div class="controls-group" id="freeGroup" style="display:none;">
      <div class="label">选择目标函数 f(x)</div>
      <select id="funcSelect" onchange="updateAll()">
        <option value="sin" selected>f(x) = sin(x)</option>
        <option value="cos">f(x) = cos(x)</option>
        <option value="exp">f(x) = e^x</option>
        <option value="ln">f(x) = ln(1 + x)</option>
      </select>
    </div>

    <div class="controls-group">
      <div class="label">调节泰勒展开最高阶 n</div>
      <div class="slider-box">
        <div style="display:flex;justify-content:space-between;font-size:12px;">
          <span>当前展开阶数：</span>
          <b id="nVal" style="color:var(--taylor-func);font-size:14px;font-variant-numeric:tabular-nums;">2 阶</b>
        </div>
        <input type="range" id="orderRange" min="1" max="8" step="1" value="2" oninput="updateAll()">
        <div style="display:flex;justify-content:space-between;font-size:10px;color:#64748b;margin-top:4px;" id="safeRangeText">有效安全区估算中...</div>
      </div>
    </div>

    <div id="diagBox" class="diag-box diag-bad" style="display:none;"></div>

    <div class="controls-group">
      <div class="label">当前展开多项式与推导步骤</div>
      <div class="formula-card" id="formulaBox">计算中...</div>
    </div>

    <div class="quiz-box" id="quizBox" style="display:none;">
      <div id="quizQuestion" style="font-weight:700;color:#e0e7ff;"></div>
      <div class="quiz-opts" id="quizOpts"></div>
      <div id="quizFeedback" style="margin-top:6px;font-size:11px;display:none;"></div>
    </div>

    <div class="tips-card">
      <b>考场上下同阶铁律：</b><br>
      • 先看分母阶数 k，分子每一项都展开到 x^k，绝不在加减差式中提前用等价无穷小！<br>
      • 移动鼠标到画布任意位置，可启用<b>十字误差探针</b>查看某点逼近精度。
    </div>
  </div>

  <div class="panel canvas-panel">
    <div class="hud">
      <div class="hud-pill">
        <span style="color:#60a5fa;">● 真实曲线</span>
        <span style="color:#f472b6;">● n阶近似 P_n(x)</span>
        <span style="color:#34d399;">▮ 安全区 |误差|&lt;0.05</span>
      </div>
      <div class="hud-pill" id="probeReadout">移动鼠标启用误差探针</div>
    </div>
    <canvas id="mathCanvas"></canvas>
  </div>
</div>

<script>
const canvas = document.getElementById('mathCanvas');
const ctx = canvas.getContext('2d');

const EXAM_CASES = [
  {
    id: 'x-sinx',
    label: '(x − sin x) / x³',
    sub: '首项抵消必考',
    baseFunc: 'sin',
    minOrder: 3,
    defaultOrder: 2,
    ansText: '1/6',
    wrongText: '若只展到 1~2 阶：sin x ≈ x，分子变成 x − x = 0，误判极限为 0！',
    steps: [
      '① 分母为 x³，分子必齐展到 x³ 项',
      '② sin x = x − x³/6 + o(x³)',
      '③ (x − (x − x³/6 + o(x³))) / x³ → 1/6'
    ],
    quizQ: '即场自测：求 lim (x−sin x)/x³，sin x 最少展到几阶？',
    quizOpts: [1, 2, 3, 4]
  },
  {
    id: 'exp-diff',
    label: '(eˣ − 1 − x − x²/2) / x³',
    sub: '二阶连续抵消',
    baseFunc: 'exp',
    minOrder: 3,
    defaultOrder: 2,
    ansText: '1/6',
    wrongText: '若只展到 2 阶：eˣ ≈ 1+x+x²/2，前三项全抵消，丢掉决定极限的 x³/6！',
    steps: [
      '① 分母为 x³，前三项 1、x、x²/2 全被减掉',
      '② eˣ = 1 + x + x²/2 + x³/6 + o(x³)',
      '③ 分子余项 x³/6 + o(x³)，除以 x³ → 1/6'
    ],
    quizQ: '即场自测：eˣ 减去前三项除以 x³，最少展到几阶？',
    quizOpts: [2, 3, 4, 5]
  },
  {
    id: 'cos-diff',
    label: '(cos x − 1 + x²/2) / x⁴',
    sub: '偶次四阶高频',
    baseFunc: 'cos',
    minOrder: 4,
    defaultOrder: 3,
    ansText: '1/24',
    wrongText: 'cos x 的 3 阶项系数为 0！展到 3 阶仍只有 1 − x²/2，抵消归零！',
    steps: [
      '① 分母为 x⁴，偶函数注意奇次项全为 0',
      '② cos x = 1 − x²/2 + x⁴/24 + o(x⁴)',
      '③ 分子留 x⁴/24 + o(x⁴)，除以 x⁴ → 1/24'
    ],
    quizQ: '即场自测：求该四阶极限，cos x 最少展到几阶？',
    quizOpts: [2, 3, 4, 6]
  },
  {
    id: 'ln-diff',
    label: '(ln(1+x) − x + x²/2) / x³',
    sub: '对数符号陷阱',
    baseFunc: 'ln',
    minOrder: 3,
    defaultOrder: 2,
    ansText: '1/3',
    wrongText: 'ln(1+x) 的 3 阶系数是 +1/3（不是 +1/6！），展阶不足直接丢失符号与系数！',
    steps: [
      '① 记牢 ln(1+x) = x − x²/2 + x³/3 − …',
      '② 分子 (x − x²/2 + x³/3) − x + x²/2 = x³/3',
      '③ 除以 x³ 得真值 1/3（谨防写成 1/6！）'
    ],
    quizQ: '即场自测：ln(1+x) − x + x²/2 除以 x³，最少展到几阶？',
    quizOpts: [1, 2, 3, 4]
  }
];

let mode = 'exam';
let activeCaseIdx = 0;
let probeX = null;
let logicW = 500, logicH = 360;

function factorial(n) {
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}

function evalReal(fn, x) {
  if (fn === 'sin') return Math.sin(x);
  if (fn === 'cos') return Math.cos(x);
  if (fn === 'exp') return Math.exp(x);
  if (fn === 'ln') return x > -0.99 ? Math.log(1 + x) : NaN;
  return 0;
}

function evalTaylor(fn, n, x) {
  let sum = 0;
  for (let k = 0; k <= n; k++) {
    if (fn === 'sin' && k % 2 === 1) sum += (k % 4 === 1 ? 1 : -1) * Math.pow(x, k) / factorial(k);
    if (fn === 'cos' && k % 2 === 0) sum += (k % 4 === 0 ? 1 : -1) * Math.pow(x, k) / factorial(k);
    if (fn === 'exp') sum += Math.pow(x, k) / factorial(k);
    if (fn === 'ln' && k >= 1) sum += (k % 2 === 1 ? 1 : -1) * Math.pow(x, k) / k;
  }
  return sum;
}

function formatFormula(fn, n) {
  const parts = [];
  for (let k = 0; k <= n; k++) {
    if (fn === 'sin' && k % 2 === 1) {
      const sign = k % 4 === 1 ? (parts.length ? ' + ' : '') : (parts.length ? ' − ' : '−');
      parts.push(k === 1 ? sign + 'x' : sign + 'x^' + k + '/' + factorial(k));
    }
    if (fn === 'cos' && k % 2 === 0) {
      const sign = k % 4 === 0 ? (parts.length ? ' + ' : '') : (parts.length ? ' − ' : '−');
      parts.push(k === 0 ? '1' : sign + 'x^' + k + '/' + factorial(k));
    }
    if (fn === 'exp') {
      const sign = parts.length ? ' + ' : '';
      parts.push(k === 0 ? '1' : k === 1 ? sign + 'x' : sign + 'x^' + k + '/' + factorial(k));
    }
    if (fn === 'ln' && k >= 1) {
      const sign = k % 2 === 1 ? (parts.length ? ' + ' : '') : (parts.length ? ' − ' : '−');
      parts.push(k === 1 ? 'x' : sign + 'x^' + k + '/' + k);
    }
  }
  return parts.join('') + ' + o(x^' + n + ')';
}

function computeSafeRadius(fn, n) {
  let maxSafe = 0;
  for (let x = 0.05; x <= 4.5; x += 0.05) {
    const r = evalReal(fn, x);
    const t = evalTaylor(fn, n, x);
    const rNeg = evalReal(fn, -x);
    const tNeg = evalTaylor(fn, n, -x);
    const okPos = Number.isFinite(r) && Math.abs(r - t) < 0.05;
    const okNeg = fn === 'ln' && x >= 0.9 ? true : (Number.isFinite(rNeg) && Math.abs(rNeg - tNeg) < 0.05);
    if (okPos && okNeg) maxSafe = x;
    else break;
  }
  return maxSafe;
}

function renderExamPills() {
  const wrap = document.getElementById('examPills');
  wrap.innerHTML = EXAM_CASES.map((c, idx) =>
    '<button type="button" class="exam-pill ' + (idx === activeCaseIdx ? 'active' : '') + '" onclick="selectCase(' + idx + ')">' +
    '<div style="font-weight:700;">' + c.label + '</div>' +
    '<div style="font-size:10px;opacity:0.75;">' + c.sub + '</div></button>'
  ).join('');
}

function selectCase(idx) {
  activeCaseIdx = idx;
  const c = EXAM_CASES[idx];
  document.getElementById('orderRange').value = c.defaultOrder;
  renderExamPills();
  renderQuiz();
  updateAll();
}

function renderQuiz() {
  const box = document.getElementById('quizBox');
  if (mode !== 'exam') { box.style.display = 'none'; return; }
  const c = EXAM_CASES[activeCaseIdx];
  box.style.display = 'block';
  document.getElementById('quizQuestion').textContent = c.quizQ;
  document.getElementById('quizFeedback').style.display = 'none';
  document.getElementById('quizOpts').innerHTML = c.quizOpts.map(v =>
    '<button type="button" class="quiz-opt" onclick="answerQuiz(' + v + ', this)">' + v + ' 阶</button>'
  ).join('');
}

function answerQuiz(val, btn) {
  const c = EXAM_CASES[activeCaseIdx];
  const fb = document.getElementById('quizFeedback');
  document.querySelectorAll('.quiz-opt').forEach(b => b.classList.remove('right', 'wrong'));
  if (val === c.minOrder) {
    btn.classList.add('right');
    fb.style.color = '#34d399';
    fb.textContent = '✓ 正确！已自动为你切到 ' + c.minOrder + ' 阶验证精确收敛过程（极限值 = ' + c.ansText + '）。';
    document.getElementById('orderRange').value = c.minOrder;
    updateAll();
  } else {
    btn.classList.add('wrong');
    fb.style.color = '#fda4af';
    fb.textContent = val < c.minOrder
      ? '✗ 偏低：' + val + ' 阶无法避开首项抵消，请再往高阶试一试！'
      : '△ 可算出答案，但不是“最少”必要阶数（考场展开多余阶会浪费时间），再想想！';
  }
  fb.style.display = 'block';
}

function setMode(next) {
  mode = next;
  document.getElementById('btnModeExam').classList.toggle('active', next === 'exam');
  document.getElementById('btnModeFree').classList.toggle('active', next === 'free');
  document.getElementById('examGroup').style.display = next === 'exam' ? 'flex' : 'none';
  document.getElementById('freeGroup').style.display = next === 'free' ? 'flex' : 'none';
  if (next === 'exam') selectCase(activeCaseIdx);
  else {
    document.getElementById('diagBox').style.display = 'none';
    document.getElementById('quizBox').style.display = 'none';
    updateAll();
  }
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

function getActiveFunc() {
  return mode === 'exam' ? EXAM_CASES[activeCaseIdx].baseFunc : document.getElementById('funcSelect').value;
}

function updateAll() {
  const n = parseInt(document.getElementById('orderRange').value, 10);
  const fn = getActiveFunc();
  document.getElementById('nVal').textContent = n + ' 阶';
  const safeR = computeSafeRadius(fn, n);
  document.getElementById('safeRangeText').textContent = '误差<0.05 安全范围：|x| ≤ ' + safeR.toFixed(2);

  const diag = document.getElementById('diagBox');
  const fbox = document.getElementById('formulaBox');
  if (mode === 'exam') {
    const c = EXAM_CASES[activeCaseIdx];
    const ok = n >= c.minOrder;
    diag.style.display = 'block';
    diag.className = 'diag-box ' + (ok ? 'diag-ok' : 'diag-bad');
    diag.innerHTML = ok
      ? '<b>✓ 排雷通过（上下同阶精确匹配）：</b><br>当前 ' + n + ' 阶 ≥ 必要阶 ' + c.minOrder + ' 阶，极限精确得出 = <b>' + c.ansText + '</b>！'
      : '<b>⚠ 首项抵消坍塌告警：</b><br>' + c.wrongText;
    fbox.innerHTML =
      '<div style="color:#93c5fd;margin-bottom:4px;">P_' + n + '(x) = ' + formatFormula(fn, n) + '</div>' +
      c.steps.map(s => '<div style="color:#cbd5e1;">' + s + '</div>').join('');
  } else {
    diag.style.display = 'none';
    fbox.innerHTML = '<div style="color:#93c5fd;">P_' + n + '(x) = ' + formatFormula(fn, n) + '</div>';
  }
  draw();
}

function draw() {
  const fn = getActiveFunc();
  const n = parseInt(document.getElementById('orderRange').value, 10);
  const w = logicW, h = logicH;
  ctx.clearRect(0, 0, w, h);

  const xMin = fn === 'ln' ? -1.4 : -4.6;
  const xMax = 4.6;
  const yMin = -2.8, yMax = 3.2;
  const toX = x => ((x - xMin) / (xMax - xMin)) * w;
  const toY = y => h - ((y - yMin) / (yMax - yMin)) * h;

  const safeR = computeSafeRadius(fn, n);
  if (safeR > 0.04) {
    const lx = toX(fn === 'ln' ? Math.max(-0.92, -safeR) : -safeR);
    const rx = toX(safeR);
    ctx.fillStyle = 'rgba(16, 185, 129, 0.11)';
    ctx.fillRect(lx, 0, Math.max(2, rx - lx), h);
    ctx.strokeStyle = 'rgba(16, 185, 129, 0.4)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(lx, 0); ctx.lineTo(lx, h);
    ctx.moveTo(rx, 0); ctx.lineTo(rx, h);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  ctx.strokeStyle = 'rgba(148, 163, 184, 0.12)';
  ctx.lineWidth = 1;
  for (let gx = Math.ceil(xMin); gx <= Math.floor(xMax); gx++) {
    const px = toX(gx);
    ctx.beginPath(); ctx.moveTo(px, 0); ctx.lineTo(px, h); ctx.stroke();
  }
  for (let gy = Math.ceil(yMin); gy <= Math.floor(yMax); gy++) {
    const py = toY(gy);
    ctx.beginPath(); ctx.moveTo(0, py); ctx.lineTo(w, py); ctx.stroke();
  }

  ctx.strokeStyle = 'rgba(148, 163, 184, 0.48)';
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(0, toY(0)); ctx.lineTo(w, toY(0)); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(toX(0), 0); ctx.lineTo(toX(0), h); ctx.stroke();

  ctx.strokeStyle = '#3b82f6';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  let started = false;
  for (let px = 0; px <= w; px += 2) {
    const x = xMin + (px / w) * (xMax - xMin);
    const y = evalReal(fn, x);
    if (!Number.isFinite(y) || y < -12 || y > 12) { started = false; continue; }
    const py = toY(y);
    if (!started) { ctx.moveTo(px, py); started = true; } else ctx.lineTo(px, py);
  }
  ctx.stroke();

  ctx.strokeStyle = '#ec4899';
  ctx.lineWidth = 2.4;
  ctx.setLineDash([6, 4]);
  ctx.beginPath();
  started = false;
  for (let px = 0; px <= w; px += 2) {
    const x = xMin + (px / w) * (xMax - xMin);
    const y = evalTaylor(fn, n, x);
    if (!Number.isFinite(y) || y < -12 || y > 12) { started = false; continue; }
    const py = toY(y);
    if (!started) { ctx.moveTo(px, py); started = true; } else ctx.lineTo(px, py);
  }
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = '#10b981';
  ctx.beginPath();
  ctx.arc(toX(0), toY(evalReal(fn, 0)), 5, 0, Math.PI * 2);
  ctx.fill();

  const readout = document.getElementById('probeReadout');
  if (probeX !== null && probeX >= xMin && probeX <= xMax) {
    const yr = evalReal(fn, probeX);
    const yt = evalTaylor(fn, n, probeX);
    const px = toX(probeX);
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.55)';
    ctx.lineWidth = 1.2;
    ctx.setLineDash([3, 3]);
    ctx.beginPath(); ctx.moveTo(px, 0); ctx.lineTo(px, h); ctx.stroke();
    ctx.setLineDash([]);
    if (Number.isFinite(yr) && Number.isFinite(yt)) {
      const pyR = toY(yr), pyT = toY(yt);
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(px, pyR); ctx.lineTo(px, pyT); ctx.stroke();
      ctx.fillStyle = '#60a5fa'; ctx.beginPath(); ctx.arc(px, pyR, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f472b6'; ctx.beginPath(); ctx.arc(px, pyT, 4.5, 0, Math.PI * 2); ctx.fill();
      const err = Math.abs(yr - yt);
      readout.innerHTML = 'x=' + probeX.toFixed(2) + ' · f=' + yr.toFixed(3) + ' · P=' + yt.toFixed(3) + ' · <b style="color:' + (err < 0.05 ? '#34d399' : '#fda4af') + '">误差 ' + err.toFixed(4) + '</b>';
    }
  } else {
    readout.textContent = '移动鼠标启用误差探针';
  }
}

canvas.addEventListener('mousemove', e => {
  const rect = canvas.getBoundingClientRect();
  const fn = getActiveFunc();
  const xMin = fn === 'ln' ? -1.4 : -4.6;
  const xMax = 4.6;
  probeX = xMin + ((e.clientX - rect.left) / rect.width) * (xMax - xMin);
  draw();
});
canvas.addEventListener('mouseleave', () => { probeX = null; draw(); });

new ResizeObserver(resize).observe(canvas.parentElement);
renderExamPills();
renderQuiz();
setTimeout(() => { resize(); updateAll(); }, 30);
</script>
</body>
</html>`
}
