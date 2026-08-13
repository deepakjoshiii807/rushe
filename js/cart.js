/* ==========================================================================
   RUSHÉ — cart.js
   Cart drawer + wishlist, fully localStorage-backed.
   ========================================================================== */

const SHIPPING_FLAT = 1710;
const PROMO_CODES = { 'RUSHE10': .10, 'ATTRACTION': .15 };

/* ---------- Cart core ---------- */
function getCart() { return RUSHE.get(RUSHE.keys.cart, []); }
function saveCart(cart) { RUSHE.set(RUSHE.keys.cart, cart); updateBagCount(); }

function addToCart(id, size, qty = 1) {
  const cart = getCart();
  const line = cart.find(l => l.id === id && l.size === size);
  if (line) line.qty += qty;
  else cart.push({ id, size, qty });
  saveCart(cart);
  const p = RUSHE.product(id);
  toast(`${p.brand} ${p.name} added to your bag`);
  animateBagIcon();
  renderCartDrawer();
}

function updateCartQty(id, size, delta) {
  const cart = getCart();
  const line = cart.find(l => l.id === id && l.size === size);
  if (!line) return;
  line.qty += delta;
  const filtered = line.qty <= 0 ? cart.filter(l => !(l.id === id && l.size === size)) : cart;
  saveCart(filtered);
  renderCartDrawer();
}

function removeFromCart(id, size) {
  saveCart(getCart().filter(l => !(l.id === id && l.size === size)));
  renderCartDrawer();
  renderCartPage?.();
}

function cartTotals(cart, promo) {
  const subtotal = cart.reduce((sum, l) => sum + RUSHE.product(l.id).price * l.qty, 0);
  const discount = promo ? subtotal * promo : 0;
  const shipping = cart.length === 0 ? 0 : SHIPPING_FLAT;
  const total = subtotal - discount + shipping;
  return { subtotal, discount, shipping, total };
}

function updateBagCount() {
  const count = getCart().reduce((n, l) => n + l.qty, 0);
  document.querySelectorAll('[data-bag-count]').forEach(el => { el.textContent = count; });
  document.querySelectorAll('[data-bag-badge]').forEach(el => { el.style.display = count > 0 ? 'flex' : 'none'; el.textContent = count; });
}

function animateBagIcon() {
  const icon = document.querySelector('[data-bag-icon]');
  if (!icon) return;
  if (window.gsap) gsap.fromTo(icon, { scale: 1.35 }, { scale: 1, duration: .45, ease: 'back.out(4)' });
}

/* ---------- Wishlist ---------- */
function getWishlist() { return RUSHE.get(RUSHE.keys.wishlist, []); }
function toggleWishlist(id) {
  let list = getWishlist();
  if (list.includes(id)) { list = list.filter(x => x !== id); toast('Removed from wishlist'); }
  else { list.push(id); toast('Added to wishlist'); }
  RUSHE.set(RUSHE.keys.wishlist, list);
  document.querySelectorAll(`[data-wishlist="${id}"]`).forEach(b => b.classList.toggle('is-active', list.includes(id)));
}

/* ---------- Cart Drawer (present on every page) ---------- */
let activePromo = null;

function cartDrawerHTML() {
  return `
  <div class="overlay-scrim" data-cart-scrim></div>
  <aside class="cart-drawer" data-cart-drawer aria-label="Shopping bag">
    <div class="cart-drawer-head">
      <h3 class="serif">Your Bag (<span data-bag-count>0</span>)</h3>
      <button class="icon-btn" data-cart-close aria-label="Close bag">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M18 6L6 18M6 6l12 12"/></svg>
      </button>
    </div>
    <div class="cart-drawer-items" data-cart-items></div>
    <div class="cart-drawer-foot" data-cart-foot></div>
  </aside>`;
}

function renderCartDrawer() {
  const itemsEl = document.querySelector('[data-cart-items]');
  const footEl = document.querySelector('[data-cart-foot]');
  if (!itemsEl) return;
  const cart = getCart();

  if (cart.length === 0) {
    itemsEl.innerHTML = `
      <div class="cart-empty">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M6 7h12l-1 13H7L6 7zM9 7a3 3 0 0 1 6 0"/></svg>
        <p class="text-muted">Your bag is currently empty.</p>
        <a href="collection.html" class="btn btn-ghost">Explore the Collection</a>
      </div>`;
    footEl.innerHTML = '';
    return;
  }

  itemsEl.innerHTML = cart.map(l => {
    const p = RUSHE.product(l.id);
    return `
    <div class="cart-line">
      <img src="${p.image}" alt="${p.name}">
      <div>
        <div class="cart-line-name">${p.brand} — ${p.name}</div>
        <div class="cart-line-meta">${l.size}</div>
        <div class="qty-control">
          <button data-qty-dec="${p.id}" data-size="${l.size}" aria-label="Decrease quantity">−</button>
          <span>${l.qty}</span>
          <button data-qty-inc="${p.id}" data-size="${l.size}" aria-label="Increase quantity">+</button>
        </div>
        <div><button class="cart-line-remove" data-remove="${p.id}" data-size="${l.size}">Remove</button></div>
      </div>
      <div class="cart-line-price">${RUSHE.formatPrice(p.price * l.qty)}</div>
    </div>`;
  }).join('');

  const t = cartTotals(cart, activePromo);
  footEl.innerHTML = `
    <div class="promo-row">
      <input type="text" placeholder="Discount code" data-promo-input value="${activePromo ? Object.keys(PROMO_CODES).find(k => PROMO_CODES[k] === activePromo) : ''}">
      <button class="btn btn-ghost" data-promo-apply>Apply</button>
    </div>
    <div class="cart-row"><span>Subtotal</span><span>${RUSHE.formatPrice(t.subtotal)}</span></div>
    ${t.discount ? `<div class="cart-row"><span>Discount</span><span>−${RUSHE.formatPrice(Math.round(t.discount))}</span></div>` : ''}
    <div class="cart-row"><span>Shipping</span><span>${RUSHE.formatPrice(t.shipping)}</span></div>
    <div class="cart-row total"><span>Total</span><span>${RUSHE.formatPrice(Math.round(t.total))}</span></div>
    <a href="checkout.html" class="btn btn-primary btn-block">Checkout</a>`;

  itemsEl.querySelectorAll('[data-qty-inc]').forEach(b => b.addEventListener('click', () => updateCartQty(Number(b.dataset.qtyInc), b.dataset.size, 1)));
  itemsEl.querySelectorAll('[data-qty-dec]').forEach(b => b.addEventListener('click', () => updateCartQty(Number(b.dataset.qtyDec), b.dataset.size, -1)));
  itemsEl.querySelectorAll('[data-remove]').forEach(b => b.addEventListener('click', () => removeFromCart(Number(b.dataset.remove), b.dataset.size)));
  footEl.querySelector('[data-promo-apply]')?.addEventListener('click', () => {
    const code = footEl.querySelector('[data-promo-input]').value.trim().toUpperCase();
    if (PROMO_CODES[code]) { activePromo = PROMO_CODES[code]; toast(`Code ${code} applied`); }
    else { activePromo = null; toast('That code is not valid'); }
    renderCartDrawer();
  });
}

function openCartDrawer() {
  document.querySelector('[data-cart-drawer]')?.classList.add('is-open');
  document.querySelector('[data-cart-scrim]')?.classList.add('is-open');
  document.body.style.overflow = 'hidden';
  renderCartDrawer();
}
function closeCartDrawer() {
  document.querySelector('[data-cart-drawer]')?.classList.remove('is-open');
  document.querySelector('[data-cart-scrim]')?.classList.remove('is-open');
  document.body.style.overflow = '';
}

function initCartDrawer() {
  const mount = document.getElementById('cart-drawer-mount');
  if (mount) mount.innerHTML = cartDrawerHTML();
  document.querySelectorAll('[data-open-cart]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); openCartDrawer(); }));
  document.querySelector('[data-cart-close]')?.addEventListener('click', closeCartDrawer);
  document.querySelector('[data-cart-scrim]')?.addEventListener('click', closeCartDrawer);
  renderCartDrawer();
}

document.addEventListener('DOMContentLoaded', initCartDrawer);
