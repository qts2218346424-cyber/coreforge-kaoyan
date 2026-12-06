import type { InteractiveCoursewareItem } from '../interactiveCourseware'

export const avlTreeCourseware: InteractiveCoursewareItem = {
  id: 'cw-avl-tree',
  title: '🌳 AVL 平衡二叉树四种自平衡旋转 (LL/RR/LR/RL) 动态实验室',
  domain: 'cs_408',
  subject: '数据结构',
  difficulty: '每年必考大题',
  tags: ['408', '数据结构', '树', 'AVL树', '平衡二叉树', 'LL旋转', 'RR旋转', 'LR旋转', 'RL旋转'],
  summary: '单步仿真 AVL 树节点插入与自平衡调整全过程。动态计算每个节点的平衡因子 (BF=hL-hR)，高亮寻找“最小不平衡子树的根”，可视化演示 LL 单右旋、RR 单左旋、LR 先左后右双旋、RL 先右后左双旋。',
  learningPoints: [
    '平衡因子 BF = 左子树高度 - 右子树高度，合法取值为 -1, 0, 1',
    '插入节点后，从插入点向根回溯，第一个 |BF| > 1 的节点即为“最小不平衡子树的根 A”',
    '旋转前后二叉排序树的【中序遍历次序恒定不变】',
    'LL 型在 A 处做右单旋；RR 型在 A 处做左单旋；LR 型先对左孩子做左旋，再对 A 做右旋；RL 型先对右孩子做右旋，再对 A 做左旋'
  ],
  embedHtml: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
  :root {
    color-scheme: dark;
    --bg-color: #0b0f19;
    --card-bg: #121827;
    --border-color: #1f293d;
    --text-primary: #f1f5f9;
    --text-secondary: #94a3b8;
    --accent: #38bdf8;
    --accent-glow: rgba(56, 189, 248, 0.2);
    --success: #10b981;
    --warning: #f59e0b;
    --danger: #ef4444;
  }
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    scrollbar-width: thin;
    scrollbar-color: rgba(148, 163, 184, 0.28) transparent;
  }
  *::-webkit-scrollbar { width: 5px; height: 5px; }
  *::-webkit-scrollbar-track { background: transparent; }
  *::-webkit-scrollbar-thumb {
    background: rgba(148, 163, 184, 0.28);
    border-radius: 999px;
  }
  *::-webkit-scrollbar-thumb:hover { background: rgba(56, 189, 248, 0.45); }
  html, body { color-scheme: dark; }
  body {
    background: var(--bg-color);
    color: var(--text-primary);
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    padding: 12px;
    height: 100vh;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 8px;
    border-bottom: 1px solid var(--border-color);
    margin-bottom: 10px;
    flex-shrink: 0;
  }
  h1 { font-size: 16px; font-weight: 700; color: var(--accent); display: flex; align-items: center; gap: 8px; }
  .badge { background: rgba(56,189,248,0.15); color: #38bdf8; font-size: 11px; padding: 2px 8px; border-radius: 999px; border: 1px solid rgba(56,189,248,0.3); }
  .layout {
    display: grid;
    grid-template-columns: 310px 1fr;
    gap: 10px;
    flex: 1;
    min-height: 0;
  }
  .panel {
    background: var(--card-bg);
    border: 1px solid var(--border-color);
    border-radius: 12px;
    padding: 12px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    overflow-y: auto;
  }
  .canvas-panel {
    position: relative;
    background: radial-gradient(circle at 50% 50%, #151d30 0%, #0c111d 100%);
    display: flex;
    flex-direction: column;
    padding: 0;
    overflow: hidden;
  }
  .controls-group { display: flex; flex-direction: column; gap: 8px; }
  .label { font-size: 12px; font-weight: 600; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.5px; }
  .input-row { display: flex; gap: 8px; }
  input[type="number"] {
    background: #080c14;
    border: 1px solid var(--border-color);
    border-radius: 8px;
    color: #fff;
    padding: 8px 10px;
    font-size: 13px;
    width: 100%;
    outline: none;
  }
  input[type="number"]:focus { border-color: var(--accent); }
  button {
    white-space: nowrap;
    flex-shrink: 0;
    background: #1e293b;
    border: 1px solid var(--border-color);
    color: var(--text-primary);
    padding: 7px 12px;
    border-radius: 8px;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.15s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
  }
  button:hover { background: #334155; border-color: var(--accent); }
  button.primary { background: #0284c7; border-color: #0ea5e9; color: #fff; }
  button.primary:hover { background: #0369a1; }
  .preset-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
  .log-box {
    background: #080d18;
    border: 1px solid var(--border-color);
    border-radius: 8px;
    padding: 8px;
    font-family: monospace;
    font-size: 11px;
    color: #38bdf8;
    max-height: 112px;
    overflow-y: auto;
    line-height: 1.5;
  }
  .tips-card {
    background: rgba(245, 158, 11, 0.08);
    border: 1px solid rgba(245, 158, 11, 0.25);
    border-radius: 8px;
    padding: 10px;
    font-size: 11px;
    color: #fbbf24;
    line-height: 1.6;
  }
  
  .code-viewer {
    background: #060911;
    border: 1px solid var(--border-color);
    border-radius: 8px;
    padding: 8px 10px;
    font-family: 'JetBrains Mono', 'Fira Code', monospace;
    font-size: 11px;
    line-height: 1.6;
    color: #94a3b8;
    overflow-x: auto;
  }
  .code-line {
    padding: 1px 4px;
    border-radius: 4px;
    transition: all 0.2s;
  }
  .code-line.active {
    background: rgba(56, 189, 248, 0.2);
    color: #38bdf8;
    font-weight: bold;
    border-left: 2.5px solid #38bdf8;
  }
  .code-kw { color: #f43f5e; font-weight: 600; }
  .code-fn { color: #38bdf8; font-weight: 600; }
  .code-cm { color: #64748b; font-style: italic; }

  svg { width: 100%; height: 100%; }
  .node-circle {
    fill: #1e293b;
    stroke: #38bdf8;
    stroke-width: 2.5px;
    transition: all 0.4s ease;
    cursor: pointer;
  }
  .node-circle.unbalanced {
    stroke: #f59e0b;
    stroke-width: 3px;
    fill: rgba(245, 158, 11, 0.24);
    filter: drop-shadow(0 0 8px rgba(245, 158, 11, 0.75));
  }
  .unbalanced-halo {
    fill: none;
    stroke: #f59e0b;
    stroke-width: 1.5px;
    stroke-dasharray: 4 3;
    opacity: 0.9;
    animation: halo-pulse 1.1s ease-in-out infinite;
  }
  @keyframes halo-pulse {
    0%, 100% { transform: scale(1); opacity: 0.95; }
    50% { transform: scale(1.12); opacity: 0.45; }
  }
  .node-text { fill: #f1f5f9; font-size: 13px; font-weight: 700; text-anchor: middle; dominant-baseline: central; pointer-events: none; }
  .bf-pill { font-size: 10px; font-weight: 700; text-anchor: middle; dominant-baseline: central; fill: #fbbf24; }
  .bf-pill.danger { fill: #fbbf24; font-size: 11px; }
  .tree-line { stroke: #334155; stroke-width: 2px; transition: all 0.4s ease; }
  .stats-bar {
    position: absolute;
    top: 12px;
    left: 12px;
    right: 12px;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    z-index: 10;
    pointer-events: none;
  }
  .stats-bar-group {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    align-items: center;
    pointer-events: auto;
  }
  .derive-banner {
    background: rgba(15, 23, 42, 0.9);
    backdrop-filter: blur(8px);
    border: 1px solid rgba(56, 189, 248, 0.35);
    padding: 5px 10px;
    border-radius: 8px;
    font-size: 11.5px;
    color: #e2e8f0;
    display: flex;
    align-items: center;
    gap: 8px;
    max-width: 100%;
  }
  .derive-banner.warn {
    border-color: rgba(245, 158, 11, 0.65);
    background: rgba(69, 26, 3, 0.72);
    color: #fde68a;
  }
  .replay-row {
    display: flex;
    gap: 6px;
    margin-top: 2px;
  }
  .replay-row button {
    flex: 1;
    padding: 6px 8px;
    font-size: 11px;
  }
  .stat-pill {
    background: rgba(18, 24, 39, 0.85);
    backdrop-filter: blur(8px);
    border: 1px solid var(--border-color);
    padding: 4px 10px;
    border-radius: 6px;
    font-size: 11px;
    color: var(--text-secondary);
  }
  .stat-pill b { color: var(--accent); }

  @media (max-width: 768px) {
    body {
      padding: 10px;
      height: auto;
      min-height: 100%;
      overflow-x: auto;
      overflow-y: auto;
      -webkit-overflow-scrolling: touch;
    }
    header {
      flex-direction: column;
      align-items: flex-start;
      gap: 6px;
      padding-bottom: 8px;
      margin-bottom: 8px;
    }
    h1 {
      font-size: 13.5px;
    }
    .layout {
      display: flex;
      flex-direction: column;
      gap: 10px;
      min-width: 100%;
    }
    .panel {
      padding: 10px;
      overflow: visible;
      max-height: none;
    }
    .canvas-panel {
      min-height: 400px;
      height: 400px;
      overflow: hidden;
      border-radius: 12px;
    }
  }
</style>
</head>
<body>

<header>
  <h1><span>🌳</span> AVL 平衡二叉树四种自平衡旋转仿真实验</h1>
  <div style="display: flex; gap: 8px; align-items: center; flex-wrap: wrap;">
    <span class="badge">2027 408 大纲核心 · 高频大题</span>
    <span style="font-size: 11px; color: var(--text-secondary);">琥珀光环 = 最小不平衡子树根 · 黄色数字 = BF (hL - hR)</span>
  </div>
</header>

<div class="layout">
  <div class="panel">
    <div class="controls-group">
      <div class="label">插入新键值</div>
      <div class="input-row">
        <input type="number" id="nodeValue" placeholder="如 25" value="15" min="1" max="999">
        <button class="primary" onclick="insertFromInput()">插入</button>
      </div>
    </div>

    <div class="controls-group">
      <div class="label">4 种经典失衡旋转预设</div>
      <div class="preset-grid">
        <button onclick="runPreset('LL')">🔄 LL 型 (右旋)</button>
        <button onclick="runPreset('RR')">🔄 RR 型 (左旋)</button>
        <button onclick="runPreset('LR')">🔁 LR 型 (先左后右)</button>
        <button onclick="runPreset('RL')">🔁 RL 型 (先右后左)</button>
      </div>
      <div class="replay-row">
        <button id="btnReplay" class="primary" onclick="replayLastRotation()">⏮ 单步回放</button>
        <button id="btnPrevStep" onclick="stepFrame(-1)">◀ 上一步</button>
        <button id="btnNextStep" onclick="stepFrame(1)">▶ 下一步</button>
      </div>
      <button onclick="resetTree()" style="margin-top: 2px; color: #ef4444; border-color: rgba(239,68,68,0.3);">🗑️ 清空重置树</button>
    </div>

    <div class="controls-group">
      <div class="label">408 核心算法步进代码</div>
      <div class="code-viewer" id="codeBox">
        <div class="code-line" id="line1"><span class="code-cm">// 最小失衡子树 A 自平衡调整</span></div>
        <div class="code-line" id="line2"><span class="code-kw">AVLNode*</span> <span class="code-fn">RotateRight</span>(A) {</div>
        <div class="code-line" id="line3">&nbsp;&nbsp;B = A->left;</div>
        <div class="code-line" id="line4">&nbsp;&nbsp;A->left = B->right;</div>
        <div class="code-line" id="line5">&nbsp;&nbsp;B->right = A;</div>
        <div class="code-line" id="line6">&nbsp;&nbsp;UpdateHeight(A); UpdateHeight(B);</div>
        <div class="code-line" id="line7">&nbsp;&nbsp;<span class="code-kw">return</span> B; <span class="code-cm">// 新根</span></div>
        <div class="code-line" id="line8">}</div>
      </div>
    </div>

    <div class="controls-group">
      <div class="label">旋转调优实时追踪日志</div>
      <div class="log-box" id="logBox">准备就绪，请插入节点或点击上方预设。</div>
    </div>

    <div class="tips-card">
      <b>💡 408 考场秒杀口诀：</b><br>
      • 寻找最小失衡节点 A（回溯首个 |BF| > 1 处）<br>
      • LL型：在 A 处做【右单旋】<br>
      • RR型：在 A 处做【左单旋】<br>
      • LR型：左孩子左旋，A 处右旋<br>
      • RL型：右孩子右旋，A 处左旋<br>
      • 牢记：<b>旋转前后中序遍历次序永不改变！</b>
    </div>
  </div>

  <div class="panel canvas-panel">
    <div class="stats-bar">
      <div class="derive-banner" id="deriveBanner">
        <span id="deriveHint">就绪：插入节点或选择预设触发旋转推导</span>
      </div>
      <div class="stats-bar-group">
        <div class="stat-pill">节点数: <b id="statCount">0</b></div>
        <div class="stat-pill">树高度: <b id="statHeight">0</b></div>
        <div class="stat-pill">状态: <b id="statStatus" style="color: #10b981;">平衡</b></div>
      </div>
    </div>
    <svg id="treeSvg"></svg>
  </div>
</div>

<script>
class AVLNode {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
    this.height = 1;
    this.bf = 0;
    this.x = 0;
    this.y = 0;
  }
}

let root = null;
const logBox = document.getElementById('logBox');
let lastSequenceFrames = [];
let currentFrameIdx = -1;
let playbackTimer = null;

function cloneTree(node) {
  if (!node) return null;
  const copy = new AVLNode(node.val);
  copy.height = node.height;
  copy.bf = node.bf;
  copy.left = cloneTree(node.left);
  copy.right = cloneTree(node.right);
  return copy;
}

function stopPlayback() {
  if (playbackTimer) {
    clearInterval(playbackTimer);
    playbackTimer = null;
  }
}

function log(msg) {
  logBox.innerHTML += '<div>> ' + msg + '</div>';
  logBox.scrollTop = logBox.scrollHeight;
}

function clearLog() {
  logBox.innerHTML = '';
}

function getHeight(node) {
  return node ? node.height : 0;
}

function updateNodeProps(node) {
  if (!node) return;
  const hl = getHeight(node.left);
  const hr = getHeight(node.right);
  node.height = Math.max(hl, hr) + 1;
  node.bf = hl - hr;
}

function recomputeAllProps(node) {
  if (!node) return;
  recomputeAllProps(node.left);
  recomputeAllProps(node.right);
  updateNodeProps(node);
}

function bstInsertRaw(node, val) {
  if (!node) return { tree: new AVLNode(val), inserted: true };
  if (val < node.val) {
    const r = bstInsertRaw(node.left, val);
    node.left = r.tree;
    updateNodeProps(node);
    return { tree: node, inserted: r.inserted };
  }
  if (val > node.val) {
    const r = bstInsertRaw(node.right, val);
    node.right = r.tree;
    updateNodeProps(node);
    return { tree: node, inserted: r.inserted };
  }
  return { tree: node, inserted: false };
}

function findLowestUnbalanced(node, val) {
  if (!node) return null;
  let deeper = null;
  if (val < node.val) deeper = findLowestUnbalanced(node.left, val);
  else if (val > node.val) deeper = findLowestUnbalanced(node.right, val);
  if (deeper) return deeper;
  return Math.abs(node.bf) > 1 ? node : null;
}

function rightRotate(y, silent) {
  if (!silent) log('<span style="color: #fbbf24;">⚡ [右单旋]</span> 围绕节点 ' + y.val + ' 向右旋转');
  const x = y.left;
  const T2 = x.right;
  x.right = y;
  y.left = T2;
  updateNodeProps(y);
  updateNodeProps(x);
  return x;
}

function leftRotate(x, silent) {
  if (!silent) log('<span style="color: #fbbf24;">⚡ [左单旋]</span> 围绕节点 ' + x.val + ' 向左旋转');
  const y = x.right;
  const T2 = y.left;
  y.left = x;
  x.right = T2;
  updateNodeProps(x);
  updateNodeProps(y);
  return y;
}

function replaceSubtree(treeRoot, targetVal, nextSubtree) {
  if (!treeRoot) return nextSubtree;
  if (treeRoot.val === targetVal) return nextSubtree;
  if (targetVal < treeRoot.val) treeRoot.left = replaceSubtree(treeRoot.left, targetVal, nextSubtree);
  else treeRoot.right = replaceSubtree(treeRoot.right, targetVal, nextSubtree);
  recomputeAllProps(treeRoot);
  return treeRoot;
}

function renderFrame(frame) {
  const treeToRender = frame ? frame.tree : root;
  const unbalancedVal = frame ? frame.unbalancedVal : null;
  const hint = frame ? frame.hint : '已保持平衡 (AVL)';
  const statusText = frame ? frame.statusText : '已保持平衡 (AVL)';
  const isWarn = Boolean(frame && frame.isWarn);

  const banner = document.getElementById('deriveBanner');
  const hintEl = document.getElementById('deriveHint');
  if (banner && hintEl) {
    banner.className = 'derive-banner' + (isWarn ? ' warn' : '');
    hintEl.innerText = hint;
  }

  const svg = document.getElementById('treeSvg');
  svg.innerHTML = '';
  if (!treeToRender) {
    document.getElementById('statCount').innerText = '0';
    document.getElementById('statHeight').innerText = '0';
    document.getElementById('statStatus').innerText = '空树';
    document.getElementById('statStatus').style.color = '#94a3b8';
    return;
  }

  const hTree = getHeight(treeToRender);
  const vWidth = Math.max(520, svg.clientWidth || 600);
  const vHeight = Math.max(280, hTree * 68 + 70);
  svg.setAttribute('viewBox', '0 0 ' + vWidth + ' ' + vHeight);
  svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
  assignCoordinates(treeToRender, vWidth / 2, 56, vWidth * 0.22);

  function drawLines(node) {
    if (!node) return;
    if (node.left) {
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', node.x);
      line.setAttribute('y1', node.y);
      line.setAttribute('x2', node.left.x);
      line.setAttribute('y2', node.left.y);
      line.setAttribute('class', 'tree-line');
      svg.appendChild(line);
      drawLines(node.left);
    }
    if (node.right) {
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', node.x);
      line.setAttribute('y1', node.y);
      line.setAttribute('x2', node.right.x);
      line.setAttribute('y2', node.right.y);
      line.setAttribute('class', 'tree-line');
      svg.appendChild(line);
      drawLines(node.right);
    }
  }
  drawLines(treeToRender);

  function drawNodes(node) {
    if (!node) return;
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    const isUnbalanced = Math.abs(node.bf) > 1 || (unbalancedVal !== null && node.val === unbalancedVal);

    if (isUnbalanced) {
      const halo = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      halo.setAttribute('cx', node.x);
      halo.setAttribute('cy', node.y);
      halo.setAttribute('r', '24');
      halo.setAttribute('class', 'unbalanced-halo');
      halo.style.transformOrigin = node.x + 'px ' + node.y + 'px';
      g.appendChild(halo);
    }

    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('cx', node.x);
    circle.setAttribute('cy', node.y);
    circle.setAttribute('r', '18');
    circle.setAttribute('class', 'node-circle' + (isUnbalanced ? ' unbalanced' : ''));
    g.appendChild(circle);

    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('x', node.x);
    text.setAttribute('y', node.y);
    text.setAttribute('class', 'node-text');
    text.textContent = node.val;
    g.appendChild(text);

    const bfText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    bfText.setAttribute('x', node.x + 20);
    bfText.setAttribute('y', node.y - 16);
    bfText.setAttribute('class', 'bf-pill' + (isUnbalanced ? ' danger' : ''));
    bfText.textContent = 'BF=' + (node.bf > 0 ? '+' : '') + node.bf;
    g.appendChild(bfText);

    svg.appendChild(g);
    drawNodes(node.left);
    drawNodes(node.right);
  }
  drawNodes(treeToRender);

  const total = countNodes(treeToRender);
  const h = getHeight(treeToRender);
  document.getElementById('statCount').innerText = total;
  document.getElementById('statHeight').innerText = h;
  document.getElementById('statStatus').innerText = statusText;
  document.getElementById('statStatus').style.color = isWarn ? '#f59e0b' : '#10b981';
}

function renderTree() {
  renderFrame(lastSequenceFrames[currentFrameIdx] || null);
}

function countNodes(node) {
  if (!node) return 0;
  return 1 + countNodes(node.left) + countNodes(node.right);
}

function assignCoordinates(node, x, y, spread) {
  if (!node) return;
  node.x = x;
  node.y = y;
  const nextSpread = Math.max(spread * 0.52, 28);
  if (node.left) assignCoordinates(node.left, x - spread, y + 64, nextSpread);
  if (node.right) assignCoordinates(node.right, x + spread, y + 64, nextSpread);
}

function insertVal(v, options) {
  const opts = options || {};
  const working = cloneTree(root);
  const { tree: insertedTree, inserted } = bstInsertRaw(working, v);
  if (!inserted) {
    log('⚠️ 节点 [' + v + '] 已存在，跳过');
    return;
  }
  log('➕ 插入节点 [' + v + ']');

  const frames = [];
  const unbalanced = findLowestUnbalanced(insertedTree, v);

  if (!unbalanced) {
    root = insertedTree;
    frames.push({
      tree: cloneTree(root),
      unbalancedVal: null,
      hint: '插入节点 [' + v + '] · 全树保持平衡 (|BF| ≤ 1)',
      statusText: '已保持平衡 (AVL)',
      isWarn: false,
    });
  } else {
    const bf = unbalanced.bf;
    const bfStr = (bf > 0 ? '+' : '') + bf;
    let rotType = '';
    if (bf > 1 && unbalanced.left && v < unbalanced.left.val) rotType = 'LL';
    else if (bf < -1 && unbalanced.right && v > unbalanced.right.val) rotType = 'RR';
    else if (bf > 1 && unbalanced.left && v > unbalanced.left.val) rotType = 'LR';
    else rotType = 'RL';

    const rotLabel = rotType === 'LL' ? 'LL 右单旋' : rotType === 'RR' ? 'RR 左单旋' : rotType === 'LR' ? 'LR 双旋转' : 'RL 双旋转';
    log('🚨 检测到节点 ' + unbalanced.val + ' (BF=' + bfStr + ') 发生 <b style="color:#f59e0b">' + rotLabel + '</b>');

    // Frame 1: 失衡瞬间（高亮最小不平衡子树根节点）
    frames.push({
      tree: cloneTree(insertedTree),
      unbalancedVal: unbalanced.val,
      hint: '节点 ' + unbalanced.val + ' BF = ' + bfStr + '，触发 ' + rotLabel,
      statusText: rotType + ' 失衡待旋转',
      isWarn: true,
    });

    // 执行调整并记录中间步（双旋）与终态
    let balancedTree = cloneTree(insertedTree);
    let targetNode = findLowestUnbalanced(balancedTree, v);

    if (rotType === 'LL') {
      const newSub = rightRotate(targetNode, false);
      balancedTree = replaceSubtree(balancedTree, unbalanced.val, newSub);
    } else if (rotType === 'RR') {
      const newSub = leftRotate(targetNode, false);
      balancedTree = replaceSubtree(balancedTree, unbalanced.val, newSub);
    } else if (rotType === 'LR') {
      targetNode.left = leftRotate(targetNode.left, false);
      recomputeAllProps(balancedTree);
      frames.push({
        tree: cloneTree(balancedTree),
        unbalancedVal: unbalanced.val,
        hint: 'LR 第 1 步：左孩子左旋完成，转为 LL 型（待围绕节点 ' + unbalanced.val + ' 右旋）',
        statusText: 'LR 第 1 步完成',
        isWarn: true,
      });
      targetNode = findLowestUnbalanced(balancedTree, v);
      const newSub = rightRotate(targetNode, false);
      balancedTree = replaceSubtree(balancedTree, unbalanced.val, newSub);
    } else if (rotType === 'RL') {
      targetNode.right = rightRotate(targetNode.right, false);
      recomputeAllProps(balancedTree);
      frames.push({
        tree: cloneTree(balancedTree),
        unbalancedVal: unbalanced.val,
        hint: 'RL 第 1 步：右孩子右旋完成，转为 RR 型（待围绕节点 ' + unbalanced.val + ' 左旋）',
        statusText: 'RL 第 1 步完成',
        isWarn: true,
      });
      targetNode = findLowestUnbalanced(balancedTree, v);
      const newSub = leftRotate(targetNode, false);
      balancedTree = replaceSubtree(balancedTree, unbalanced.val, newSub);
    }

    root = balancedTree;
    frames.push({
      tree: cloneTree(root),
      unbalancedVal: null,
      hint: '✅ 节点 ' + unbalanced.val + ' 完成 ' + rotLabel + ' · 恢复平衡（中序序列不变）',
      statusText: '已保持平衡 (AVL)',
      isWarn: false,
    });
  }

  lastSequenceFrames = lastSequenceFrames.concat(frames);
  if (opts.animateRotation && frames.length > 1) {
    const startIdx = lastSequenceFrames.length - frames.length;
    playFramesRange(startIdx, lastSequenceFrames.length - 1);
  } else {
    currentFrameIdx = lastSequenceFrames.length - 1;
    renderTree();
  }
}

function playFramesRange(startIdx, endIdx) {
  stopPlayback();
  currentFrameIdx = startIdx;
  renderTree();
  if (startIdx >= endIdx) return;
  playbackTimer = setInterval(() => {
    if (currentFrameIdx < endIdx) {
      currentFrameIdx++;
      renderTree();
    } else {
      stopPlayback();
    }
  }, 850);
}

function replayLastRotation() {
  if (!lastSequenceFrames.length) return;
  playFramesRange(0, lastSequenceFrames.length - 1);
}

function stepFrame(delta) {
  stopPlayback();
  if (!lastSequenceFrames.length) return;
  currentFrameIdx = Math.max(0, Math.min(lastSequenceFrames.length - 1, currentFrameIdx + delta));
  renderTree();
}

function insertFromInput() {
  const inp = document.getElementById('nodeValue');
  const v = parseInt(inp.value, 10);
  if (isNaN(v)) return;
  insertVal(v, { animateRotation: true });
  inp.value = '';
  inp.placeholder = '已插入 ' + v + '，继续输入...';
}

function resetTree() {
  stopPlayback();
  root = null;
  lastSequenceFrames = [];
  currentFrameIdx = -1;
  clearLog();
  log('已清空平衡树');
  renderFrame({
    tree: null,
    unbalancedVal: null,
    hint: '已清空平衡树 · 请插入节点或点击上方预设',
    statusText: '空树',
    isWarn: false,
  });
}

function runPreset(type) {
  resetTree();
  log('<b>🚀 正在推演 ' + type + ' 型失衡旋转过程...</b>');
  let seq = [];
  if (type === 'LL') seq = [30, 20, 10];
  else if (type === 'RR') seq = [10, 20, 30];
  else if (type === 'LR') seq = [30, 10, 20];
  else if (type === 'RL') seq = [10, 30, 20];

  seq.forEach((val) => insertVal(val, { animateRotation: false }));
  if (lastSequenceFrames.length > 0) {
    playFramesRange(0, lastSequenceFrames.length - 1);
  }
}

window.addEventListener('resize', renderTree);
runPreset('LR');
</script>
</body>
</html>`
}
