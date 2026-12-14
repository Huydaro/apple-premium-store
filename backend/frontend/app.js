const API = '/api';
let state = {
  lang: 'en', currency: 'USD', rate: 4100,
  user: null, token: localStorage.getItem('aps_token') || '',
  products: [], cart: JSON.parse(localStorage.getItem('aps_cart') || '[]'),
  category: '', condition: '', sort: 'newest', search: '',
  selectedProduct: null
};

const T = {
  en: {
    all: 'All Devices', iphone: 'iPhone', macbook: 'MacBook', track: 'Track Order',
    heroBadge: 'Apple Premium Experience · Cambodia',
    heroTitle: 'Titanium Power.<br/>Apple Silicon Speed.',
    heroSub: 'Authentic iPhone & MacBook lineup with verified warranty, instant USD/KHR conversion, and fast Phnom Penh delivery.',
    shopIphone: 'Shop iPhone', shopMacbook: 'Shop MacBook',
    catalogTitle: 'Explore the Lineup', addToBag: 'Add to Bag', comingSoon: 'Coming Soon',
    inStock: 'in stock', outOfStock: 'Out of Stock', details: 'Details',
    bagTitle: 'Your Shopping Bag', emptyBag: 'Your shopping bag is currently empty.',
    subtotal: 'Subtotal', delivery: 'Delivery', free: 'Free', total: 'Total',
    confirmOrder: 'Confirm & Place Order', signIn: 'Sign In', signOut: 'Sign Out',
    freeShipNote: 'Free delivery on orders over $500'
  },
  km: {
    all: 'ផលិតផលទាំងអស់', iphone: 'iPhone', macbook: 'MacBook', track: 'តាមដានការបញ្ជាទិញ',
    heroBadge: 'បទពិសោធន៍ផលិតផល Apple កម្រិតស្តង់ដារ · កម្ពុជា',
    heroTitle: 'ភាពប្រណីតនៃ Titanium<br/>និងកម្លាំង Apple Silicon។',
    heroSub: 'ទូរស័ព្ទ iPhone និងកុំព្យូទ័រ MacBook សុទ្ធ ១០០% មានការធានាច្បាស់លាស់ តម្លៃទាំងដុល្លារ និងរៀល ដឹកជញ្ជូនរហ័ស។',
    shopIphone: 'មើល iPhone', shopMacbook: 'មើល MacBook',
    catalogTitle: 'ស្វែងរកផលិតផល Apple', addToBag: 'ដាក់ចូលកន្ត្រក', comingSoon: 'មកដល់ឆាប់ៗនេះ',
    inStock: 'នៅក្នុងស្តុក', outOfStock: 'អស់ស្តុក', details: 'មើលលម្អិត',
    bagTitle: 'កន្ត្រកទំនិញរបស់អ្នក', emptyBag: 'មិនទាន់មានទំនិញក្នុងកន្ត្រកទេ។',
    subtotal: 'សរុបរង', delivery: 'ថ្លៃដឹកជញ្ជូន', free: 'ឥតគិតថ្លៃ', total: 'សរុបត្រូវបង់',
    confirmOrder: 'បញ្ជាក់ការបញ្ជាទិញ', signIn: 'ចូលគណនី', signOut: 'ចាកចេញ',
    freeShipNote: 'ដឹកជញ្ជូនឥតគិតថ្លៃសម្រាប់ការទិញចាប់ពី $500 ឡើងទៅ'
  }
};
const tr = (k) => T[state.lang][k] || k;

function getProductImage(p) {
  if (p.status === 'COMING_SOON') return '/images/coming-soon.svg';
  const n = (p.name || '').toLowerCase();
  if (p.category === 'macbook' || n.includes('macbook')) {
    return n.includes('pro') ? '/images/macbook-pro.svg' : '/images/macbook-air.svg';
  }
  if (n.includes('16 pro')) return '/images/iphone-16-pro.svg';
  if (n.includes('16')) return '/images/iphone-16.svg';
  if (n.includes('15')) return '/images/iphone-15-pro.svg';
  return '/images/iphone-13-pro.svg';
}

const fmt = (usd) => {
  if (usd === null || usd === undefined) return 'TBA';
  if (state.currency === 'KHR') return `${Math.round(usd * state.rate).toLocaleString()} ៛`;
  return `$${Number(usd).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

const getFinalUsd = (p) => p.priceUsd === null ? null : Math.round(p.priceUsd * (1 - (p.discountPct || 0) / 100) * 100) / 100;

async function req(url, opt = {}) {
  const headers = { 'Content-Type': 'application/json', ...(state.token ? { Authorization: `Bearer ${state.token}` } : {}) };
  const res = await fetch(`${API}${url}`, { ...opt, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}

function toast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('opacity-0', 'translate-y-4', 'pointer-events-none');
  clearTimeout(window._t);
  window._t = setTimeout(() => el.classList.add('opacity-0', 'translate-y-4', 'pointer-events-none'), 3000);
}

async function initStore() {
  try {
    const s = await req('/settings');
    state.rate = Number(s.exchange_rate_khr || 4100);
    const rateEl = document.getElementById('topRate');
    if (rateEl) rateEl.textContent = `1 USD = ${state.rate.toLocaleString()} KHR`;
    if (state.token) {
      try { state.user = (await req('/auth/me')).user; } catch { state.token = ''; localStorage.removeItem('aps_token'); }
    }
    applyTranslations();
    renderAuthNav();
    await loadProducts();
    updateCartBadge();
  } catch (e) { toast(e.message); }
}

function applyTranslations() {
  const set = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };
  set('heroBadge', tr('heroBadge'));
  set('heroTitle', tr('heroTitle'));
  set('heroSub', tr('heroSub'));
  set('btnShopIphone', tr('shopIphone'));
  set('btnShopMacbook', tr('shopMacbook'));
  set('catalogTitle', tr('catalogTitle'));
  set('topShipNote', tr('freeShipNote'));
  set('bagHeader', tr('bagTitle'));
}

function renderAuthNav() {
  const box = document.getElementById('authNav');
  if (!box) return;
  if (state.user) {
    box.innerHTML = `
      ${state.user.role === 'ADMIN' ? '<a href="/admin.html" class="rounded-full bg-[#0071e3] px-3.5 py-1.5 text-xs font-semibold text-white hover:opacity-90 transition">Admin</a>' : ''}
      <span class="hidden sm:inline-block rounded-full bg-neutral-100 px-3 py-1.5 text-xs font-medium text-neutral-800">${state.user.fullName}</span>
      <button onclick="logout()" class="text-xs font-medium text-neutral-500 hover:text-black">${tr('signOut')}</button>`;
  } else {
    box.innerHTML = `<button onclick="openModal('authModal')" class="rounded-full bg-[#1d1d1f] px-4 py-1.5 text-xs font-semibold text-white hover:bg-black transition">${tr('signIn')}</button>`;
  }
}

async function loadProducts() {
  const qs = new URLSearchParams();
  if (state.category) qs.set('category', state.category);
  if (state.condition) qs.set('condition', state.condition);
  if (state.search) qs.set('search', state.search);
  let list = await req(`/products?${qs.toString()}`);
  if (state.sort === 'price_asc') list.sort((a, b) => (a.priceUsd ?? 99999) - (b.priceUsd ?? 99999));
  if (state.sort === 'price_desc') list.sort((a, b) => (b.priceUsd ?? -1) - (a.priceUsd ?? -1));
  state.products = list;
  renderProducts();
}

function renderProducts() {
  const grid = document.getElementById('productGrid');
  const countEl = document.getElementById('resultCount');
  if (countEl) countEl.textContent = `${state.products.length} items`;
  if (!grid) return;

  if (!state.products.length) {
    grid.innerHTML = `<div class="col-span-full rounded-3xl border border-neutral-200 bg-[#f5f5f7] py-16 text-center text-sm text-neutral-500">No Apple devices match your filter.</div>`;
    return;
  }

  grid.innerHTML = state.products.map((p) => {
    const soon = p.status === 'COMING_SOON';
    const fin = getFinalUsd(p);
    const img = getProductImage(p);
    return `
      <div class="group flex flex-col overflow-hidden rounded-[28px] border border-neutral-200/80 bg-white p-4 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_45px_rgba(0,0,0,0.08)]">
        <div onclick="openDetail('${p.id}')" class="relative mb-4 aspect-square cursor-pointer overflow-hidden rounded-[22px] bg-[#f5f5f7] p-3">
          <img src="${img}" alt="${p.name}" class="h-full w-full object-contain transition duration-500 group-hover:scale-105" />
          ${soon
            ? `<span class="absolute left-3 top-3 rounded-full bg-black/90 px-3 py-1 text-[10px] font-semibold tracking-wide text-white backdrop-blur">${tr('comingSoon')}</span>`
            : p.discountPct > 0
              ? `<span class="absolute left-3 top-3 rounded-full bg-[#0071e3] px-2.5 py-1 text-[10px] font-semibold text-white">-${p.discountPct}%</span>`
              : ''}
          ${!soon ? `<span class="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold text-neutral-700 shadow-sm">${p.condition.replace('_', ' ')}</span>` : ''}
        </div>

        <div class="px-1 flex-1 flex flex-col">
          <p class="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">${p.series}</p>
          <h3 onclick="openDetail('${p.id}')" class="mt-1 cursor-pointer text-base font-bold text-[#1d1d1f] group-hover:text-[#0071e3] transition">${p.name}</h3>
          <p class="mt-1 text-xs text-neutral-500">${p.color}${p.storage ? ' · ' + p.storage : ''}${p.ram ? ' · ' + p.ram : ''}</p>
          <p class="mt-2 line-clamp-2 text-xs leading-relaxed text-neutral-500">${state.lang === 'km' ? p.descriptionKm : p.descriptionEn}</p>

          <div class="mt-auto flex items-end justify-between pt-5">
            <div>
              ${soon
                ? `<p class="text-sm font-bold text-neutral-400">${tr('comingSoon')}</p>`
                : `<div class="flex items-baseline gap-1.5">
                     <span class="text-lg font-bold tracking-tight text-[#1d1d1f]">${fmt(fin)}</span>
                     ${p.discountPct > 0 ? `<span class="text-xs text-neutral-400 line-through">${fmt(p.priceUsd)}</span>` : ''}
                   </div>
                   <p class="text-[11px] font-medium ${p.stock > 0 ? 'text-emerald-600' : 'text-red-500'}">${p.stock > 0 ? `${p.stock} ${tr('inStock')}` : tr('outOfStock')}</p>`}
            </div>
            ${soon
              ? `<button onclick="openDetail('${p.id}')" class="rounded-full border border-neutral-300 px-3.5 py-2 text-xs font-semibold text-neutral-600 hover:bg-neutral-100">${tr('details')}</button>`
              : `<button ${p.stock === 0 ? 'disabled' : ''} onclick="addToCart('${p.id}')" class="rounded-full bg-[#0071e3] px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-[#0077ed] active:scale-95 transition disabled:bg-neutral-300">${tr('addToBag')}</button>`}
          </div>
        </div>
      </div>`;
  }).join('');
}

function openDetail(id) {
  const p = state.products.find((x) => x.id === id);
  if (!p) return;
  const soon = p.status === 'COMING_SOON';
  const fin = getFinalUsd(p);
  document.getElementById('detailBody').innerHTML = `
    <div class="grid gap-6 md:grid-cols-2 items-center">
      <div class="rounded-3xl bg-[#f5f5f7] p-6"><img src="${getProductImage(p)}" alt="${p.name}" class="mx-auto h-64 w-64 object-contain" /></div>
      <div>
        <span class="rounded-full bg-neutral-100 px-3 py-1 text-[11px] font-semibold uppercase text-neutral-500">${p.series}</span>
        <h2 class="mt-2 text-2xl font-bold text-[#1d1d1f]">${p.name}</h2>
        <p class="mt-2 text-sm leading-relaxed text-neutral-500">${state.lang === 'km' ? p.descriptionKm : p.descriptionEn}</p>
        <div class="mt-4 grid grid-cols-2 gap-2 rounded-2xl bg-[#f5f5f7] p-3.5 text-xs">
          <div><span class="text-neutral-400">Storage</span><p class="font-semibold">${p.storage || 'TBA'}</p></div>
          <div><span class="text-neutral-400">Memory</span><p class="font-semibold">${p.ram || 'TBA'}</p></div>
          <div><span class="text-neutral-400">Finish</span><p class="font-semibold">${p.color}</p></div>
          <div><span class="text-neutral-400">Condition</span><p class="font-semibold">${p.condition.replace('_',' ')}</p></div>
        </div>
        ${soon
          ? `<div class="mt-5 rounded-2xl bg-[#1d1d1f] p-4 text-xs text-neutral-300"><p class="font-bold text-white">${tr('comingSoon')}</p><p class="mt-1">Official specs and verified pricing will be announced once confirmed.</p></div>`
          : `<div class="mt-5 flex items-baseline justify-between">
               <div>
                 <p class="text-2xl font-bold text-[#1d1d1f]">${fmt(fin)}</p>
                 <p class="text-xs text-neutral-400">${state.currency === 'USD' ? Math.round(fin * state.rate).toLocaleString() + ' ៛' : '$' + fin.toFixed(2)}</p>
               </div>
               <button ${p.stock === 0 ? 'disabled' : ''} onclick="addToCart('${p.id}');closeModal('detailModal');" class="rounded-full bg-[#0071e3] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0077ed] disabled:bg-neutral-300">${tr('addToBag')}</button>
             </div>`}
      </div>
    </div>`;
  openModal('detailModal');
}

function addToCart(productId) {
  const p = state.products.find((x) => x.id === productId);
  if (!p || p.status !== 'ACTIVE' || p.stock <= 0) return;
  const ex = state.cart.find((c) => c.productId === productId);
  if (ex) {
    if (ex.quantity >= p.stock) return toast('Max stock reached');
    ex.quantity += 1;
  } else {
    state.cart.push({ productId: p.id, name: p.name, color: p.color, storage: p.storage, img: getProductImage(p), priceUsd: getFinalUsd(p), quantity: 1 });
  }
  saveCart();
  toast(`${p.name} added to bag`);
}

function changeQty(idx, delta) {
  state.cart[idx].quantity += delta;
  if (state.cart[idx].quantity <= 0) state.cart.splice(idx, 1);
  saveCart();
}

function saveCart() { localStorage.setItem('aps_cart', JSON.stringify(state.cart)); updateCartBadge(); renderCart(); }
function updateCartBadge() {
  const n = state.cart.reduce((s, i) => s + i.quantity, 0);
  const el = document.getElementById('cartBadge');
  if (el) { el.textContent = n; el.classList.toggle('hidden', n === 0); }
}

function renderCart() {
  const box = document.getElementById('cartItems');
  const sum = document.getElementById('cartSummary');
  const form = document.getElementById('checkoutForm');
  if (!box || !sum) return;
  if (!state.cart.length) {
    box.innerHTML = `<div class="rounded-2xl bg-[#f5f5f7] py-10 text-center text-sm text-neutral-500">${tr('emptyBag')}</div>`;
    sum.innerHTML = '';
    if (form) form.classList.add('hidden');
    return;
  }
  if (form) form.classList.remove('hidden');
  let sub = 0;
  box.innerHTML = state.cart.map((c, i) => {
    sub += c.priceUsd * c.quantity;
    return `
      <div class="flex items-center gap-3 rounded-2xl border border-neutral-200 p-3">
        <img src="${c.img || '/images/iphone-16-pro.svg'}" class="h-14 w-14 rounded-xl bg-[#f5f5f7] object-contain p-1" />
        <div class="flex-1 min-w-0">
          <p class="truncate text-sm font-semibold text-[#1d1d1f]">${c.name}</p>
          <p class="text-xs text-neutral-500">${c.color || ''} · ${fmt(c.priceUsd)}</p>
        </div>
        <div class="flex items-center gap-1.5">
          <button onclick="changeQty(${i},-1)" class="h-7 w-7 rounded-full border text-xs font-bold hover:bg-neutral-100">-</button>
          <span class="w-5 text-center text-xs font-bold">${c.quantity}</span>
          <button onclick="changeQty(${i},1)" class="h-7 w-7 rounded-full border text-xs font-bold hover:bg-neutral-100">+</button>
        </div>
      </div>`;
  }).join('');
  const fee = sub >= 500 ? 0 : 2.5;
  sum.innerHTML = `
    <div class="space-y-1.5 text-sm">
      <div class="flex justify-between text-neutral-600"><span>${tr('subtotal')}</span><span>${fmt(sub)}</span></div>
      <div class="flex justify-between text-neutral-600"><span>${tr('delivery')}</span><span class="${fee === 0 ? 'text-emerald-600 font-semibold' : ''}">${fee === 0 ? tr('free') : fmt(fee)}</span></div>
      <div class="flex justify-between border-t border-neutral-300 pt-2 text-base font-bold text-[#1d1d1f]"><span>${tr('total')}</span><span>${fmt(sub + fee)}</span></div>
    </div>`;
}

async function handleCheckout(e) {
  e.preventDefault();
  if (!state.user) { closeDrawer(); openModal('authModal'); return toast('Please sign in to place order'); }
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
    state.cart = []; saveCart(); f.reset(); closeDrawer(); await loadProducts();
    toast(`Order ${order.orderNumber} confirmed!`);
    alert(`Order Placed Successfully!\n\nOrder Number: ${order.orderNumber}\nOrder Status: ${order.status}\nPayment Status: ${order.paymentStatus}\n(Payment requires store verification before marking PAID)`);
  } catch (err) { toast(err.message); }
}

async function handleAuth(e, mode) {
  e.preventDefault();
  const f = e.target;
  try {
    const body = mode === 'login'
      ? { email: f.email.value, password: f.password.value }
      : { fullName: f.fullName.value, email: f.email.value, phone: f.phone.value, password: f.password.value };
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
    out.innerHTML = `
      <div class="rounded-2xl border border-neutral-200 bg-[#f5f5f7] p-4 text-sm space-y-1.5">
        <div class="flex justify-between items-center"><span class="font-bold text-[#1d1d1f]">${o.orderNumber}</span><span class="rounded-full bg-black px-2.5 py-0.5 text-[11px] font-semibold text-white">${o.status}</span></div>
        <p class="text-xs text-neutral-600">Payment: <b>${o.paymentStatus}</b> (${o.paymentMethod})</p>
        <p class="text-xs text-neutral-600">Items: ${o.items.map(i => `${i.productName} ×${i.quantity}`).join(', ')}</p>
        <p class="pt-1 text-base font-bold">${fmt(o.totalUsd)}</p>
      </div>`;
  } catch (err) { out.innerHTML = `<p class="text-sm text-red-600">${err.message}</p>`; }
}

function toggleLang() {
  state.lang = state.lang === 'en' ? 'km' : 'en';
  document.getElementById('langBtn').textContent = state.lang === 'en' ? 'ខ្មែរ' : 'EN';
  applyTranslations(); renderAuthNav(); renderProducts(); renderCart();
}
function toggleCurrency() {
  state.currency = state.currency === 'USD' ? 'KHR' : 'USD';
  document.getElementById('curBtn').textContent = state.currency;
  renderProducts(); renderCart();
}
function setCat(c) {
  state.category = c;
  document.querySelectorAll('.cat-pill').forEach((b) => {
    const active = b.dataset.cat === c;
    b.className = `cat-pill rounded-full px-4 py-2 text-xs font-semibold transition ${active ? 'bg-[#1d1d1f] text-white shadow-sm' : 'bg-[#f5f5f7] text-neutral-600 hover:bg-neutral-200'}`;
  });
  loadProducts();
}
function openModal(id) { document.getElementById(id).classList.remove('hidden'); }
function closeModal(id) { document.getElementById(id).classList.add('hidden'); }
function openDrawer() { renderCart(); document.getElementById('cartDrawer').classList.remove('hidden'); }
function closeDrawer() { document.getElementById('cartDrawer').classList.add('hidden'); }
function togglePw(id) { const el = document.getElementById(id); el.type = el.type === 'password' ? 'text' : 'password'; }