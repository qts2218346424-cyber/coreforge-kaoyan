export const sortingAlgorithmsCourseware = {
  id: 'cw-sorting-algorithms',
  embedHtml: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{font-family:system-ui,-apple-system,sans-serif;background:#0f172a;color:#e2e8f0;padding:16px;line-height:1.5}
  .card{background:#1e293b;border:1px solid rgba(148,163,184,.2);border-radius:14px;padding:16px;max-width:860px;margin:0 auto}
  .top{display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;align-items:center;margin-bottom:14px}
  h2{font-size:16px;font-weight:700;color:#f8fafc}
  .controls{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
  select,button{background:#0f172a;color:#e2e8f0;border:1px solid rgba(148,163,184,.3);border-radius:8px;padding:6px 12px;font-size:13px;cursor:pointer}
  button.primary{background:#2563eb;border-color:#3b82f6;color:#fff;font-weight:600}
  button:disabled{opacity:.45;cursor:not-allowed}
  .bars{display:flex;align-items:flex-end;justify-content:center;gap:8px;height:210px;padding:18px 10px 8px;background:#0b1220;border-radius:10px;margin-bottom:12px}
  .bar-wrap{display:flex;flex-direction:column;align-items:center;gap:6px;flex:1;max-width:56px}
  .bar{width:100%;border-radius:6px 6px 2px 2px;background:#38bdf8;transition:height .2s,background-color .2s;display:flex;align-items:flex-start;justify-content:center;padding-top:4px;font-size:11px;font-weight:700;color:#0f172a}
  .bar.pivot{background:#f59e0b}
  .bar.compare{background:#f43f5e;color:#fff}
  .bar.sorted{background:#10b981;color:#052e16}
  .idx{font-size:11px;color:#94a3b8}
  .meta{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;margin-bottom:10px}
  .stat{background:#0f172a;border:1px solid rgba(148,163,184,.18);border-radius:8px;padding:8px 10px;font-size:12px}
  .stat b{display:block;font-size:14px;color:#f8fafc;margin-top:2px}
  .log{background:#0f172a;border-radius:8px;padding:10px 12px;font-size:13px;color:#cbd5e1;min-height:44px}
</style>
</head>
<body>
<div class="card">
  <div class="top">
    <h2>408 内部排序算法单步推演实验室</h2>
    <div class="controls">
      <select id="algo">
        <option value="quick">快速排序（不稳定 · O(nlogn)）</option>
        <option value="heap">大根堆排序（不稳定 · O(nlogn)）</option>
        <option value="merge">二路归并排序（稳定 · O(nlogn)）</option>
        <option value="insert">直接插入排序（稳定 · O(n²)）</option>
      </select>
      <button id="reset">随机序列</button>
      <button id="step" class="primary">单步执行</button>
      <button id="auto">自动播放</button>
    </div>
  </div>
  <div id="bars" class="bars"></div>
  <div class="meta">
    <div class="stat">当前步数<b id="stepNum">0 / 0</b></div>
    <div class="stat">关键字比较<b id="cmpNum">0 次</b></div>
    <div class="stat">元素移动/交换<b id="swapNum">0 次</b></div>
    <div class="stat">408 考纲特性<b id="prop">不稳定 · 原地</b></div>
  </div>
  <div id="log" class="log">点击「单步执行」观察每趟排序的枢轴、比较与交换过程。</div>
</div>
<script>
let baseArr = [49, 38, 65, 97, 76, 13, 27, 49];
let frames = [];
let idx = 0;
let timer = null;

const propsMap = {
  quick: '不稳定 · 最坏 O(n²)',
  heap: '不稳定 · 建堆 O(n)',
  merge: '稳定 · 辅存 O(n)',
  insert: '稳定 · 有序最快 O(n)'
};

function genQuick(arr) {
  const a = arr.slice(), out = [];
  let cmp = 0, swp = 0;
  const snap = (msg, hi = {}) => out.push({ a: a.slice(), msg, cmp, swp, ...hi });
  snap('初始序列：注意两个 49 的相对位置变化（快速排序不稳定）');
  function qs(l, r) {
    if (l >= r) return;
    let i = l, j = r, pivot = a[l];
    snap('选定枢轴 pivot=' + pivot + ' (下标 ' + l + ')', { pivot: l });
    while (i < j) {
      while (i < j && (++cmp, a[j] >= pivot)) { snap('右指针 j=' + j + ' (' + a[j] + ' ≥ ' + pivot + ') 左移', { pivot: i, cmpIdx: [j] }); j--; }
      if (i < j) { a[i] = a[j]; swp++; snap('a[' + j + ']=' + a[j] + ' 填入左侧空位 ' + i, { cmpIdx: [i, j] }); }
      while (i < j && (++cmp, a[i] <= pivot)) { snap('左指针 i=' + i + ' (' + a[i] + ' ≤ ' + pivot + ') 右移', { pivot: j, cmpIdx: [i] }); i++; }
      if (i < j) { a[j] = a[i]; swp++; snap('a[' + i + ']=' + a[i] + ' 填入右侧空位 ' + j, { cmpIdx: [i, j] }); }
    }
    a[i] = pivot; swp++;
    snap('枢轴 ' + pivot + ' 归位到最终下标 ' + i, { sorted: [i] });
    qs(l, i - 1);
    qs(i + 1, r);
  }
  qs(0, a.length - 1);
  snap('快速排序完成！', { sorted: a.map((_, k) => k) });
  return out;
}

function genHeap(arr) {
  const a = arr.slice(), n = a.length, out = [];
  let cmp = 0, swp = 0;
  const snap = (msg, hi = {}) => out.push({ a: a.slice(), msg, cmp, swp, ...hi });
  snap('第 1 步：自底向上构造大根堆（从 ⌊n/2⌋-1 开始下坠调整）');
  function sink(i, size) {
    while (2 * i + 1 < size) {
      let c = 2 * i + 1;
      if (c + 1 < size && (++cmp, a[c + 1] > a[c])) c++;
      cmp++;
      if (a[i] >= a[c]) break;
      [a[i], a[c]] = [a[c], a[i]]; swp++;
      snap('下坠交换下标 ' + i + ' 与更大孩子 ' + c, { cmpIdx: [i, c] });
      i = c;
    }
  }
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) sink(i, n);
  snap('大根堆构造完成！堆顶 a[0]=' + a[0] + ' 为最大值');
  for (let end = n - 1; end > 0; end--) {
    [a[0], a[end]] = [a[end], a[0]]; swp++;
    snap('堆顶 ' + a[end] + ' 与末尾交换并确定位置 ' + end, { sorted: [end] });
    sink(0, end);
  }
  snap('堆排序完成！', { sorted: a.map((_, k) => k) });
  return out;
}

function genMerge(arr) {
  const a = arr.slice(), out = [];
  let cmp = 0, swp = 0;
  const snap = (msg, hi = {}) => out.push({ a: a.slice(), msg, cmp, swp, ...hi });
  snap('二路归并：分治拆分子序列再两两有序合并（稳定排序）');
  function ms(l, r) {
    if (l >= r) return;
    const m = (l + r) >> 1;
    ms(l, m); ms(m + 1, r);
    const tmp = [];
    let i = l, j = m + 1;
    while (i <= m && j <= r) {
      cmp++;
      if (a[i] <= a[j]) tmp.push(a[i++]); else tmp.push(a[j++]);
    }
    while (i <= m) tmp.push(a[i++]);
    while (j <= r) tmp.push(a[j++]);
    for (let k = 0; k < tmp.length; k++) { a[l + k] = tmp[k]; swp++; }
    snap('合并有序段 [' + l + '..' + m + '] 与 [' + (m + 1) + '..' + r + ']', { cmpIdx: Array.from({length: r - l + 1}, (_, k) => l + k) });
  }
  ms(0, a.length - 1);
  snap('二路归并完成！', { sorted: a.map((_, k) => k) });
  return out;
}

function genInsert(arr) {
  const a = arr.slice(), out = [];
  let cmp = 0, swp = 0;
  const snap = (msg, hi = {}) => out.push({ a: a.slice(), msg, cmp, swp, ...hi });
  snap('直接插入排序：将无序区首元素插入前面有序区');
  for (let i = 1; i < a.length; i++) {
    const key = a[i]; let j = i - 1;
    while (j >= 0 && (++cmp, a[j] > key)) {
      a[j + 1] = a[j]; swp++; j--;
    }
    a[j + 1] = key; swp++;
    snap('将 ' + key + ' 插入到有序段下标 ' + (j + 1), { pivot: j + 1 });
  }
  snap('直接插入排序完成！', { sorted: a.map((_, k) => k) });
  return out;
}

function rebuild() {
  stopAuto();
  const algo = document.getElementById('algo').value;
  document.getElementById('prop').textContent = propsMap[algo];
  frames = algo === 'quick' ? genQuick(baseArr) : algo === 'heap' ? genHeap(baseArr) : algo === 'merge' ? genMerge(baseArr) : genInsert(baseArr);
  idx = 0;
  render();
}

function render() {
  const f = frames[idx] || { a: baseArr, msg: '', cmp: 0, swp: 0 };
  const maxV = Math.max(...f.a, 10);
  const barsEl = document.getElementById('bars');
  barsEl.innerHTML = '';
  f.a.forEach((v, i) => {
    const wrap = document.createElement('div');
    wrap.className = 'bar-wrap';
    const b = document.createElement('div');
    b.className = 'bar' + (f.pivot === i ? ' pivot' : '') + (f.cmpIdx && f.cmpIdx.includes(i) ? ' compare' : '') + (f.sorted && f.sorted.includes(i) ? ' sorted' : '');
    b.style.height = Math.max(26, Math.round((v / maxV) * 165)) + 'px';
    b.textContent = v;
    const id = document.createElement('div');
    id.className = 'idx';
    id.textContent = i;
    wrap.appendChild(b);
    wrap.appendChild(id);
    barsEl.appendChild(wrap);
  });
  document.getElementById('stepNum').textContent = idx + ' / ' + Math.max(0, frames.length - 1);
  document.getElementById('cmpNum').textContent = (f.cmp || 0) + ' 次';
  document.getElementById('swapNum').textContent = (f.swp || 0) + ' 次';
  document.getElementById('log').textContent = f.msg;
}

function stopAuto() {
  if (timer) { clearInterval(timer); timer = null; }
  document.getElementById('auto').textContent = '自动播放';
}

document.getElementById('algo').addEventListener('change', rebuild);
document.getElementById('reset').addEventListener('click', () => {
  baseArr = Array.from({ length: 8 }, () => Math.floor(Math.random() * 85) + 12);
  rebuild();
});
document.getElementById('step').addEventListener('click', () => {
  stopAuto();
  if (idx < frames.length - 1) { idx++; render(); }
});
document.getElementById('auto').addEventListener('click', () => {
  if (timer) { stopAuto(); return; }
  document.getElementById('auto').textContent = '暂停';
  timer = setInterval(() => {
    if (idx < frames.length - 1) { idx++; render(); } else { stopAuto(); }
  }, 650);
});
rebuild();
</script>
</body>
</html>`,
}
