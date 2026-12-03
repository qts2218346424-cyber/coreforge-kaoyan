export const addressSplitCourseware = {
  id: 'cw-address-split',
  embedHtml: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{font-family:system-ui,-apple-system,sans-serif;background:#0f172a;color:#e2e8f0;padding:12px;line-height:1.5}
  .card{background:#1e293b;border:1px solid rgba(148,163,184,.2);border-radius:14px;padding:14px;max-width:900px;margin:0 auto}
  h2{font-size:16px;font-weight:700;color:#f8fafc;margin-bottom:10px}
  .tabs{display:flex;gap:8px;margin-bottom:14px;flex-wrap:wrap}
  .tab{background:#0f172a;color:#94a3b8;border:1px solid rgba(148,163,184,.25);border-radius:8px;padding:6px 14px;font-size:13px;cursor:pointer;font-weight:600}
  .tab.active{background:#2563eb;color:#fff;border-color:#3b82f6}
  .panel{display:none}
  .panel.active{display:block}
  .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;margin-bottom:12px}
  label{display:flex;flex-direction:column;gap:4px;font-size:11px;color:#94a3b8}
  input[type=number],select{background:#0f172a;color:#f8fafc;border:1px solid rgba(148,163,184,.35);border-radius:8px;padding:6px 9px;font-size:13px;width:100%}
  .checks{display:flex;flex-wrap:wrap;gap:14px;margin-bottom:12px;font-size:12px;color:#cbd5e1}
  .checks label{flex-direction:row;align-items:center;gap:6px;cursor:pointer;font-size:12px;color:#e2e8f0}
  .err{background:rgba(239,68,68,.15);border:1px solid rgba(239,68,68,.4);color:#fca5a5;border-radius:8px;padding:8px 10px;font-size:12px;margin-bottom:12px;display:none}
  .bar-wrap{display:flex;border-radius:10px;overflow:hidden;border:1px solid rgba(148,163,184,.3);margin-bottom:12px;min-height:46px}
  .seg{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:6px 4px;font-size:12px;font-weight:700;color:#fff;text-align:center}
  .seg.tag{background:#7c3aed}
  .seg.idx{background:#2563eb}
  .seg.off{background:#059669}
  .seg small{font-weight:400;font-size:10px;opacity:.9}
  .stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px}
  .stat{background:#0f172a;border:1px solid rgba(148,163,184,.18);border-radius:10px;padding:9px 11px}
  .stat .k{font-size:11px;color:#94a3b8}
  .stat .v{font-size:16px;font-weight:700;color:#38bdf8;margin-top:2px}
</style>
</head>
<body>
<div class="card">
  <h2>🧮 Cache 地址划分 &amp; 虚拟页表计算实验室</h2>
  <div class="tabs">
    <button class="tab active" data-tab="cachePanel">栏一：Cache 地址划分与总容量</button>
    <button class="tab" data-tab="vmPanel">栏二：虚拟地址与单级页表</button>
  </div>

  <div id="cachePanel" class="panel active">
    <div class="grid">
      <label>主存地址位数 (bit)
        <input id="cAddrBits" type="number" value="32" min="8" max="64" />
      </label>
      <label>Cache 数据区容量 (KB)
        <input id="cCapKB" type="number" value="32" min="1" />
      </label>
      <label>主存块 / 行大小 (B)
        <input id="cBlockB" type="number" value="64" min="1" />
      </label>
      <label>相联度 (1=直接, 0=全相联)
        <input id="cWays" type="number" value="4" min="0" />
      </label>
    </div>
    <div class="checks">
      <label><input id="chkValid" type="checkbox" checked /> 计入有效位 (1 bit)</label>
      <label><input id="chkDirty" type="checkbox" checked /> 计入脏位/回写位 (1 bit)</label>
      <label><input id="chkLru" type="checkbox" checked /> 计入 LRU 替换位 (log₂r bit)</label>
    </div>
    <div id="cErr" class="err"></div>
    <div id="cBar" class="bar-wrap"></div>
    <div class="stats">
      <div class="stat"><div class="k">Cache 总行数 / 组数</div><div id="cLines" class="v">-</div></div>
      <div class="stat"><div class="k">单行总位数 (Tag+控制+数据)</div><div id="cRowBits" class="v">-</div></div>
      <div class="stat"><div class="k">Cache 总存储容量 (bit)</div><div id="cTotalBits" class="v">-</div></div>
    </div>
  </div>

  <div id="vmPanel" class="panel">
    <div class="grid">
      <label>虚拟地址位数 (bit)
        <input id="vAddrBits" type="number" value="32" min="8" max="64" />
      </label>
      <label>页面大小 (KB)
        <input id="vPageKB" type="number" value="4" min="1" />
      </label>
      <label>页表项大小 (B)
        <input id="vPteB" type="number" value="4" min="1" />
      </label>
    </div>
    <div id="vErr" class="err"></div>
    <div id="vBar" class="bar-wrap"></div>
    <div class="stats">
      <div class="stat"><div class="k">虚页号 (VPN) 位数</div><div id="vVpnBits" class="v">-</div></div>
      <div class="stat"><div class="k">页内偏移 (Offset) 位数</div><div id="vOffBits" class="v">-</div></div>
      <div class="stat"><div class="k">单进程页表项总数</div><div id="vPteCount" class="v">-</div></div>
      <div class="stat"><div class="k">单级页表总大小</div><div id="vTableSize" class="v">-</div></div>
    </div>
  </div>
</div>
<script>
(function(){
  function isPow2(n) { return n > 0 && (n & (n - 1)) === 0; }
  function log2Int(n) { return Math.round(Math.log(n) / Math.LN2); }

  var tabs = document.querySelectorAll('.tab');
  for (var i = 0; i < tabs.length; i++) {
    tabs[i].addEventListener('click', function(){
      for (var j = 0; j < tabs.length; j++) tabs[j].classList.remove('active');
      var panels = document.querySelectorAll('.panel');
      for (var j = 0; j < panels.length; j++) panels[j].classList.remove('active');
      this.classList.add('active');
      document.getElementById(this.getAttribute('data-tab')).classList.add('active');
    });
  }

  function calcCache() {
    var addrBits = Math.round(Number(document.getElementById('cAddrBits').value));
    var capKB = Math.round(Number(document.getElementById('cCapKB').value));
    var blockB = Math.round(Number(document.getElementById('cBlockB').value));
    var waysIn = Math.round(Number(document.getElementById('cWays').value));
    var errEl = document.getElementById('cErr');

    if (!isPow2(capKB) || !isPow2(blockB)) {
      errEl.style.display = 'block';
      errEl.textContent = 'Cache 容量 (KB) 与块大小 (B) 必须为 2 的整数次幂！';
      return;
    }
    var capB = capKB * 1024;
    if (capB < blockB) {
      errEl.style.display = 'block';
      errEl.textContent = 'Cache 容量不能小于块大小！';
      return;
    }
    var lines = capB / blockB;
    var ways = waysIn === 0 ? lines : waysIn;
    if (!isPow2(ways) || ways > lines) {
      errEl.style.display = 'block';
      errEl.textContent = '相联度必须为 2 的幂且不超过总行数 (' + lines + ')，输入 0 表示全相联。';
      return;
    }
    var sets = lines / ways;
    var offBits = log2Int(blockB);
    var idxBits = log2Int(sets);
    var tagBits = addrBits - idxBits - offBits;
    if (tagBits <= 0) {
      errEl.style.display = 'block';
      errEl.textContent = '主存地址位数过小，Tag 位数必须大于 0！';
      return;
    }
    errEl.style.display = 'none';

    var validBits = document.getElementById('chkValid').checked ? 1 : 0;
    var dirtyBits = document.getElementById('chkDirty').checked ? 1 : 0;
    var lruBits = document.getElementById('chkLru').checked ? log2Int(ways) : 0;
    var dataBits = blockB * 8;
    var rowBits = tagBits + validBits + dirtyBits + lruBits + dataBits;
    var totalBits = rowBits * lines;

    var bar = '';
    bar += '<div class="seg tag" style="flex:' + tagBits + '">Tag ' + tagBits + '位<small>主存标记</small></div>';
    if (idxBits > 0) {
      bar += '<div class="seg idx" style="flex:' + idxBits + '">Index ' + idxBits + '位<small>' + (ways === 1 ? '行号' : '组号') + '</small></div>';
    }
    bar += '<div class="seg off" style="flex:' + offBits + '">Offset ' + offBits + '位<small>块内地址</small></div>';
    document.getElementById('cBar').innerHTML = bar;

    document.getElementById('cLines').textContent = lines + ' 行 / ' + sets + ' 组';
    document.getElementById('cRowBits').textContent = rowBits + ' bit';
    document.getElementById('cTotalBits').textContent = totalBits.toLocaleString() + ' bit (' + (totalBits / 8192).toFixed(2) + ' KB)';
  }

  function calcVM() {
    var addrBits = Math.round(Number(document.getElementById('vAddrBits').value));
    var pageKB = Math.round(Number(document.getElementById('vPageKB').value));
    var pteB = Math.round(Number(document.getElementById('vPteB').value));
    var errEl = document.getElementById('vErr');

    if (!isPow2(pageKB) || !isPow2(pteB)) {
      errEl.style.display = 'block';
      errEl.textContent = '页面大小 (KB) 与页表项大小 (B) 必须为 2 的整数次幂！';
      return;
    }
    var offBits = log2Int(pageKB * 1024);
    var vpnBits = addrBits - offBits;
    if (vpnBits <= 0) {
      errEl.style.display = 'block';
      errEl.textContent = '虚拟地址位数必须大于页内偏移位数 (' + offBits + ')！';
      return;
    }
    errEl.style.display = 'none';

    var pteCount = Math.pow(2, vpnBits);
    var tableB = pteCount * pteB;
    var tableStr = tableB >= 1048576 ? (tableB / 1048576) + ' MB' : (tableB / 1024) + ' KB';

    document.getElementById('vBar').innerHTML =
      '<div class="seg idx" style="flex:' + vpnBits + '">虚页号 VPN ' + vpnBits + '位</div>' +
      '<div class="seg off" style="flex:' + offBits + '">页内偏移 ' + offBits + '位</div>';

    document.getElementById('vVpnBits').textContent = vpnBits + ' bit';
    document.getElementById('vOffBits').textContent = offBits + ' bit';
    document.getElementById('vPteCount').textContent = pteCount.toLocaleString() + ' (2^' + vpnBits + ')';
    document.getElementById('vTableSize').textContent = tableStr;
  }

  ['cAddrBits','cCapKB','cBlockB','cWays','chkValid','chkDirty','chkLru'].forEach(function(id){
    document.getElementById(id).addEventListener('input', calcCache);
    document.getElementById(id).addEventListener('change', calcCache);
  });
  ['vAddrBits','vPageKB','vPteB'].forEach(function(id){
    document.getElementById(id).addEventListener('input', calcVM);
  });
  calcCache();
  calcVM();
})();
</script>
</body>
</html>`,
}
