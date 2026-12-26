import type { InteractiveCoursewareItem } from '../interactiveCourseware'

export const matrixEigenCourseware: InteractiveCoursewareItem = {
  id: 'cw-matrix-eigen',
  title: '📐 线代特征值、可对角化与实对称正交实战台',
  domain: 'math',
  subject: '线性代数',
  difficulty: '每年必考大题',
  tags: ['考研数学', '线性代数', '特征值', '特征向量', '可对角化', '实对称正交', '磁吸验证', '即场自测'],
  summary: '按住画布拖拽测试向量 v，实时观察 Av 夹角与伸缩比——拖近特征主轴瞬间触发磁吸高亮光环与 Av=λv 命中提示！内置 4 类考研高频矩阵（含不可对角化剪切重根矩阵），实时完成迹/行列式双核验算与可对角化判定。',
  learningPoints: [
    '拖拽测试向量 v：亲手验证只有落在特征方向上的向量才满足 Av 与 v 共线（Δθ = 0°）',
    '考研三步双核验算：必查 λ₁ + λ₂ = tr(A) 与 λ₁·λ₂ = det(A)，考场零计算失误',
    '不可对角化陷阱：代数重数 = 2 但几何重数 = 1（如剪切矩阵）时，特征向量不足，不能相似对角化！',
    '实对称矩阵正交对角化：不同特征值对应的特征向量天然垂直 90°'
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
    --accent: #38bdf8; --eigen1: #ec4899; --eigen2: #10b981;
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
  .label { font-size: 11px; font-weight: 700; color: var(--text-secondary); letter-spacing: 0.4px; }
  .preset-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
  .preset-btn {
    background: #0a101d; border: 1px solid var(--border-color); color: var(--text-primary);
    padding: 6px 8px; border-radius: 8px; font-size: 11px; font-weight: 600; cursor: pointer; text-align: left;
  }
  .preset-btn.active { border-color: #38bdf8; background: rgba(56,189,248,0.14); color: #e0f2fe; }
  .matrix-box {
    display: flex; align-items: center; justify-content: center; gap: 8px;
    background: #080c14; padding: 8px; border-radius: 8px; border: 1px solid var(--border-color);
  }
  .bracket { font-size: 32px; font-weight: 200; color: var(--accent); line-height: 1; }
  .m-grid { display: grid; grid-template-columns: 52px 52px; gap: 6px; }
  .m-grid input {
    background: #1e293b; border: 1px solid var(--border-color); border-radius: 6px;
    color: #fff; padding: 5px; text-align: center; font-size: 13px; font-weight: 700;
    outline: none; font-family: ui-monospace, monospace;
  }
  .m-grid input:focus { border-color: var(--accent); }
  .result-card {
    background: #080c14; border: 1px solid var(--border-color); border-radius: 8px;
    padding: 9px 10px; font-size: 11.5px; line-height: 1.65; font-family: ui-monospace, monospace;
  }
  .diag-pill {
    border-radius: 8px; padding: 8px 10px; font-size: 11px; font-weight: 700; line-height: 1.45; border: 1px solid;
  }
  .ok-pill { background: rgba(16,185,129,0.12); border-color: rgba(16,185,129,0.42); color: #a7f3d0; }
  .bad-pill { background: rgba(244,63,94,0.12); border-color: rgba(244,63,94,0.42); color: #fecdd3; }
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
  canvas { width: 100%; height: 100%; cursor: grab; display: block; touch-action: none; }
  canvas:active { cursor: grabbing; }
  @media (max-width: 780px) {
    body { height: auto; overflow-y: auto; }
    .layout { grid-template-columns: 1fr; }
    .canvas-panel { height: 340px; }
  }
</style>
</head>
<body>

<header>
  <h1><span>📐</span> 特征值、可对角化与实对称正交实战台</h1>
  <span class="badge">真题实战 + 拖拽磁吸</span>
</header>

<div class="layout">
  <div class="panel">
    <div style="display:flex;flex-direction:column;gap:6px;">
      <div class="label">考研必考 4 类经典矩阵预设</div>
      <div class="preset-grid" id="presetGrid"></div>
    </div>

    <div class="matrix-box">
      <span style="font-size:12px;font-weight:700;color:#94a3b8;">A =</span>
      <span class="bracket">[</span>
      <div class="m-grid">
        <input id="m11" type="number" step="0.5" value="2" oninput="onMatrixEdit()">
        <input id="m12" type="number" step="0.5" value="1" oninput="onMatrixEdit()">
        <input id="m21" type="number" step="0.5" value="1" oninput="onMatrixEdit()">
        <input id="m22" type="number" step="0.5" value="2" oninput="onMatrixEdit()">
      </div>
      <span class="bracket">]</span>
    </div>

    <div id="diagPill" class="diag-pill ok-pill">计算判定中...</div>

    <div style="display:flex;flex-direction:column;gap:5px;">
      <div class="label">三步手算与双核验算</div>
      <div class="result-card" id="resultCard">计算中...</div>
    </div>

    <div class="quiz-box">
      <div id="quizQ" style="font-weight:700;color:#e0e7ff;"></div>
      <div class="quiz-opts" id="quizOpts"></div>
      <div id="quizFb" style="margin-top:6px;font-size:11px;display:none;"></div>
    </div>
  </div>

  <div class="panel canvas-panel">
    <div class="hud">
      <div class="hud-pill">
        <span style="color:#fbbf24;">● 拖拽黄向量 v</span>
        <span style="color:#38bdf8;">● 变换后 Av</span>
        <span style="color:#ec4899;">— 特征轴</span>
      </div>
      <div class="hud-pill" id="dragReadout">Δθ=0° · ||Av||/||v||=1.00</div>
    </div>
    <canvas id="eigenCanvas"></canvas>
  </div>
</div>

<script>
const canvas = document.getElementById('eigenCanvas');
const ctx = canvas.getContext('2d');

const PRESETS = [
  { id: 'sym', name: '实对称矩阵', sub: '特征轴垂直 90°', m: [2, 1, 1, 2], quizQ: '自测：此实对称矩阵能否正交相似对角化？', ans: '可以正交对角化' },
  { id: 'diag', name: '普通可对角化', sub: '两互异特征值', m: [3, 1, 0, 1], quizQ: '自测：矩阵有互异单根时一定可对角化吗？', ans: '一定可以' },
  { id: 'shear', name: '不可对角化剪切', sub: '重根 λ=2 缺特征向量', m: [2, 1, 0, 2], quizQ: '自测：该剪切矩阵能否相似对角化？', ans: '不能对角化' },
  { id: 'rank1', name: '秩 1 降维矩阵', sub: 'det=0 必含 λ=0', m: [2, 1, 2, 1], quizQ: '自测：det(A)=0 的矩阵至少有几个 0 特征值？', ans: '至少 1 个' }
];

let activePreset = 0;
let angle = 0.25;
let dragging = false;
let logicW = 460, logicH = 340;

function renderPresets() {
  document.getElementById('presetGrid').innerHTML = PRESETS.map((p, i) =>
    '<button type="button" class="preset-btn ' + (i === activePreset ? 'active' : '') + '" onclick="applyPreset(' + i + ')">' +
    '<div style="font-weight:700;">' + p.name + '</div>' +
    '<div style="font-size:10px;opacity:0.75;">' + p.sub + '</div></button>'
  ).join('');
}

function applyPreset(i) {
  activePreset = i;
  const m = PRESETS[i].m;
  document.getElementById('m11').value = m[0];
  document.getElementById('m12').value = m[1];
  document.getElementById('m21').value = m[2];
  document.getElementById('m22').value = m[3];
  renderPresets();
  renderQuiz();
  updateAll();
}

function renderQuiz() {
  const p = PRESETS[activePreset];
  const opts = p.id === 'sym' ? ['可以正交对角化', '不能对角化']
    : p.id === 'diag' ? ['一定可以', '不一定']
    : p.id === 'shear' ? ['不能对角化', '可以正交对角化']
    : ['至少 1 个', '一定没有'];
  document.getElementById('quizQ').textContent = p.quizQ;
  document.getElementById('quizFb').style.display = 'none';
  document.getElementById('quizOpts').innerHTML = opts.map(o =>
    '<button type="button" class="quiz-opt" onclick="answerQuiz(this,' + JSON.stringify(o).replace(/"/g, '&quot;') + ')">' + o + '</button>'
  ).join('');
}

function answerQuiz(btn, o) {
  const p = PRESETS[activePreset];
  document.querySelectorAll('.quiz-opt').forEach(b => b.classList.remove('right', 'wrong'));
  const fb = document.getElementById('quizFb');
  if (o === p.ans) {
    btn.classList.add('right');
    fb.style.color = '#34d399';
    fb.textContent = '✓ 秒杀正确！拖动右侧黄色向量 v 去磁吸命中特征轴亲自验证！';
  } else {
    btn.classList.add('wrong');
    fb.style.color = '#fda4af';
    fb.textContent = '✗ 再核对上方「几何重数 vs 代数重数」与 det(A) 判定条！';
  }
  fb.style.display = 'block';
}

function getMatrix() {
  return [
    parseFloat(document.getElementById('m11').value) || 0,
    parseFloat(document.getElementById('m12').value) || 0,
    parseFloat(document.getElementById('m21').value) || 0,
    parseFloat(document.getElementById('m22').value) || 0
  ];
}

function analyze(m) {
  const [a, b, c, d] = m;
  const tr = a + d;
  const det = a * d - b * c;
  const disc = tr * tr - 4 * det;
  const isSym = Math.abs(b - c) < 1e-6;
  const eigens = [];
  if (disc >= -1e-6) {
    const sq = Math.sqrt(Math.max(0, disc));
    const l1 = (tr + sq) / 2;
    const l2 = (tr - sq) / 2;
    const getVec = lam => {
      if (Math.abs(b) > 1e-5) return normalize([b, lam - a]);
      if (Math.abs(c) > 1e-5) return normalize([lam - d, c]);
      if (Math.abs(a - lam) < 1e-5) return [1, 0];
      return [0, 1];
    };
    if (Math.abs(l1 - l2) < 1e-5) {
      const isScalar = Math.abs(b) < 1e-5 && Math.abs(c) < 1e-5 && Math.abs(a - d) < 1e-5;
      if (isScalar) {
        eigens.push({ lam: l1, v: [1, 0] }, { lam: l1, v: [0, 1] });
      } else {
        eigens.push({ lam: l1, v: getVec(l1) });
      }
      return { tr, det, disc, isSym, eigens, diagonalizable: isScalar, reason: isScalar ? '标量矩阵 λE，天然可正交对角化' : '重根 λ=' + l1.toFixed(1) + ' 但几何重数 1 < 代数重数 2，不可相似对角化！' };
    }
    eigens.push({ lam: l1, v: getVec(l1) }, { lam: l2, v: getVec(l2) });
    return { tr, det, disc, isSym, eigens, diagonalizable: true, reason: isSym ? '实对称矩阵：可正交相似对角化（特征轴夹角 90°）' : '两互异实特征值：一定可相似对角化' };
  }
  return { tr, det, disc, isSym, eigens: [], diagonalizable: false, reason: '复共轭特征值（纯旋转成分），实数域内无实特征轴' };
}

function normalize(v) {
  const len = Math.hypot(v[0], v[1]) || 1;
  return [v[0] / len, v[1] / len];
}

function onMatrixEdit() { updateAll(); }

function updateAll() {
  const m = getMatrix();
  const info = analyze(m);
  const pill = document.getElementById('diagPill');
  pill.className = 'diag-pill ' + (info.diagonalizable ? 'ok-pill' : 'bad-pill');
  pill.textContent = (info.diagonalizable ? '✓ 可对角化：' : '✗ 不可实对角化：') + info.reason;

  const lamText = info.eigens.length
    ? info.eigens.map((e, i) => 'λ' + (i + 1) + ' = ' + e.lam.toFixed(2) + '，v' + (i + 1) + ' ≈ (' + e.v[0].toFixed(2) + ', ' + e.v[1].toFixed(2) + ')').join('<br>')
    : '无实特征值（Δ = ' + info.disc.toFixed(2) + ' &lt; 0）';

  document.getElementById('resultCard').innerHTML =
    '<div style="color:#93c5fd;">λ² − (' + info.tr.toFixed(1) + ')λ + (' + info.det.toFixed(1) + ') = 0</div>' +
    '<div style="color:#34d399;">验算：tr(A) = ' + info.tr.toFixed(2) + ' · det(A) = ' + info.det.toFixed(2) + '</div>' +
    '<div style="color:#e2e8f0;margin-top:3px;">' + lamText + '</div>';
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

function drawArrow(ox, oy, x, y, color, width, label) {
  ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = width;
  ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(x, y); ctx.stroke();
  const ang = Math.atan2(y - oy, x - ox);
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x - 10 * Math.cos(ang - 0.35), y - 10 * Math.sin(ang - 0.35));
  ctx.lineTo(x - 10 * Math.cos(ang + 0.35), y - 10 * Math.sin(ang + 0.35));
  ctx.closePath(); ctx.fill();
  if (label) {
    ctx.font = 'bold 11px sans-serif';
    ctx.fillText(label, x + 8, y - 6);
  }
}

function draw() {
  const m = getMatrix();
  const [a, b, c, d] = m;
  const info = analyze(m);
  const w = logicW, h = logicH;
  ctx.clearRect(0, 0, w, h);

  const ox = w / 2, oy = h / 2;
  const unit = Math.min(w, h) * 0.14;

  ctx.strokeStyle = 'rgba(56,189,248,0.16)';
  ctx.lineWidth = 1;
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath();
    ctx.moveTo(ox + (a * i + b * -3) * unit, oy - (c * i + d * -3) * unit);
    ctx.lineTo(ox + (a * i + b * 3) * unit, oy - (c * i + d * 3) * unit);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(ox + (a * -3 + b * i) * unit, oy - (c * -3 + d * i) * unit);
    ctx.lineTo(ox + (a * 3 + b * i) * unit, oy - (c * 3 + d * i) * unit);
    ctx.stroke();
  }

  ctx.strokeStyle = 'rgba(148,163,184,0.28)';
  ctx.setLineDash([4, 4]);
  ctx.beginPath(); ctx.arc(ox, oy, unit, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);

  info.eigens.forEach((eg, idx) => {
    const col = idx === 0 ? '#ec4899' : '#10b981';
    ctx.strokeStyle = col;
    ctx.lineWidth = 2;
    ctx.globalAlpha = 0.6;
    ctx.beginPath();
    ctx.moveTo(ox - eg.v[0] * unit * 3.5, oy + eg.v[1] * unit * 3.5);
    ctx.lineTo(ox + eg.v[0] * unit * 3.5, oy - eg.v[1] * unit * 3.5);
    ctx.stroke();
    ctx.globalAlpha = 1;
  });

  const vx = Math.cos(angle), vy = Math.sin(angle);
  const avx = a * vx + b * vy;
  const avy = c * vx + d * vy;
  const normAv = Math.hypot(avx, avy);
  const cross = vx * avy - vy * avx;
  const dot = vx * avx + vy * avy;
  const deltaDeg = normAv > 1e-5 ? Math.abs(Math.atan2(cross, dot) * 180 / Math.PI) : 0;
  const isEigenHit = normAv > 1e-4 && (deltaDeg < 3.8 || Math.abs(deltaDeg - 180) < 3.8);

  if (isEigenHit) {
    ctx.fillStyle = 'rgba(16,185,129,0.16)';
    ctx.beginPath(); ctx.arc(ox, oy, unit * 1.25, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#34d399';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(ox, oy, unit * 1.25, 0, Math.PI * 2); ctx.stroke();
  }

  drawArrow(ox, oy, ox + avx * unit, oy - avy * unit, isEigenHit ? '#34d399' : '#38bdf8', 3, 'Av');
  drawArrow(ox, oy, ox + vx * unit, oy - vy * unit, '#fbbf24', 3, 'v');

  const lamRatio = dot >= 0 ? normAv : -normAv;
  document.getElementById('dragReadout').innerHTML = isEigenHit
    ? '<b style="color:#34d399;">★ 磁吸命中特征轴！Av = (' + lamRatio.toFixed(2) + ')v</b>'
    : 'Δθ=' + deltaDeg.toFixed(1) + '° · 伸缩=' + normAv.toFixed(2) + '（拖动找共线方向）';
}

function updateAngleFromPointer(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  const dx = clientX - rect.left - rect.width / 2;
  const dy = -(clientY - rect.top - rect.height / 2);
  let nextAng = Math.atan2(dy, dx);
  const info = analyze(getMatrix());
  for (const eg of info.eigens) {
    const ea = Math.atan2(eg.v[1], eg.v[0]);
    for (const cand of [ea, ea + Math.PI, ea - Math.PI]) {
      const diff = Math.abs(Math.atan2(Math.sin(nextAng - cand), Math.cos(nextAng - cand)));
      if (diff < 0.065) nextAng = cand;
    }
  }
  angle = nextAng;
  draw();
}

canvas.addEventListener('pointerdown', e => { dragging = true; canvas.setPointerCapture(e.pointerId); updateAngleFromPointer(e.clientX, e.clientY); });
canvas.addEventListener('pointermove', e => { if (dragging) updateAngleFromPointer(e.clientX, e.clientY); });
canvas.addEventListener('pointerup', () => { dragging = false; });

new ResizeObserver(resize).observe(canvas.parentElement);
renderPresets();
renderQuiz();
setTimeout(() => { resize(); updateAll(); }, 30);
</script>
</body>
</html>`
}
