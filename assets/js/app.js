// 通用：主题/阅读设置、导航高亮、工具函数
(function(){
  const cfg = window.SITE_CONFIG || {};

  // --- Theme ---
  const THEMES = ['light','dark','parchment','green'];
  const themeKey = 'site.theme';
  const fontSizeKey = 'reader.fontSize';
  const lineHeightKey = 'reader.lineHeight';
  const widthKey = 'reader.width';

  function setTheme(theme){
    const t = THEMES.includes(theme) ? theme : 'light';
    document.documentElement.dataset.theme = t;
    localStorage.setItem(themeKey, t);
    syncGiscusTheme();
  }

  function getTheme(){
    return localStorage.getItem(themeKey) || 'light';
  }

  function applyReaderPrefs(){
    const fs = Number(localStorage.getItem(fontSizeKey) || 18);
    const lh = Number(localStorage.getItem(lineHeightKey) || 1.9);
    const cw = localStorage.getItem(widthKey) || '760px';
    document.documentElement.style.setProperty('--font-size', `${fs}px`);
    document.documentElement.style.setProperty('--line-height', String(lh));
    document.documentElement.style.setProperty('--content-width', cw);
  }

  function setReaderPrefs({fontSize, lineHeight, width}){
    if (fontSize != null) localStorage.setItem(fontSizeKey, String(fontSize));
    if (lineHeight != null) localStorage.setItem(lineHeightKey, String(lineHeight));
    if (width != null) localStorage.setItem(widthKey, width);
    applyReaderPrefs();
  }

  // --- Nav highlight ---
  function highlightNav(){
    const path = location.pathname.replace(/\/$/, '');
    document.querySelectorAll('.nav-links a').forEach(a=>{
      const href = a.getAttribute('href');
      if (!href) return;
      const norm = href.replace(/\/$/, '');
      if (norm && (path.endsWith(norm) || (norm==='index.html' && (path===''||path.endsWith('/index.html'))))) {
        a.classList.add('active');
      }
    });
  }

  // --- Simple Markdown renderer ---
  function escapeHtml(s){
    return s.replace(/[&<>\"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',"'":'&#39;'}[c]));
  }

  function inline(md){
    md = md.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img alt="$1" src="$2" />');
    md = md.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
    md = md.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    md = md.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    md = md.replace(/`([^`]+)`/g, '<code>$1</code>');
    return md;
  }

  function markdownToHtml(src){
    const lines = src.replace(/\r\n/g,'\n').split('\n');
    let html = '';
    let inCode = false;
    let listOpen = false;

    function closeList(){
      if (listOpen){ html += '</ul>'; listOpen = false; }
    }

    for (let i=0;i<lines.length;i++){
      const line = lines[i];

      const fence = line.match(/^```\s*(.*)$/);
      if (fence){
        if (!inCode){
          closeList();
          inCode = true;
          const codeLang = fence[1] || '';
          html += `<pre><code data-lang="${escapeHtml(codeLang)}">`;
        } else {
          inCode = false;
          html += '</code></pre>';
        }
        continue;
      }

      if (inCode){
        html += escapeHtml(line) + '\n';
        continue;
      }

      let m = line.match(/^(#{1,6})\s+(.*)$/);
      if (m){
        closeList();
        const level = m[1].length;
        const raw = m[2].trim();
        const text = inline(escapeHtml(raw));
        const id = raw
          .toLowerCase()
          .replace(/\s+/g,'-')
          .replace(/[^\w\u4e00-\u9fa5\-]/g,'')
          .slice(0,60);
        html += `<h${level} id="${id}">${text}</h${level}>`;
        continue;
      }

      m = line.match(/^>\s?(.*)$/);
      if (m){
        closeList();
        html += `<blockquote>${inline(escapeHtml(m[1]))}</blockquote>`;
        continue;
      }

      m = line.match(/^\s*[-*+]\s+(.*)$/);
      if (m){
        if (!listOpen){ html += '<ul>'; listOpen = true; }
        html += `<li>${inline(escapeHtml(m[1]))}</li>`;
        continue;
      } else {
        closeList();
      }

      if (/^\s*---\s*$/.test(line)){
        html += '<hr />';
        continue;
      }

      if (line.trim()===''){
        continue;
      }

      html += `<p>${inline(escapeHtml(line.trim()))}</p>`;
    }

    closeList();
    if (inCode) html += '</code></pre>';
    return html;
  }

  function buildTOC(container, tocEl){
    if (!container || !tocEl) return;
    const headings = container.querySelectorAll('h1,h2,h3');
    if (!headings.length){
      tocEl.innerHTML = '<div class="muted">（本章无小标题）</div>';
      return;
    }
    const items = [];
    headings.forEach(h=>{
      const level = Number(h.tagName.substring(1));
      items.push({level, text: h.textContent.trim(), id: h.id || ''});
    });
    tocEl.innerHTML = items.map(it=>{
      const pad = (it.level-1)*10;
      return `<a href="#${it.id}" style="padding-left:${pad}px">${escapeHtml(it.text)}</a>`;
    }).join('');
  }

  function setupProgress(){
    const bar = document.querySelector('.progress > div');
    const topBtn = document.querySelector('.top-btn');
    if (!bar) return;
    function onScroll(){
      const h = document.documentElement;
      const scrolled = h.scrollTop || document.body.scrollTop;
      const height = (h.scrollHeight - h.clientHeight) || 1;
      const pct = Math.min(100, Math.max(0, scrolled / height * 100));
      bar.style.width = pct.toFixed(2) + '%';
      if (topBtn) topBtn.style.display = scrolled > 600 ? 'inline-flex' : 'none';
    }
    addEventListener('scroll', onScroll, {passive:true});
    onScroll();
    if (topBtn){
      topBtn.addEventListener('click', ()=>window.scrollTo({top:0, behavior:'smooth'}));
    }
  }

  function currentGiscusTheme(){
    const t = getTheme();
    if (t === 'dark') return cfg?.giscus?.themeDark || 'dark';
    return cfg?.giscus?.themeLight || 'light';
  }

  function syncGiscusTheme(){
    const iframe = document.querySelector('iframe.giscus-frame');
    if (!iframe) return;
    iframe.contentWindow?.postMessage({
      giscus: {
        setConfig: { theme: currentGiscusTheme() }
      }
    }, 'https://giscus.app');
  }

  window.__APP = {
    setTheme,
    getTheme,
    applyReaderPrefs,
    setReaderPrefs,
    markdownToHtml,
    buildTOC,
    setupProgress,
    syncGiscusTheme,
  };

  setTheme(getTheme());
  applyReaderPrefs();
  highlightNav();
})();
