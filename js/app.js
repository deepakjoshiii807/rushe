/* ==========================================================================
   RUSHÉ — app.js
   Navigation, cursor, toast, shared render helpers, storage utilities.
   ========================================================================== */

const RUSHE = {
  keys: { cart: 'rushe_cart', wishlist: 'rushe_wishlist', orders: 'rushe_orders', user: 'rushe_user', recent: 'rushe_recent' },

  get(key, fallback) {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
    catch (e) { return fallback; }
  },
  set(key, value) { localStorage.setItem(key, JSON.stringify(value)); },

  product(id) { return PRODUCTS.find(p => p.id === Number(id)); },

  formatPrice(n) { return '₹' + n.toLocaleString('en-IN'); },

  starString(rating) {
    const full = Math.round(rating);
    return '★'.repeat(full) + '☆'.repeat(5 - full);
  }
};

/* ---------------------------------------------------------------------- */
/* Shared chrome — header / mobile menu / footer / search overlay         */
/* ---------------------------------------------------------------------- */
function headerHTML() {
  return `
  <a href="#main" class="skip-link">Skip to content</a>
  <header class="site-header">
    <div class="wrap nav-inner">
      <a href="index.html" class="nav-logo">RUSHÉ</a>
      <nav class="nav-links" aria-label="Primary">
        <a href="collection.html">Collection</a>
        <a href="brands.html">Brands</a>
        <a href="finder.html">Find Your Scent</a>
        <a href="about.html">About</a>
      </nav>
      <div class="nav-actions">
        <button class="icon-btn" data-open-search aria-label="Search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
        </button>
        <a href="account.html#wishlist" class="icon-btn" aria-label="Wishlist">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>
        </a>
        <a href="account.html" class="icon-btn" aria-label="Account">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4.5 5-6 8-6s6.5 1.5 8 6"/></svg>
        </a>
        <button class="icon-btn" data-open-cart aria-label="Bag" style="position:relative">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" data-bag-icon><path d="M6 7h12l-1 13H7L6 7zM9 7a3 3 0 0 1 6 0"/></svg>
          <span class="badge" data-bag-badge style="display:none">0</span>
        </button>
        <span class="nav-bag-label">Bag (<span data-bag-count>0</span>)</span>
        <button class="nav-burger" aria-label="Open menu" aria-expanded="false"><span></span><span></span><span></span></button>
      </div>
    </div>
  </header>
  <div class="mobile-menu" aria-hidden="true">
    <button class="icon-btn mobile-menu-close" aria-label="Close menu">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M18 6L6 18M6 6l12 12"/></svg>
    </button>
    <ul>
      <li><a href="collection.html">Collection</a></li>
      <li><a href="brands.html">Brands</a></li>
      <li><a href="finder.html">Find Your Scent</a></li>
      <li><a href="about.html">About</a></li>
    </ul>
    <div class="mobile-menu-foot">
      <a href="account.html">Account</a>
      <a href="account.html#wishlist">Wishlist</a>
      <a href="cart.html">Bag</a>
    </div>
  </div>`;
}

function footerHTML() {
  const year = new Date().getFullYear();
  return `
  <footer class="site-footer">
    <div class="wrap">
      <div class="footer-grid">
        <div>
          <div class="footer-brand">RUSHÉ</div>
          <p class="text-muted" style="max-width:32ch">The Art of Attraction. A curated house of exceptional fragrance, gathered from the world's most distinguished perfumers.</p>
        </div>
        <div class="footer-col">
          <h4>Shop</h4>
          <ul>
            <li><a href="collection.html">Collection</a></li>
            <li><a href="brands.html">Brands</a></li>
            <li><a href="finder.html">Find Your Scent</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>House</h4>
          <ul>
            <li><a href="about.html">About RUSHÉ</a></li>
            <li><a href="account.html">Account</a></li>
            <li><a href="cart.html">Your Bag</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Client Care</h4>
          <ul>
            <li><p>Mon–Fri, 9am–6pm</p></li>
            <li><p>concierge@rushe.example</p></li>
            <li><p>Complimentary shipping over ₹14,250</p></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© ${year} RUSHÉ. A fictional concept for demonstration purposes. Not affiliated with any named brand.</p>
        <div class="footer-social">
          <a href="#" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="12" cy="12" r="4"/></svg></a>
          <a href="#" aria-label="X"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 4l16 16M20 4L4 20"/></svg></a>
        </div>
      </div>
    </div>
  </footer>`;
}

function searchOverlayHTML() {
  return `
  <div class="search-overlay" data-search-overlay>
    <div class="search-overlay-top">
      <button class="icon-btn" data-search-close aria-label="Close search">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M18 6L6 18M6 6l12 12"/></svg>
      </button>
    </div>
    <div class="search-overlay-body">
      <div class="search-form">
        <span class="search-label eyebrow">Search The World Of RUSHÉ</span>
        <input type="text" class="search-input" placeholder="Oud, Tom Ford, Baccarat…" data-search-input aria-label="Search fragrances">
      </div>
      <div class="search-results" data-search-results></div>
    </div>
  </div>`;
}

function injectChrome() {
  const hMount = document.getElementById('site-header-mount');
  if (hMount) hMount.outerHTML = headerHTML();
  const fMount = document.getElementById('site-footer-mount');
  if (fMount) fMount.outerHTML = footerHTML();
  const sMount = document.getElementById('search-overlay-mount');
  if (sMount) sMount.outerHTML = searchOverlayHTML();

  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu ul a').forEach(a => {
    if (a.getAttribute('href') === path) a.classList.add('active');
  });
}

/* ---------------------------------------------------------------------- */
/* Header scroll state                                                    */
/* ---------------------------------------------------------------------- */
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ---------------------------------------------------------------------- */
/* Mobile menu                                                            */
/* ---------------------------------------------------------------------- */
function initMobileMenu() {
  const burger = document.querySelector('.nav-burger');
  const menu = document.querySelector('.mobile-menu');
  const close = document.querySelector('.mobile-menu-close');
  if (!burger || !menu) return;

  const open = () => {
    menu.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    if (window.gsap) {
      gsap.fromTo(menu.querySelectorAll('.mobile-menu a'), { y: 24, opacity: 0 }, { y: 0, opacity: 1, stagger: .06, duration: .5, ease: 'power3.out', delay: .1 });
    }
  };
  const closeMenu = () => { menu.classList.remove('is-open'); document.body.style.overflow = ''; };

  burger.addEventListener('click', open);
  close?.addEventListener('click', closeMenu);
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
}

/* ---------------------------------------------------------------------- */
/* Custom cursor (desktop only)                                           */
/* ---------------------------------------------------------------------- */
function initCursor() {
  if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;
  const dot = document.createElement('div');
  const ring = document.createElement('div');
  dot.className = 'cursor-dot';
  ring.className = 'cursor-ring';
  document.body.append(dot, ring);

  let rx = 0, ry = 0, mx = 0, my = 0;
  window.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px'; dot.style.top = my + 'px';
  });
  const loop = () => {
    rx += (mx - rx) * .18; ry += (my - ry) * .18;
    ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
    requestAnimationFrame(loop);
  };
  loop();

  const hoverables = 'a, button, .product-card, input, select, .finder-option, .pd-size-btn';
  document.addEventListener('mouseover', e => { if (e.target.closest(hoverables)) ring.classList.add('is-hovering'); });
  document.addEventListener('mouseout', e => { if (e.target.closest(hoverables)) ring.classList.remove('is-hovering'); });
}

/* ---------------------------------------------------------------------- */
/* Toast                                                                  */
/* ---------------------------------------------------------------------- */
function toast(message) {
  let wrap = document.querySelector('.toast-wrap');
  if (!wrap) { wrap = document.createElement('div'); wrap.className = 'toast-wrap'; document.body.appendChild(wrap); }
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M20 6L9 17l-5-5"/></svg><span>${message}</span>`;
  wrap.appendChild(el);
  requestAnimationFrame(() => el.classList.add('is-shown'));
  setTimeout(() => {
    el.classList.remove('is-shown');
    setTimeout(() => el.remove(), 400);
  }, 2600);
}

/* ---------------------------------------------------------------------- */
/* Product card render                                                    */
/* ---------------------------------------------------------------------- */
function productCardHTML(p) {
  const wishlist = RUSHE.get(RUSHE.keys.wishlist, []);
  const active = wishlist.includes(p.id) ? 'is-active' : '';
  return `
  <article class="product-card reveal" data-id="${p.id}">
    <div class="product-card-media">
      <a href="product.html?id=${p.id}" aria-label="View ${p.brand} ${p.name}">
        <img src="${p.image}" alt="${p.brand} ${p.name} bottle" loading="lazy">
      </a>
      <button class="wishlist-toggle ${active}" aria-label="Toggle wishlist for ${p.name}" data-wishlist="${p.id}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>
      </button>
      <div class="product-card-gold-line"></div>
      <div class="product-card-actions">
        <a href="product.html?id=${p.id}" class="btn btn-ghost">View</a>
        <button class="btn btn-primary" data-add-to-bag="${p.id}">Add to Bag</button>
      </div>
    </div>
    <div class="product-card-brand">${p.brand}</div>
    <h3 class="product-card-name">${p.name}</h3>
    <div class="product-card-price">${RUSHE.formatPrice(p.price)}</div>
  </article>`;
}

function bindProductCardEvents(container) {
  container.querySelectorAll('[data-add-to-bag]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      const p = RUSHE.product(btn.dataset.addToBag);
      addToCart(p.id, p.size[0], 1);
    });
  });
  container.querySelectorAll('[data-wishlist]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      toggleWishlist(Number(btn.dataset.wishlist));
      btn.classList.toggle('is-active');
      if (window.gsap) gsap.fromTo(btn, { scale: 1.4 }, { scale: 1, duration: .4, ease: 'back.out(3)' });
    });
  });
}

/* ---------------------------------------------------------------------- */
/* Recently viewed                                                        */
/* ---------------------------------------------------------------------- */
function recordRecentlyViewed(id) {
  let list = RUSHE.get(RUSHE.keys.recent, []);
  list = list.filter(x => x !== id);
  list.unshift(id);
  list = list.slice(0, 8);
  RUSHE.set(RUSHE.keys.recent, list);
}

/* ---------------------------------------------------------------------- */
/* Boot                                                                    */
/* ---------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  injectChrome();
  initHeaderScroll();
  initMobileMenu();
  initCursor();
  updateBagCount();
});
