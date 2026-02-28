// 书籍：目录页与阅读页逻辑
(function(){
  const cfg = window.SITE_CONFIG;
  if (!cfg) return;

  function qs(sel){ return document.querySelector(sel); }
  function getChapterIdFromUrl(){
    const p = new URLSearchParams(location.search);
    return p.get('c') || cfg.chapters?.[0]?.id;
  }

  function renderChapterList(){
    const list = qs('#chapterList');
    if (!list) return;
    list.innerHTML = cfg.chapters.map(ch=>{
      return `\n        <a class="btn" href="read.html?c=${encodeURIComponent(ch.id)}">\n          <span>${ch.title}</span>\n        </a>\n      `;
    }).join('');
  }

  async function loadChapter(){
    const container = qs('#readerContent');
    const titleEl = qs('#chapterTitle');
    const tocEl = qs('#toc');
    const prevEl = qs('#prevChapter');
    const nextEl = qs('#nextChapter');
    if (!container) return;

    const id = getChapterIdFromUrl();
    const idx = cfg.chapters.findIndex(x=>x.id===id);
    const ch = cfg.chapters[idx] || cfg.chapters[0];
    if (titleEl) titleEl.textContent = ch.title;

    if (prevEl){
      if (idx>0){
        prevEl.href = `read.html?c=${encodeURIComponent(cfg.chapters[idx-1].id)}`;
        prevEl.style.visibility = 'visible';
      } else prevEl.style.visibility = 'hidden';
    }
    if (nextEl){
      if (idx>=0 && idx<cfg.chapters.length-1){
        nextEl.href = `read.html?c=${encodeURIComponent(cfg.chapters[idx+1].id)}`;
        nextEl.style.visibility = 'visible';
      } else nextEl.style.visibility = 'hidden';
    }

    try{
      const res = await fetch(ch.file, {cache:'no-store'});
      if (!res.ok) throw new Error('无法加载章节：' + res.status);
      const md = await res.text();
      container.innerHTML = window.__APP.markdownToHtml(md);
      window.__APP.buildTOC(container, tocEl);
    } catch (e){
      container.innerHTML = `<p class="muted">加载失败：${e.message}</p>`;
    }

    document.querySelectorAll('.toc a').forEach(a=>{
      a.addEventListener('click', (ev)=>{
        ev.preventDefault();
        const id = a.getAttribute('href').slice(1);
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({behavior:'smooth', block:'start'});
      });
    });
  }

  function setupSettingsUI(){
    const themeSel = qs('#themeSelect');
    const fontRange = qs('#fontSize');
    const lhRange = qs('#lineHeight');
    const widthSel = qs('#widthSelect');

    if (themeSel){
      themeSel.value = window.__APP.getTheme();
      themeSel.addEventListener('change', ()=>window.__APP.setTheme(themeSel.value));
    }
    if (fontRange){
      fontRange.value = Number(localStorage.getItem('reader.fontSize') || 18);
      fontRange.addEventListener('input', ()=>window.__APP.setReaderPrefs({fontSize: Number(fontRange.value)}));
    }
    if (lhRange){
      lhRange.value = Number(localStorage.getItem('reader.lineHeight') || 1.9);
      lhRange.addEventListener('input', ()=>window.__APP.setReaderPrefs({lineHeight: Number(lhRange.value)}));
    }
    if (widthSel){
      widthSel.value = localStorage.getItem('reader.width') || '760px';
      widthSel.addEventListener('change', ()=>window.__APP.setReaderPrefs({width: widthSel.value}));
    }
  }

  function mountSiteMeta(){
    document.querySelectorAll('[data-site-title]').forEach(el=>el.textContent = cfg.siteTitle);
    document.querySelectorAll('[data-author-name]').forEach(el=>el.textContent = cfg.authorDisplayName);
  }

  document.addEventListener('DOMContentLoaded', ()=>{
    mountSiteMeta();
    renderChapterList();
    loadChapter();
    setupSettingsUI();
    window.__APP.setupProgress();
  });
})();
