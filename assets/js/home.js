// 首頁：標示當季卡片 + 讀取最新紅葉快照顯示「今日紅葉現況」
(function(){
  var m = new Date().getMonth() + 1;
  var now = (m >= 3 && m <= 5) ? 'spring' : (m >= 6 && m <= 8) ? 'summer' : (m >= 9 && m <= 11) ? 'autumn' : 'winter';
  var card = document.querySelector('.season-card[data-season="' + now + '"]');
  if(card) card.classList.add('now');

  var ORDER = ['青葉','色づき始め','見頃','色あせ始め','落葉'];
  var ZH = {'青葉':'青葉','色づき始め':'開始轉紅','見頃':'最佳觀賞','色あせ始め':'開始凋零','落葉':'落葉'};
  var COLOR = {'青葉':'#7cb342','色づき始め':'#f4a300','見頃':'#d7301f','色あせ始め':'#a1665e','落葉':'#9e9e9e'};
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function $(id){ return document.getElementById(id); }

  async function load(){
    try{
      var man = await (await fetch('/data/koyo/latest.json', { cache: 'no-cache' })).json();
      var data = await (await fetch('/data/koyo/' + encodeURIComponent(man.latestFile))).json();
      var counts = {}, total = 0;
      (data.wnSpots || []).forEach(function(s){ if(COLOR[s.status]){ counts[s.status] = (counts[s.status]||0) + 1; total++; } });
      $('lv-peak').textContent = (counts['見頃'] || 0).toLocaleString();
      if(data.wnSpots && data.wnSpots.length) $('m-spots').textContent = data.wnSpots.length.toLocaleString();
      $('lv-bar').innerHTML = ORDER.map(function(st){
        return counts[st] ? '<i title="' + ZH[st] + ' ' + counts[st] + '" style="width:' + (counts[st]/total*100).toFixed(1) + '%;background:' + COLOR[st] + '"></i>' : '';
      }).join('');
      $('lv-legend').innerHTML = ORDER.map(function(st){
        return '<span><i style="background:' + COLOR[st] + '"></i>' + ZH[st] + '<em>' + (counts[st]||0) + '</em></span>';
      }).join('');
      var top = (data.spots || []).filter(function(p){ return p.statusCounts && p.statusCounts['見頃']; })
        .sort(function(a, b){ return b.statusCounts['見頃'] - a.statusCounts['見頃']; }).slice(0, 5);
      $('lv-top').innerHTML = top.length ? top.map(function(p){
        return '<li>' + esc(p.name) + ' <small style="color:var(--text-mute)">' + esc(p.region) + '</small><em>' + p.statusCounts['見頃'] + ' 處</em></li>';
      }).join('') : '<li>目前沒有縣市正值見頃</li>';
      $('lv-date').textContent = '資料日期 ' + data.date;
    }catch(e){
      $('lv-top').innerHTML = '<li>資料暫時無法載入</li>';
    }
  }
  load();
})();
