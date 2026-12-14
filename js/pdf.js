window.__PDFS={'#pdf-jmrels':['pdf/Kim_2025_Replication_Debate.pdf','Kim_2025_Replication_Debate.pdf']};

(function(){
  var _pdfBlobCache={};
  function toBlobUrl(href, key){
    if(!/^data:application\/pdf/i.test(href)) return href;
    if(_pdfBlobCache[key]) return _pdfBlobCache[key];
    try{
      var bin=atob(href.slice(href.indexOf(',')+1));
      var bytes=new Uint8Array(bin.length);
      for(var i=0;i<bin.length;i++) bytes[i]=bin.charCodeAt(i);
      var url=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}));
      _pdfBlobCache[key]=url;
      return url;
    }catch(e){ return href; }
  }
  function openPdf(href, filename){
    filename=filename||'document.pdf';
    var url=toBlobUrl(href, filename);
    // Devices that cannot show a PDF inside the page (most phones): download/open it directly
    if(navigator.pdfViewerEnabled===false){
      var tmp=document.createElement('a');
      tmp.setAttribute('data-direct','1'); tmp.href=url; tmp.download=filename; tmp.target='_blank'; tmp.rel='noopener';
      document.body.appendChild(tmp); tmp.click(); tmp.remove();
      return;
    }
    var emb=document.getElementById('pdfview-embed');
    if(emb) emb.src=url;
    var dl=document.getElementById('pdfview-download');
    if(dl){ dl.href=url; dl.setAttribute('download', filename); }
    var t=document.getElementById('pdfview-title');
    if(t) t.textContent=filename||'';
    var cur='publications';
    try{
      for(var i=0;i<PAGES.length;i++){
        var el=document.getElementById('pg-'+PAGES[i]);
        if(el&&el.classList.contains('on')&&PAGES[i]!=='pdfview'){cur=PAGES[i];break;}
      }
    }catch(e){}
    window._pdfBackTo=cur;
    if(typeof goPage==='function') goPage('pdfview');
  }
  window.openPdf=openPdf;
  
  document.addEventListener('click', function(e){
    var a=e.target.closest ? e.target.closest('a[href^="data:application/pdf"], a[href^="pdf/"], a[href^="#pdf-"]') : null;
    if(!a) return;
    // links created by openPdf itself (direct download / viewer download button) must not be intercepted again
    if(a.id==='pdfview-download' || a.hasAttribute('data-direct')) return;
    e.preventDefault();
    var h=a.getAttribute('href'), st=window.__PDFS&&window.__PDFS[h];
    if(st) openPdf(st[0], st[1]); else openPdf(h, a.getAttribute('download')||'document.pdf');
  });
  
})();
