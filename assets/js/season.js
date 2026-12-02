(function(){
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

  function initNav(){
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
