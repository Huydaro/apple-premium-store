const API = '/api';
let state = {
  lang: 'en', currency: 'USD', rate: 4100,
  user: null, token: localStorage.getItem('aps_token') || '',
  products: [], cart: JSON.parse(localStorage.getItem('aps_cart') || '[]'),
  category: '', search: ''
};

const fmt = (usd) => {
  if (usd === null || usd === undefined) return 'TBA';
  if (state.currency === 'KHR') return `${Math.round(usd * state.rate).toLocaleString()} ៛`;
  return `$${Number(usd).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

async function req(url, opt = {}) {
  const headers = { 'Content-Type': 'application/json', ...(state.token ? { Authorization: `Bearer ${state.token}` } : {}) };
  const res = await fetch(`${API}${url}`, { ...opt, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Error');
  return data;
}

function toast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg; el.classList.remove('hidden');
  setTimeout(() => el.classList.add('hidden'), 2800);
}

async function initStore() {
  try {
    const s = await req('/settings');
    state.rate = Number(s.exchange_rate_khr || 4100);
    if (state.token) {
      try { state.user = (await req('/auth/me')).user; } catch { state.token = ''; localStorage.removeItem('aps_token'); }
    }
    renderAuthNav();
    await loadProducts();
    updateCartBadge();
  } catch (e) { toast(e.message); }
}

function renderAuthNav() {
  const box = document.getElementById('authNav');
  if (!box) return;
  if (state.user) {
    box.innerHTML = `
      ${state.user.role === 'ADMIN' ? '<a href="/admin.html" class="rounded-full bg-black px-3 py-1.5 text-xs font-medium text-white">Admin</a>' : ''}
      <span class="text-xs font-medium text-neutral-700">${state.user.fullName}</span>
      <button onclick="logout()" class="text-xs text-neutral-500 hover:text-black">Sign Out</button>`;
  } else {
    box.innerHTML = `<button onclick="openModal('authModal')" class="rounded-full bg-black px-4 py-1.5 text-xs font-medium text-white">Sign In</button>`;
  }
}

async function loadProducts() {
  const qs = new URLSearchParams();
  if (state.category) qs.set('category', state.category);
  if (state.search) qs.set('search', state.search);
  state.products = await req(`/products?${qs.toString()}`);
  renderProducts();
}

function renderProducts() {
  const grid = document.getElementById('productGrid');
  if (!grid) return;
  grid.innerHTML = state.products.map((p) => {
    const soon = p.status === 'COMING_SOON';
    const finalPrice = p.priceUsd ? Math.round(p.priceUsd * (1 - (p.discountPct || 0) / 100) * 100) / 100 : null;
    return `
      <div class="flex flex-col rounded-3xl border border-neutral-200 bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg">
        <div class="mb-4 flex h-44 items-center justify-center rounded-2xl bg-neutral-100 text-center">
          <div>
            <p class="text-xs font-semibold uppercase tracking-widest text-neutral-400">${p.category}</p>
            <p class="mt-1 text-lg font-bold text-neutral-900">${p.name}</p>
            <p class="mt-1 text-xs text-neutral-500">${p.color} · ${p.storage || ''}</p>
          </div>
        </div>
        <div class="flex items-center justify-between">
          <span class="text-[11px] font-semibold uppercase text-neutral-400">${p.series}</span>
          <span class="rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${soon ? 'bg-black text-white' : 'bg-neutral-100 text-neutral-700'}">${soon ? (state.lang === 'km' ? 'មកដល់ឆាប់ៗ' : 'Coming Soon') : p.condition}</span>
        </div>
        <p class="mt-2 text-xs text-neutral-500">${state.lang === 'km' ? p.descriptionKm : p.descriptionEn}</p>
        <div class="mt-auto flex items-center justify-between pt-4">
          <div>
            <p class="text-base font-bold text-neutral-900">${soon ? 'TBA' : fmt(finalPrice)}</p>
            ${!soon ? `<p class="text-[11px] ${p.stock > 0 ? 'text-emerald-600' : 'text-red-500'}">${p.stock > 0 ? p.stock + ' in stock' : 'Out of stock'}</p>` : ''}
          </div>
          ${soon ? `<span class="text-xs text-neutral-400">TBA</span>` : `<button ${p.stock === 0 ? 'disabled' : ''} onclick="addToCart('${p.id}')" class="rounded-full bg-[#0071e3] px-4 py-2 text-xs font-semibold text-white hover:opacity-90 disabled:bg-neutral-300">${state.lang === 'km' ? 'ដាក់កន្ត្រក' : 'Add to Bag'}</button>`}
        </div>
      </div>`;
  }).join('');
}

function addToCart(productId) {
  const p = state.products.find((x) => x.id === productId);
  if (!p) return;
  const ex = state.cart.find((c) => c.productId === productId);
  if (ex) ex.quantity += 1;
  else state.cart.push({ productId: p.id, name: p.name, priceUsd: Math.round(p.priceUsd * (1 - (p.discountPct || 0) / 100) * 100) / 100, quantity: 1 });
  saveCart(); toast(`${p.name} added to bag`);
}

function saveCart() { localStorage.setItem('aps_cart', JSON.stringify(state.cart)); updateCartBadge(); renderCart(); }
function updateCartBadge() { const el = document.getElementById('cartBadge'); if (el) el.textContent = state.cart.reduce((s, i) => s + i.quantity, 0); }

function renderCart() {
  const box = document.getElementById('cartItems');
  const sum = document.getElementById('cartSummary');
  if (!box || !sum) return;
  if (!state.cart.length) { box.innerHTML = '<p class="text-sm text-neutral-500">Your bag is empty.</p>'; sum.innerHTML = ''; return; }
  let sub = 0;
  box.innerHTML = state.cart.map((c, i) => {
    sub += c.priceUsd * c.quantity;
    return `<div class="flex items-center justify-between border-b py-2 text-sm">
      <div><p class="font-semibold">${c.name}</p><p class="text-xs text-neutral-500">${fmt(c.priceUsd)} × ${c.quantity}</p></div>
      <button onclick="state.cart.splice(${i},1);saveCart();" class="text-xs text-red-600">Remove</button>
    </div>`;
  }).join('');
  const fee = sub >= 500 ? 0 : 2.5;
  sum.innerHTML = `<div class="space-y-1 text-sm"><div class="flex justify-between"><span>Subtotal</span><span>${fmt(sub)}</span></div><div class="flex justify-between"><span>Delivery</span><span>${fee === 0 ? 'Free' : fmt(fee)}</span></div><div class="flex justify-between font-bold text-base pt-1 border-t"><span>Total</span><span>${fmt(sub + fee)}</span></div></div>`;
}

async function handleCheckout(e) {
  e.preventDefault();
  if (!state.user) { closeModal('cartModal'); openModal('authModal'); return toast('Please sign in to checkout.'); }
  const f = e.target;
  try {
    const order = await req('/orders', {
      method: 'POST',
      body: JSON.stringify({
        items: state.cart.map((c) => ({ productId: c.productId, quantity: c.quantity })),
        shippingName: f.shippingName.value, shippingPhone: f.shippingPhone.value,
        shippingAddress: f.shippingAddress.value, paymentMethod: f.paymentMethod.value, paymentRef: f.paymentRef.value
      })
    });
    state.cart = []; saveCart(); closeModal('cartModal'); await loadProducts();
    alert(`Order Confirmed!\nOrder Number: ${order.orderNumber}\nPayment Status: ${order.paymentStatus}`);
  } catch (err) { toast(err.message); }
}

async function handleAuth(e, mode) {
  e.preventDefault();
  const f = e.target;
  try {
    const body = mode === 'login' ? { email: f.email.value, password: f.password.value } : { fullName: f.fullName.value, email: f.email.value, phone: f.phone.value, password: f.password.value };
    const res = await req(`/auth/${mode}`, { method: 'POST', body: JSON.stringify(body) });
    state.token = res.token; state.user = res.user;
    localStorage.setItem('aps_token', res.token);
    f.reset(); closeModal('authModal'); renderAuthNav(); toast(`Welcome, ${res.user.fullName}`);
  } catch (err) { toast(err.message); }
}

function logout() { state.token = ''; state.user = null; localStorage.removeItem('aps_token'); renderAuthNav(); toast('Signed out'); }

async function handleTrack(e) {
  e.preventDefault();
  const out = document.getElementById('trackResult');
  try {
    const o = await req(`/orders/track/${encodeURIComponent(e.target.orderNum.value.trim())}`);
    out.innerHTML = `<div class="rounded-2xl bg-neutral-100 p-4 text-sm"><p class="font-bold">${o.orderNumber}</p><p>Status: <b>${o.status}</b></p><p>Payment: <b>${o.paymentStatus}</b> (${o.paymentMethod})</p><p class="font-bold mt-1">Total: ${fmt(o.totalUsd)}</p></div>`;
  } catch (err) { out.innerHTML = `<p class="text-sm text-red-600">${err.message}</p>`; }
}

function toggleLang() { state.lang = state.lang === 'en' ? 'km' : 'en'; document.getElementById('langBtn').textContent = state.lang === 'en' ? 'ខ្មែរ' : 'EN'; renderProducts(); }
function toggleCurrency() { state.currency = state.currency === 'USD' ? 'KHR' : 'USD'; document.getElementById('curBtn').textContent = state.currency; renderProducts(); renderCart(); }
function setCat(c) { state.category = c; loadProducts(); }
function openModal(id) { document.getElementById(id).classList.remove('hidden'); if (id === 'cartModal') renderCart(); }
function closeModal(id) { document.getElementById(id).classList.add('hidden'); }