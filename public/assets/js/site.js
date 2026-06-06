// Shared site helpers — header injection, mobile menu, reveal-on-scroll, toast, cart
export async function injectChrome() {
  const headerSlot = document.getElementById("siteHeader");
  const footerSlot = document.getElementById("siteFooter");
  if (headerSlot) headerSlot.innerHTML = await (await fetch("/assets/partials/header.html")).text();
  if (footerSlot) footerSlot.innerHTML = await (await fetch("/assets/partials/footer.html")).text();

  const y = document.getElementById("year"); if (y) y.textContent = new Date().getFullYear();

  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("navMenu");
  if (toggle && nav) toggle.addEventListener("click", () => nav.classList.toggle("open"));

  const search = document.getElementById("headerSearch");
  if (search) search.addEventListener("keydown", e => {
    if (e.key === "Enter" && search.value.trim()) {
      location.href = "/shop.html?q=" + encodeURIComponent(search.value.trim());
    }
  });

  updateCartBadge();
  window.addEventListener("cart:updated", updateCartBadge);
}

export function setupReveal() {
  const els = document.querySelectorAll(".reveal");
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  els.forEach(el => io.observe(el));
}

export function toast(msg) {
  let t = document.querySelector(".toast");
  if (!t) { t = document.createElement("div"); t.className = "toast"; document.body.appendChild(t); }
  t.textContent = msg;
  requestAnimationFrame(() => t.classList.add("show"));
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove("show"), 2400);
}

export function productCard(p) {
  const img = p.main_image || (p.images && p.images[0]) || "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80";
  const price = Number(p.price) || 0;
  const compare = Number(p.compare_at_price) || 0;
  const onSale = compare > price;
  const pct = onSale ? Math.round((1 - price / compare) * 100) : 0;
  return `
    <a class="product-card" href="/product.html?id=${p.id}">
      <div class="thumb">
        ${onSale ? `<span class="badge sale">-${pct}%</span>` : ''}
        ${p.stock === 0 ? '<span class="badge">Sold Out</span>' : ''}
        <img loading="lazy" src="${img}" alt="${escapeHtml(p.title)}" />
      </div>
      <div class="meta">
        ${p.category ? `<div class="cat">${escapeHtml(p.category)}</div>` : ''}
        <h3>${escapeHtml(p.title)}</h3>
        <div class="price-row-card">
          <span class="price">Rs ${price.toLocaleString()}</span>
          ${onSale ? `<span class="price-was">Rs ${compare.toLocaleString()}</span>` : ''}
        </div>
      </div>
    </a>`;
}

export function escapeHtml(s) {
  return String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}

// ====== Cart ======
const CART_KEY = "tp_cart_v1";

export function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY) || "[]"); } catch { return []; }
}
export function saveCart(items) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
  window.dispatchEvent(new CustomEvent("cart:updated"));
}
export function cartCount() {
  return getCart().reduce((n, i) => n + (i.qty || 0), 0);
}
export function addToCart(item) {
  const cart = getCart();
  const key = `${item.id}|${item.color||""}|${item.size||""}`;
  const existing = cart.find(i => `${i.id}|${i.color||""}|${i.size||""}` === key);
  if (existing) existing.qty += item.qty;
  else cart.push(item);
  saveCart(cart);
}
export function updateCartItem(idx, qty) {
  const cart = getCart();
  if (!cart[idx]) return;
  if (qty <= 0) cart.splice(idx, 1);
  else cart[idx].qty = qty;
  saveCart(cart);
}
export function removeCartItem(idx) {
  const cart = getCart(); cart.splice(idx, 1); saveCart(cart);
}
export function clearCart() { saveCart([]); }

export function updateCartBadge() {
  const el = document.getElementById("cartCount");
  if (!el) return;
  const n = cartCount();
  el.textContent = n;
  el.style.display = n > 0 ? "grid" : "none";
}
