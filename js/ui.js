(function(){
  var tip = document.getElementById('chip-tooltip');
  if(!tip) return;
  function positionTip(e){
    var x = e.clientX + 14, y = e.clientY + 14;
    var tw = tip.offsetWidth || 360, th = tip.offsetHeight || 80;
    if(x + tw > window.innerWidth - 10) x = e.clientX - tw - 14;
    if(y + th > window.innerHeight - 10) y = e.clientY - th - 14;
    tip.style.left = x + 'px';
    tip.style.top = y + 'px';
  }
  function attachChip(chip){
    if(chip._tipAttached) return;
    chip._tipAttached = true;
    chip.style.cursor = 'pointer';
    chip.addEventListener('mouseenter', function(e){
      var raw = chip.getAttribute('data-tip') || '';
      var esc = raw.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
      tip.innerHTML = esc.replace(/Kim,\s*N\./g,'<strong>$&</strong>');
      tip.style.display = 'block';
      positionTip(e);
    });
    chip.addEventListener('mousemove', positionTip);
    chip.addEventListener('mouseleave', function(){ tip.style.display = 'none'; });
  }
  // Attach to existing chips
  document.querySelectorAll('.chip[data-tip]').forEach(attachChip);
  // Re-attach after dynamic panel renders
  document.addEventListener('mouseover', function(e){
    var chip = e.target.closest && e.target.closest('.chip[data-tip]');
    if(chip) attachChip(chip);
  });
})();

(function(){
  document.addEventListener('click', function(e){
    var hint = e.target.closest && e.target.closest('.rq-card-hint');
    if(!hint) return;
    var card = hint.closest('.rq-card');
    if(card) card.classList.toggle('rq-open');
  });
})();

(function(){
  function initNews(){
    var list=document.getElementById('news-list')||document.querySelector('#pg-home .news-list');
    var btn=document.getElementById('news-toggle');
    if(!list||!btn) return;
    var items=list.querySelectorAll('.news-item');
    var LIMIT=5;
    if(items.length>LIMIT){
      for(var i=LIMIT;i<items.length;i++){items[i].classList.add('hidden');}
      btn.style.display='inline-flex';
      btn.addEventListener('click',function(){
        var expanded=btn.getAttribute('aria-expanded')==='true';
        for(var j=LIMIT;j<items.length;j++){items[j].classList.toggle('hidden',expanded);}
        btn.setAttribute('aria-expanded',String(!expanded));
        btn.textContent=expanded?'Show more':'Show less';
        // re-append the ::after pseudo via class state handled in CSS
        btn.classList.toggle('expanded',!expanded);
      });
    } else {
      btn.style.display='none';
    }
  }
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',initNews);}else{initNews();}
})();

(function(){
  // 우클릭(컨텍스트 메뉴) 차단
  document.addEventListener('contextmenu', function(e){ e.preventDefault(); });

  // 페이지 소스 보기 / 개발자 도구 단축키 차단 (Ctrl+U, F12, Ctrl+Shift+I/J/C)
  document.addEventListener('keydown', function(e){
    var k = e.key;
    if (k === 'F12') { e.preventDefault(); return; }
    if ((e.ctrlKey || e.metaKey) && (k === 'u' || k === 'U')) { e.preventDefault(); return; }
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && (k === 'i' || k === 'I' || k === 'j' || k === 'J' || k === 'c' || k === 'C')) { e.preventDefault(); return; }
  });
})();

(function(){
  document.querySelectorAll('.sr-badge').forEach(function(badge){
    var tip=badge.querySelector('.sr-tip'); if(!tip) return;
    document.body.appendChild(tip);
    function place(x,y){
      var w=tip.offsetWidth,h=tip.offsetHeight,vw=window.innerWidth,vh=window.innerHeight;
      var left=x-w/2, top=y+20;
      if(left+w>vw-12) left=vw-12-w;
      if(left<12) left=12;
      if(top+h>vh-12) top=Math.max(12,y-h-10);
      tip.style.left=left+'px'; tip.style.top=top+'px';
    }
    badge.addEventListener('mousemove',function(e){place(e.clientX,e.clientY);});
    badge.addEventListener('mouseenter',function(e){place(e.clientX,e.clientY);tip.classList.add('show');});
    badge.addEventListener('mouseleave',function(){tip.classList.remove('show');});
    badge.addEventListener('focus',function(){var r=badge.getBoundingClientRect();place(r.left+r.width/2,r.bottom-12);tip.classList.add('show');});
    badge.addEventListener('blur',function(){tip.classList.remove('show');});
    window.addEventListener('scroll',function(){if(document.activeElement!==badge) tip.classList.remove('show');},{passive:true});
  });
})();
