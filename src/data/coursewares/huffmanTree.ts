export const huffmanTreeCourseware = {
  id: 'cw-huffman-tree',
  embedHtml: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{font-family:system-ui,-apple-system,sans-serif;background:#0f172a;color:#e2e8f0;padding:12px;line-height:1.5}
  .card{background:#1e293b;border:1px solid rgba(148,163,184,.2);border-radius:14px;padding:14px;max-width:900px;margin:0 auto}
  .top{display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;align-items:center;margin-bottom:12px}
  h2{font-size:16px;font-weight:700;color:#f8fafc}
  .controls{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
  input{background:#0f172a;color:#f8fafc;border:1px solid rgba(148,163,184,.35);border-radius:8px;padding:6px 10px;font-size:13px;width:190px}
  button{background:#0f172a;color:#e2e8f0;border:1px solid rgba(148,163,184,.3);border-radius:8px;padding:6px 12px;font-size:13px;cursor:pointer}
  button.primary{background:#2563eb;border-color:#3b82f6;color:#fff;font-weight:600}
  button:disabled{opacity:.45;cursor:not-allowed}
  .stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;margin-bottom:12px}
  .stat{background:#0f172a;border:1px solid rgba(148,163,184,.18);border-radius:10px;padding:8px 10px}
  .stat .k{font-size:11px;color:#94a3b8}
  .stat .v{font-size:18px;font-weight:700;color:#38bdf8;margin-top:2px}
  .svg-box{background:#0b1220;border:1px solid rgba(148,163,184,.18);border-radius:10px;overflow-x:auto;padding:10px;margin-bottom:12px}
  .log{background:#0f172a;border-left:3px solid #38bdf8;border-radius:6px;padding:8px 10px;font-size:12px;color:#cbd5e1;margin-bottom:12px}
  table{width:100%;border-collapse:collapse;font-size:12px;background:#0f172a;border-radius:8px;overflow:hidden}
  th,td{padding:7px 10px;border-bottom:1px solid rgba(148,163,184,.12);text-align:left}
  th{color:#94a3b8;font-weight:600;background:#0b1220}
  .code{font-family:ui-monospace,Consolas,monospace;color:#34d399;font-weight:700}
  .note{margin-top:10px;font-size:11px;color:#94a3b8;background:rgba(245,158,11,.08);border:1px solid rgba(245,158,11,.25);border-radius:8px;padding:8px 10px}
</style>
</head>
<body>
<div class="card">
  <div class="top">
    <h2>🌲 哈夫曼树构造与 WPL 前缀编码实验室</h2>
    <div class="controls">
      <input id="weightsInput" type="text" value="7,5,2,4" placeholder="输入权值，逗号分隔" />
      <button id="initBtn">重置序列</button>
      <button id="stepBtn" class="primary">单步合并</button>
      <button id="autoBtn">一键完成</button>
    </div>
  </div>
  <div class="stats">
    <div class="stat"><div class="k">叶子结点数 (n₀)</div><div id="leafCount" class="v">4</div></div>
    <div class="stat"><div class="k">总结点数 (2n₀ - 1)</div><div id="nodeCount" class="v">7</div></div>
    <div class="stat"><div class="k">当前森林树数</div><div id="forestCount" class="v">4</div></div>
    <div class="stat"><div class="k">带权路径长度 WPL</div><div id="wplVal" class="v">-</div></div>
  </div>
  <div id="stepLog" class="log">点击“单步合并”观察每次选取两个最小权值结点进行合并的过程。</div>
  <div class="svg-box"><svg id="treeSvg" width="820" height="300"></svg></div>
  <table>
    <thead><tr><th>叶子权值</th><th>前缀编码 (左0右1)</th><th>路径长度 (边数)</th><th>加权路径贡献</th></tr></thead>
    <tbody id="codeBody"></tbody>
  </table>
  <div class="note">
    💡 <b>口径说明</b>：当存在相同权值结点，或合并时左右子树次序约定不同，构造出的哈夫曼树形态和具体 0/1 编码可能不唯一；但所有合法哈夫曼树的 <b>WPL（最小值）</b> 与总结点数 <b>2n₀ - 1</b> 均唯一确定。
  </div>
</div>
<script>
(function(){
  var nodes = [];
  var forest = [];
  var stepIdx = 0;
  var nextId = 1;
  var lastMergedIds = {};

  function parseWeights() {
    var raw = document.getElementById('weightsInput').value;
    var parts = raw.split(/[,，\\s]+/).filter(function(s){ return s.length > 0; });
    var arr = [];
    for (var i = 0; i < parts.length; i++) {
      var v = Number(parts[i]);
      if (!isNaN(v) && v > 0) arr.push(v);
    }
    if (arr.length < 2) arr = [7, 5, 2, 4];
    if (arr.length > 12) arr = arr.slice(0, 12);
    return arr;
  }

  function init() {
    var arr = parseWeights();
    nodes = [];
    forest = [];
    stepIdx = 0;
    nextId = 1;
    lastMergedIds = {};
    for (var i = 0; i < arr.length; i++) {
      var n = { id: nextId++, w: arr[i], left: null, right: null, isLeaf: true, origIdx: i };
      nodes.push(n);
      forest.push(n);
    }
    document.getElementById('stepLog').innerHTML = '已初始化 ' + arr.length + ' 个叶结点：[' + arr.join(', ') + ']。点击“单步合并”开始构造。';
    render();
  }

  function mergeOneStep() {
    if (forest.length <= 1) return false;
    forest.sort(function(a, b){ return a.w !== b.w ? a.w - b.w : a.id - b.id; });
    var left = forest.shift();
    var right = forest.shift();
    var parent = { id: nextId++, w: left.w + right.w, left: left, right: right, isLeaf: false };
    nodes.push(parent);
    forest.push(parent);
    stepIdx++;
    lastMergedIds = {};
    lastMergedIds[left.id] = true;
    lastMergedIds[right.id] = true;
    lastMergedIds[parent.id] = true;
    document.getElementById('stepLog').innerHTML = '第 ' + stepIdx + ' 步：选取最小的两个根结点 <b>' + left.w + '</b> 与 <b>' + right.w + '</b> 合并，生成新父结点 <b>' + parent.w + '</b>。';
    render();
    return forest.length > 1;
  }

  function getDepth(node) {
    if (!node) return 0;
    return 1 + Math.max(getDepth(node.left), getDepth(node.right));
  }

  function countLeaves(node) {
    if (!node) return 0;
    if (!node.left && !node.right) return 1;
    return countLeaves(node.left) + countLeaves(node.right);
  }

  function layoutTree(node, xMin, xMax, y, dy, posMap) {
    if (!node) return;
    var x = (xMin + xMax) / 2;
    posMap[node.id] = { x: x, y: y, node: node };
    if (node.left && node.right) {
      var lCount = countLeaves(node.left);
      var rCount = countLeaves(node.right);
      var splitX = xMin + (xMax - xMin) * (lCount / (lCount + rCount));
      layoutTree(node.left, xMin, splitX, y + dy, dy, posMap);
      layoutTree(node.right, splitX, xMax, y + dy, dy, posMap);
    }
  }

  function render() {
    var leavesCount = nodes.filter(function(n){ return n.isLeaf; }).length;
    document.getElementById('leafCount').textContent = String(leavesCount);
    document.getElementById('nodeCount').textContent = String(2 * leavesCount - 1);
    document.getElementById('forestCount').textContent = String(forest.length);
    document.getElementById('stepBtn').disabled = forest.length <= 1;
    document.getElementById('autoBtn').disabled = forest.length <= 1;

    var svg = document.getElementById('treeSvg');
    var sortedForest = forest.slice().sort(function(a, b){ return a.w !== b.w ? a.w - b.w : a.id - b.id; });
    var totalLeaves = 0;
    var maxD = 1;
    for (var i = 0; i < sortedForest.length; i++) {
      totalLeaves += countLeaves(sortedForest[i]);
      maxD = Math.max(maxD, getDepth(sortedForest[i]));
    }
    var width = Math.max(760, totalLeaves * 68);
    var height = Math.max(240, maxD * 64 + 40);
    svg.setAttribute('width', String(width));
    svg.setAttribute('height', String(height));

    var posMap = {};
    var curX = 20;
    var usableW = width - 40;
    var dy = maxD > 1 ? Math.min(68, (height - 60) / (maxD - 1)) : 60;
    for (var i = 0; i < sortedForest.length; i++) {
      var treeW = usableW * (countLeaves(sortedForest[i]) / totalLeaves);
      layoutTree(sortedForest[i], curX, curX + treeW, 32, dy, posMap);
      curX += treeW;
    }

    var out = '';
    for (var id in posMap) {
      var p = posMap[id];
      var n = p.node;
      if (n.left && posMap[n.left.id]) {
        var pl = posMap[n.left.id];
        out += '<line x1="' + p.x + '" y1="' + p.y + '" x2="' + pl.x + '" y2="' + pl.y + '" stroke="#475569" stroke-width="2" />';
        out += '<text x="' + ((p.x + pl.x)/2 - 8) + '" y="' + ((p.y + pl.y)/2 - 2) + '" fill="#38bdf8" font-size="11" font-weight="700">0</text>';
      }
      if (n.right && posMap[n.right.id]) {
        var pr = posMap[n.right.id];
        out += '<line x1="' + p.x + '" y1="' + p.y + '" x2="' + pr.x + '" y2="' + pr.y + '" stroke="#475569" stroke-width="2" />';
        out += '<text x="' + ((p.x + pr.x)/2 + 6) + '" y="' + ((p.y + pr.y)/2 - 2) + '" fill="#f59e0b" font-size="11" font-weight="700">1</text>';
      }
    }
    for (var id in posMap) {
      var p = posMap[id];
      var n = p.node;
      var fill = n.isLeaf ? '#065f46' : '#1e3a8a';
      var stroke = lastMergedIds[n.id] ? '#f59e0b' : (n.isLeaf ? '#10b981' : '#3b82f6');
      out += '<circle cx="' + p.x + '" cy="' + p.y + '" r="17" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.2" />';
      out += '<text x="' + p.x + '" y="' + (p.y + 4) + '" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">' + n.w + '</text>';
    }
    svg.innerHTML = out;

    var tbody = document.getElementById('codeBody');
    if (forest.length === 1) {
      var rows = [];
      var totalWpl = 0;
      function dfs(node, prefix) {
        if (!node) return;
        if (node.isLeaf) {
          var len = prefix.length;
          var contrib = node.w * len;
          totalWpl += contrib;
          rows.push('<tr><td><b>' + node.w + '</b></td><td class="code">' + (prefix || '0') + '</td><td>' + len + '</td><td>' + node.w + ' × ' + len + ' = ' + contrib + '</td></tr>');
          return;
        }
        dfs(node.left, prefix + '0');
        dfs(node.right, prefix + '1');
      }
      dfs(forest[0], '');
      document.getElementById('wplVal').textContent = String(totalWpl);
      tbody.innerHTML = rows.join('');
    } else {
      document.getElementById('wplVal').textContent = '构造中...';
      tbody.innerHTML = '<tr><td colspan="4" style="color:#94a3b8;text-align:center">完成所有合并后将显示各叶子的完整前缀编码与 WPL。</td></tr>';
    }
  }

  document.getElementById('initBtn').addEventListener('click', init);
  document.getElementById('stepBtn').addEventListener('click', mergeOneStep);
  document.getElementById('autoBtn').addEventListener('click', function(){
    while (mergeOneStep()) {}
  });
  init();
})();
</script>
</body>
</html>`,
}
