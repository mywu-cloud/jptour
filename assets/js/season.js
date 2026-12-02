(function(){
  // 深／淺背景：記住使用者選擇，第一次進站預設淺色
  var root = document.documentElement;
  function savedTheme(){ try{ return localStorage.getItem('jptour-theme'); }catch(e){ return null; } }
  function applyTheme(t){
    if(t === 'light') root.setAttribute('data-theme', 'light'); else root.removeAttribute('data-theme');
    var meta = document.querySelector('meta[name="theme-color"]');
    if(meta) meta.setAttribute('content', t === 'light' ? '#F7F3EB' : '#0C1620');
  }
  // 從旅途工具列跨站進來時沿用上一站的深淺色（?theme=dark|light）
  try{
    var q = new URLSearchParams(location.search), qp = q.get('theme');
    if(qp === 'dark' || qp === 'light'){
      localStorage.setItem('jptour-theme', qp);
      q.delete('theme');
      history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : '') + location.hash);
    }
  }catch(e){}
  applyTheme(savedTheme() === 'dark' ? 'dark' : 'light');

  // 季節強調色：頁面已指定 season-* 時尊重頁面（例：紅葉頁固定秋色）
  var b = document.body;
  if(!/\bseason-/.test(b.className)){
    var m = new Date().getMonth() + 1;
    var season = 'winter';
    if(m >= 3 && m <= 5) season = 'spring';
    else if(m >= 6 && m <= 8) season = 'summer';
    else if(m >= 9 && m <= 11) season = 'autumn';
    b.classList.add('season-' + season);
  }

  function initTheme(){
    var tb = document.querySelector('.theme-toggle');
    if(!tb) return;
    function sync(){
      var light = root.getAttribute('data-theme') === 'light';
      tb.setAttribute('aria-pressed', light ? 'true' : 'false');
      tb.title = light ? '切換為深色背景' : '切換為淺色背景';
      tb.setAttribute('aria-label', tb.title);
    }
    sync();
    tb.addEventListener('click', function(){
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      applyTheme(next);
      try{ localStorage.setItem('jptour-theme', next); }catch(e){}
      sync();
    });
  }

  function initNav(){
    initTheme();
    var header = document.querySelector('header');
    var btn = document.querySelector('.nav-toggle');
    var nav = document.querySelector('.site-nav');
    if(nav){
      var path = location.pathname.replace(/index\.html$/, '');
      nav.querySelectorAll('a').forEach(function(a){
        var href = a.getAttribute('href');
        if(href !== '/' && path.indexOf(href) === 0) a.setAttribute('aria-current', 'page');
      });
    }
    if(!btn || !header) return;
    function setOpen(open){
      document.documentElement.classList.toggle('nav-open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? '關閉選單' : '開啟選單');
    }
    btn.addEventListener('click', function(){ setOpen(btn.getAttribute('aria-expanded') !== 'true'); });
    nav && nav.addEventListener('click', function(e){ if(e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', function(e){ if(e.key === 'Escape') setOpen(false); });
    window.addEventListener('resize', function(){ if(window.innerWidth > 900) setOpen(false); });
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initNav);
  else initNav();
})();
