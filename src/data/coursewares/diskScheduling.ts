export const diskSchedulingCourseware = {
  id: 'cw-disk-scheduling',
  embedHtml: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{font-family:system-ui,-apple-system,sans-serif;background:#0f172a;color:#e2e8f0;padding:12px;line-height:1.5}
  .card{background:#1e293b;border:1px solid rgba(148,163,184,.2);border-radius:14px;padding:14px;max-width:920px;margin:0 auto}
  h2{font-size:16px;font-weight:700;color:#f8fafc;margin-bottom:12px}
  .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;margin-bottom:12px}
  label{display:flex;flex-direction:column;gap:4px;font-size:11px;color:#94a3b8}
  input,select{background:#0f172a;color:#f8fafc;border:1px solid rgba(148,163,184,.35);border-radius:8px;padding:6px 9px;font-size:13px;width:100%}
  .actions{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:12px}
  button{background:#2563eb;color:#fff;border:1px solid #3b82f6;border-radius:8px;padding:7px 14px;font-size:13px;font-weight:600;cursor:pointer}
  .stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-bottom:12px}
  .stat{background:#0f172a;border:1px solid rgba(148,163,184,.18);border-radius:10px;padding:8px 10px}
  .stat .k{font-size:11px;color:#94a3b8}
  .stat .v{font-size:18px;font-weight:700;color:#38bdf8;margin-top:2px}
  .svg-box{background:#0b1220;border:1px solid rgba(148,163,184,.18);border-radius:10px;overflow-x:auto;padding:10px;margin-bottom:10px}
  .seq{background:#0f172a;border-left:3px solid #10b981;border-radius:6px;padding:8px 10px;font-size:12px;color:#cbd5e1;margin-bottom:10px;word-break:break-all}
  .note{font-size:11px;color:#94a3b8;background:rgba(245,158,11,.08);border:1px solid rgba(245,158,11,.25);border-radius:8px;padding:8px 10px}
</style>
</head>
<body>
<div class="card">
  <h2>💿 磁盘调度算法动态仿真器 (FCFS / SSTF / SCAN / LOOK / C-SCAN / C-LOOK)</h2>
  <div class="grid">
    <label>调度算法
      <select id="algo">
        <option value="FCFS">FCFS (先来先服务)</option>
        <option value="SSTF">SSTF (最短寻道优先)</option>
        <option value="LOOK" selected>LOOK (到最远请求折返)</option>
        <option value="SCAN">SCAN (电梯算法走到端点)</option>
        <option value="C-SCAN">C-SCAN (单向循环到端点)</option>
        <option value="C-LOOK">C-LOOK (单向循环到最远请求)</option>
      </select>
    </label>
    <label>初始磁头位置
      <input id="head" type="number" value="100" min="0" />
    </label>
    <label>初始移动方向
      <select id="dir">
        <option value="up" selected>向柱面号增大方向</option>
        <option value="down">向柱面号减小方向</option>
      </select>
    </label>
    <label>最大柱面号 (最小为 0)
      <input id="maxCyl" type="number" value="199" min="10" />
    </label>
  </div>
  <div class="actions">
    <label style="flex:1;min-width:220px">请求磁道序列 (逗号分隔)
      <input id="queue" type="text" value="55,58,39,18,90,160,150,38,184" />
    </label>
    <button id="runBtn" style="margin-top:16px">计算并绘图</button>
  </div>
  <div class="stats">
    <div class="stat"><div class="k">总寻道距离 (磁道数)</div><div id="totalDist" class="v">250</div></div>
    <div class="stat"><div class="k">平均寻道长度</div><div id="avgDist" class="v">27.78</div></div>
    <div class="stat"><div class="k">请求总数</div><div id="reqCount" class="v">9</div></div>
  </div>
  <div id="seqBox" class="seq"></div>
  <div class="svg-box"><svg id="chart" width="840" height="320"></svg></div>
  <div class="note">
    ⚠️ <b>考研口径提示</b>：<br>
    1. <b>SCAN vs LOOK</b>：严格定义中 <b>SCAN</b> 必须走到磁盘物理端点（如 0 或 199）才掉头；<b>LOOK</b> 走到当前方向上的最后一个请求即掉头。部分国内教材把 LOOK 直接称作 SCAN，审题请留意是否到达端点。<br>
    2. <b>C-SCAN / C-LOOK 回程距离</b>：本仿真总距离<b>包含</b>磁头从一端返回另一端的跨度；若题目约定“快速复位不计入寻道距离”，减去该回程跨度即可。
  </div>
</div>
<script>
(function(){
  function parseQueue(maxCyl) {
    var raw = document.getElementById('queue').value;
    var parts = raw.split(/[,，\\s]+/).filter(function(s){ return s.length > 0; });
    var arr = [];
    for (var i = 0; i < parts.length; i++) {
      var v = Math.round(Number(parts[i]));
      if (!isNaN(v) && v >= 0 && v <= maxCyl) arr.push(v);
    }
    return arr;
  }

  function simulate() {
    var algo = document.getElementById('algo').value;
    var maxCyl = Math.max(10, Math.round(Number(document.getElementById('maxCyl').value) || 199));
    var head = Math.min(maxCyl, Math.max(0, Math.round(Number(document.getElementById('head').value) || 100)));
    var dir = document.getElementById('dir').value;
    var q = parseQueue(maxCyl);
    if (q.length === 0) return;

    var seq = [head];
    var cur = head;

    if (algo === 'FCFS') {
      for (var i = 0; i < q.length; i++) seq.push(q[i]);
    } else if (algo === 'SSTF') {
      var rem = q.slice();
      while (rem.length > 0) {
        var bestIdx = 0;
        var bestD = Math.abs(rem[0] - cur);
        for (var i = 1; i < rem.length; i++) {
          var d = Math.abs(rem[i] - cur);
          if (d < bestD) { bestD = d; bestIdx = i; }
        }
        cur = rem.splice(bestIdx, 1)[0];
        seq.push(cur);
      }
    } else {
      var up = q.filter(function(x){ return x >= head; }).sort(function(a,b){ return a - b; });
      var down = q.filter(function(x){ return x < head; }).sort(function(a,b){ return b - a; });
      if (algo === 'LOOK') {
        seq = seq.concat(dir === 'up' ? up.concat(down) : down.concat(up));
      } else if (algo === 'SCAN') {
        if (dir === 'up') {
          seq = seq.concat(up);
          if (down.length > 0) {
            if (seq[seq.length - 1] !== maxCyl) seq.push(maxCyl);
            seq = seq.concat(down);
          }
        } else {
          seq = seq.concat(down);
          if (up.length > 0) {
            if (seq[seq.length - 1] !== 0) seq.push(0);
            seq = seq.concat(up);
          }
        }
      } else if (algo === 'C-LOOK') {
        if (dir === 'up') {
          seq = seq.concat(up).concat(down.slice().reverse());
        } else {
          seq = seq.concat(down).concat(up.slice().reverse());
        }
      } else if (algo === 'C-SCAN') {
        if (dir === 'up') {
          seq = seq.concat(up);
          if (down.length > 0) {
            if (seq[seq.length - 1] !== maxCyl) seq.push(maxCyl);
            seq.push(0);
            seq = seq.concat(down.slice().reverse());
          }
        } else {
          seq = seq.concat(down);
          if (up.length > 0) {
            if (seq[seq.length - 1] !== 0) seq.push(0);
            seq.push(maxCyl);
            seq = seq.concat(up.slice().reverse());
          }
        }
      }
    }

    var total = 0;
    for (var i = 1; i < seq.length; i++) total += Math.abs(seq[i] - seq[i - 1]);
    document.getElementById('totalDist').textContent = String(total);
    document.getElementById('avgDist').textContent = (total / q.length).toFixed(2);
    document.getElementById('reqCount').textContent = String(q.length);
    document.getElementById('seqBox').innerHTML = '<b>磁头访问序列</b>：' + seq.join(' &rarr; ');

    drawChart(seq, maxCyl);
  }

  function drawChart(seq, maxCyl) {
    var svg = document.getElementById('chart');
    var w = 820;
    var h = Math.max(260, seq.length * 26 + 50);
    svg.setAttribute('width', String(w));
    svg.setAttribute('height', String(h));

    var padL = 45, padR = 30, padT = 32, padB = 20;
    var plotW = w - padL - padR;
    var dy = seq.length > 1 ? (h - padT - padB) / (seq.length - 1) : 20;

    function mapX(v) { return padL + (v / maxCyl) * plotW; }

    var out = '';
    var ticks = [0, Math.round(maxCyl * 0.25), Math.round(maxCyl * 0.5), Math.round(maxCyl * 0.75), maxCyl];
    for (var i = 0; i < ticks.length; i++) {
      var tx = mapX(ticks[i]);
      out += '<line x1="' + tx + '" y1="' + (padT - 8) + '" x2="' + tx + '" y2="' + (h - padB) + '" stroke="#1e293b" stroke-width="1" />';
      out += '<text x="' + tx + '" y="16" text-anchor="middle" fill="#94a3b8" font-size="11">' + ticks[i] + '</text>';
    }

    var pts = [];
    for (var i = 0; i < seq.length; i++) {
      var x = mapX(seq[i]);
      var y = padT + i * dy;
      pts.push(x + ',' + y);
    }
    out += '<polyline fill="none" stroke="#38bdf8" stroke-width="2.5" points="' + pts.join(' ') + '" />';

    for (var i = 0; i < seq.length; i++) {
      var x = mapX(seq[i]);
      var y = padT + i * dy;
      var color = i === 0 ? '#f59e0b' : '#10b981';
      out += '<circle cx="' + x + '" cy="' + y + '" r="4.5" fill="' + color + '" />';
      out += '<text x="' + (x + 8) + '" y="' + (y + 4) + '" fill="#f8fafc" font-size="11" font-weight="600">' + seq[i] + '</text>';
    }
    svg.innerHTML = out;
  }

  document.getElementById('runBtn').addEventListener('click', simulate);
  document.getElementById('algo').addEventListener('change', simulate);
  document.getElementById('dir').addEventListener('change', simulate);
  simulate();
})();
</script>
</body>
</html>`,
}
