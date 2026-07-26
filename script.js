// BLACKPINK HUB — shared behaviour

document.addEventListener('DOMContentLoaded', () => {

  // Mobile nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if(toggle && links){
    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
    });
    links.querySelectorAll('a').forEach(a=>{
      a.addEventListener('click', ()=> links.classList.remove('open'));
    });
  }

  // Scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold:0.15 });
  revealEls.forEach(el=> io.observe(el));

  // ---------------- Search overlay ----------------
  if(typeof SEARCH_INDEX !== 'undefined'){
    buildSearchModal();
  }

  function buildSearchModal(){
    const modal = document.createElement('div');
    modal.className = 'search-modal';
    modal.id = 'searchModal';
    modal.innerHTML = `
      <div class="search-panel">
        <div class="search-input-row">
          <svg viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke-width="1.5"/><line x1="21" y1="21" x2="16.6" y2="16.6" stroke-width="1.5"/></svg>
          <input type="text" id="searchInput" placeholder="Search members, albums, gallery…" autocomplete="off">
          <span class="s-close" id="searchClose">Esc</span>
        </div>
        <div class="search-results" id="searchResults"></div>
      </div>
    `;
    document.body.appendChild(modal);

    const input = modal.querySelector('#searchInput');
    const resultsEl = modal.querySelector('#searchResults');
    const closeBtn = modal.querySelector('#searchClose');

    function render(list){
      if(list.length === 0){
        resultsEl.innerHTML = `<div class="s-empty">No results — try "Jisoo", "Born Pink", or "Gallery".</div>`;
        return;
      }
      resultsEl.innerHTML = list.map(item => `
        <a class="s-item" href="${item.url}">
          <div class="s-badge">${item.badge}</div>
          <div class="s-text">
            <div class="s-title">${item.title}</div>
            <div class="s-cat">${item.category}</div>
          </div>
        </a>
      `).join('');
    }

    function doSearch(q){
      q = q.trim().toLowerCase();
      if(q === ''){
        render(SEARCH_INDEX.slice(0,6));
        resultsEl.insertAdjacentHTML('afterbegin', `<div class="s-hint">Suggested</div>`);
        return;
      }
      const filtered = SEARCH_INDEX.filter(item =>
        item.title.toLowerCase().includes(q) || item.keywords.includes(q)
      );
      render(filtered);
    }

    function openSearch(){
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
      doSearch('');
      setTimeout(()=> input.focus(), 50);
    }
    function closeSearch(){
      modal.classList.remove('open');
      document.body.style.overflow = '';
      input.value = '';
    }

    input.addEventListener('input', () => doSearch(input.value));
    closeBtn.addEventListener('click', closeSearch);
    modal.addEventListener('click', (e)=>{ if(e.target === modal) closeSearch(); });
    document.addEventListener('keydown', (e)=>{
      if(e.key === 'Escape' && modal.classList.contains('open')) closeSearch();
      if((e.key === '/' || (e.ctrlKey && e.key.toLowerCase() === 'k')) && !modal.classList.contains('open')){
        const active = document.activeElement;
        const typing = active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA');
        if(!typing){ e.preventDefault(); openSearch(); }
      }
    });

    document.querySelectorAll('.nav-search').forEach(btn=>{
      btn.addEventListener('click', openSearch);
    });
  }
});
