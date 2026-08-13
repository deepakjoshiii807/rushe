/* ==========================================================================
   RUSHÉ — search.js
   Full-screen live search overlay.
   ========================================================================== */

function matchesQuery(p, q) {
  const hay = [p.brand, p.name, p.family, p.category, ...(p.topNotes||[]), ...(p.heartNotes||[]), ...(p.baseNotes||[])]
    .join(' ').toLowerCase();
  return hay.includes(q);
}

function renderSearchResults(query) {
  const resultsEl = document.querySelector('[data-search-results]');
  if (!resultsEl) return;
  const q = query.trim().toLowerCase();

  if (!q) { resultsEl.innerHTML = ''; return; }

  const matches = PRODUCTS.filter(p => matchesQuery(p, q)).slice(0, 8);

  if (matches.length === 0) {
    resultsEl.innerHTML = `<div class="search-empty">
      <p class="serif display-sm" style="margin-bottom:10px">No fragrances found</p>
      <p>Try a brand, note, or fragrance family — like "oud", "Dior" or "woody".</p>
    </div>`;
    return;
  }

  resultsEl.innerHTML = `<div class="search-results-grid">${matches.map(productCardHTML).join('')}</div>`;
  bindProductCardEvents(resultsEl);
}

function initSearch() {
  const overlay = document.querySelector('[data-search-overlay]');
  const input = document.querySelector('[data-search-input]');
  if (!overlay) return;

  const open = () => {
    overlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    setTimeout(() => input?.focus(), 300);
  };
  const close = () => {
    overlay.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-open-search]').forEach(b => b.addEventListener('click', open));
  document.querySelector('[data-search-close]')?.addEventListener('click', close);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') close();
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); open(); }
  });
  input?.addEventListener('input', e => renderSearchResults(e.target.value));
}

document.addEventListener('DOMContentLoaded', initSearch);
