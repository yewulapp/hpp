(() => {
'use strict';
const CFG = window.HPP_CONFIG;
const $app = document.getElementById('app');

/* ============ util ============ */
const LS = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
  del(k) { try { localStorage.removeItem(k); } catch (e) {} }
};
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nf0 = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 0 });
const nf2 = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 2 });
const nf1 = new Intl.NumberFormat('id-ID', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const round2 = n => Math.round(n * 100) / 100;
const rp = n => (n < 0 ? '-' : '') + 'Rp' + nf0.format(Math.abs(Math.round(n)));
const rpu = n => 'Rp' + (n >= 100 ? nf0.format(Math.round(n)) : nf2.format(round2(n)));
const qtyf = n => nf2.format(+n);
const fmtDate = iso => {
  if (!iso) return '-';
  const d = new Date(iso);
  return isNaN(d) ? '-' : d.toLocaleString('id-ID', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
};
const num = v => { const n = parseFloat(String(v).replace(',', '.')); return isFinite(n) ? n : NaN; };

const ICONS = {
  home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  box: '<path d="M21 8l-9-5-9 5v8l9 5 9-5z"/><path d="M3 8l9 5 9-5"/><path d="M12 13v8"/>',
  calc: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8"/><path d="M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h.01M12 19h.01M16 19h.01"/>',
  book: '<path d="M2 4h7a3 3 0 013 3v14a2 2 0 00-2-2H2z"/><path d="M22 4h-7a3 3 0 00-3 3v14a2 2 0 012-2h8z"/>',
  chart: '<path d="M5 21V11M12 21V4M19 21v-7"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
  filter: '<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  trash: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M6 6l1 15h10l1-15"/><path d="M10 11v6M14 11v6"/>',
  save: '<path d="M5 3h11l4 4v14H5z"/><path d="M8 3v6h8V3"/><rect x="8" y="14" width="8" height="7"/>',
  back: '<path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/>',
  chev: '<path d="M9 6l6 6-6 6"/>',
  copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 012-2h10"/>',
  refresh: '<path d="M21 12a9 9 0 11-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
  table: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 4v16M15 4v16"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/>',
  up: '<path d="M7 17L17 7M8 7h9v9"/>',
  down: '<path d="M12 5v14M6 13l6 6 6-6"/>',
  equal: '<path d="M5 9h14M5 15h14"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
  logout: '<path d="M9 21H5V3h4"/><path d="M16 17l5-5-5-5M21 12H9"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  history: '<path d="M3 12a9 9 0 109-9 9 9 0 00-6.4 2.6L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/>',
  printer: '<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="9" rx="2"/><path d="M6 14h12v7H6z"/>',
  download: '<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/>',
  chef: '<path d="M6 14a4 4 0 112-7.5A4 4 0 0116 6a4 4 0 012 8v5H6z"/><path d="M6 17h12"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  bowl: '<path d="M3 12h18a9 9 0 01-18 0z"/><path d="M8 8c0-2 2-2 2-4M13 8c0-2 2-2 2-4"/>',
  cup: '<path d="M6 8h12l-1.5 13h-9z"/><path d="M5 8h14M10 3h4l1 5"/>',
  utensils: '<path d="M7 3v8M5 3v5a2 2 0 004 0V3M7 11v10M17 3c-2 2-3 5-3 8h3v10"/>',
  cookie: '<circle cx="12" cy="12" r="9"/><path d="M8 10h.01M14 8h.01M10 15h.01M15 14h.01"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  restore: '<path d="M3 12a9 9 0 109-9 9 9 0 00-6.4 2.6L3 8"/><path d="M3 3v5h5"/>'
};
const ic = (n, c = '') => `<svg class="ic ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ''}</svg>`;

const CATLABEL = { MINUMAN: 'Minuman', MAKANAN: 'Makanan', SNACK: 'Snack' };
const CATICON = { MINUMAN: 'cup', MAKANAN: 'utensils', SNACK: 'cookie' };
const UNITLABEL = { KG: 'KG', LITER: 'Liter', PCS: 'PCS' };
const USEUNIT = { KG: 'GR', LITER: 'ML', PCS: 'PCS' };
const FACTOR = { KG: 1000, LITER: 1000, PCS: 1 };

/* ============ state ============ */
const S = {
  token: LS.get('hpp_token'), user: null, settings: {}, products: [], recipes: [], details: [], recent: [],
  ui: {
    produk: { q: '', st: 'ACTIVE', page: 1 },
    resep: { q: '', f: 'ALL', page: 1 },
    laporan: { tab: 'produk' },
    pmode: 'single'
  },
  deleted: [], loginMsg: ''
};
let calc = null;
let bulkRows = [];

const ACT = {}, IN = {}, FORM = {};
const prodById = id => S.products.find(p => p.product_id === id);
const recById = id => S.recipes.find(r => r.recipe_id === id) || S.deleted.find(r => r.recipe_id === id);
const isAdmin = () => S.user && S.user.role === 'ADMIN';

/* ============ api ============ */
async function api(action, body = {}) {
  let res;
  try {
    res = await fetch(CFG.API_URL, {
      method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(Object.assign({ action, token: S.token }, body))
    });
  } catch (e) { const er = new Error('Tidak ada koneksi internet'); er.code = 'NET'; throw er; }
  let j;
  try { j = await res.json(); } catch (e) { const er = new Error('Respons server tidak valid. Periksa URL Web app di config.js'); er.code = 'BAD'; throw er; }
  if (!j.ok) {
    const er = new Error(j.error || 'Terjadi kesalahan'); er.code = j.code || 'ERR';
    if (j.code === 'AUTH' && action !== 'login') authLost(j.error);
    throw er;
  }
  return j.data;
}
function authLost(msg) {
  S.token = null; S.user = null; LS.del('hpp_token'); LS.del('hpp_cache');
  S.loginMsg = msg || 'Sesi berakhir, silakan login lagi';
  location.replace('#/login'); route();
}
function applyBoot(d) {
  S.user = d.user; S.settings = d.settings || {}; S.products = d.products || [];
  S.recipes = d.recipes || []; S.details = d.recipe_details || []; S.recent = d.recent_price_changes || [];
}
async function refresh() {
  const d = await api('bootstrap');
  applyBoot(d);
  LS.set('hpp_cache', JSON.stringify(d));
  return d;
}

/* ============ ui helpers ============ */
let toastT;
function toast(msg, err) {
  const t = document.getElementById('toast');
  t.innerHTML = `<div class="${err ? 'err' : ''}">${esc(msg)}</div>`;
  clearTimeout(toastT); toastT = setTimeout(() => { t.innerHTML = ''; }, err ? 4500 : 2400);
}
function sheet(html) {
  const root = document.getElementById('sheet-root');
  root.innerHTML = `<div class="sbd" data-act="sheetbd"><div class="sheet" role="dialog"><div class="grab"></div>${html}</div></div>`;
}
function closeSheet() { document.getElementById('sheet-root').innerHTML = ''; }
function confirmBox(title, text, okLabel, danger) {
  return new Promise(res => {
    sheet(`<h3>${esc(title)}</h3><p class="sub" style="margin-bottom:16px">${esc(text)}</p>
      <div class="btns"><button class="btn" data-act="cf-no">Batal</button><button class="btn ${danger ? 'danger' : 'primary'}" data-act="cf-yes">${esc(okLabel)}</button></div>`);
    ACT['cf-no'] = () => { closeSheet(); res(false); };
    ACT['cf-yes'] = () => { closeSheet(); res(true); };
  });
}
function errorBox(title, text) {
  sheet(`<h3>${esc(title)}</h3><div class="alert">${esc(text)}</div><button class="btn primary block" data-act="close">Mengerti</button>`);
}
async function busy(btn, fn) {
  if (btn) btn.disabled = true;
  try { return await fn(); } finally { if (btn) btn.disabled = false; }
}
function pagerHtml(total, page, per, act) {
  const pages = Math.max(1, Math.ceil(total / per));
  const from = total ? (page - 1) * per + 1 : 0, to = Math.min(total, page * per);
  const nums = [];
  for (let i = 1; i <= pages; i++) if (i === 1 || i === pages || Math.abs(i - page) <= 1) nums.push(i);
  const out = []; let prev = 0;
  nums.forEach(n => { if (n - prev > 1) out.push('…'); out.push(n); prev = n; });
  return `<div class="pager"><span class="info">Menampilkan ${from} – ${to} dari ${total}</span>
    <div class="pages"><button data-act="${act}" data-p="${page - 1}" ${page <= 1 ? 'disabled' : ''} aria-label="Sebelumnya">‹</button>
    ${out.map(n => n === '…' ? '<span>…</span>' : `<button class="${n === page ? 'on' : ''}" data-act="${act}" data-p="${n}">${n}</button>`).join('')}
    <button data-act="${act}" data-p="${page + 1}" ${page >= pages ? 'disabled' : ''} aria-label="Berikutnya">›</button></div></div>`;
}
function navHtml(active) {
  const items = [['dashboard', 'home', 'Dashboard'], ['produk', 'box', 'Produk'], ['kalkulator', 'calc', 'Kalkulator HPP'], ['resep', 'book', 'Buku Resep'], ['laporan', 'chart', 'Laporan']];
  return `<nav class="nav">${items.map(([k, i, l]) => `<a href="#/${k}" class="${active === k ? 'on' : ''}">${ic(i)}<span>${l}</span></a>`).join('')}</nav>`;
}
function shell(inner, o = {}) {
  const left = o.back ? `<button class="ibtn" data-act="back" aria-label="Kembali">${ic('back')}</button>` : `<span class="logo">${ic('calc')}</span>`;
  const userBtn = o.noUser ? '' : `<a class="ibtn" href="#/menu" aria-label="Menu akun">${ic('user')}</a>`;
  $app.innerHTML = `<header class="top"><div class="credit">${esc(CFG.CREDIT)}</div>
    <div class="bar">${left}<h1>${esc(o.title || CFG.APP_NAME)}</h1><div class="bar-r">${o.right || ''}${userBtn}</div></div></header>
    ${navigator.onLine === false ? '<div class="offline">Offline – menampilkan data terakhir</div>' : ''}
    <main class="${o.nav === false ? 'nonav' : ''}">${inner}</main>${o.nav === false ? '' : navHtml(o.active)}`;
  window.scrollTo(0, 0);
}
const empty = (icon, text) => `<div class="empty">${ic(icon)}<div>${esc(text)}</div></div>`;

/* ============ domain helpers ============ */
function unitPrice(qty, unit, price) {
  const q = num(qty), p = num(price);
  if (!(q > 0) || !FACTOR[unit] || !(p >= 0)) return null;
  return p / (q * FACTOR[unit]);
}
function suggest(total, target) {
  const step = +S.settings.rounding_selling_price || 0;
  let s = target > 0 ? (total * 100) / target : 0;
  if (step > 0) s = Math.ceil(Math.round((s / step) * 1e6) / 1e6) * step;
  return round2(s);
}
function hppState(r) { const c = +r.hpp_change || 0; return c > 0 ? 'up' : c < 0 ? 'down' : 'same'; }
function deltaBadge(r) {
  const prev = r.previous_total_hpp;
  if (prev === '' || prev == null) return `<span class="badge new">Baru</span>`;
  const ch = +r.hpp_change || 0, p = +prev || 0, pct = p > 0 ? Math.abs(ch) / p * 100 : 0;
  if (ch > 0) return `<span class="badge up">${ic('up')} +${rp(ch)} (+${nf1.format(pct)}%)</span>`;
  if (ch < 0) return `<span class="badge down">${ic('down')} -${rp(-ch)} (-${nf1.format(pct)}%)</span>`;
  return `<span class="badge same">${ic('equal')} Tidak Berubah</span>`;
}
const catChip = c => `<span class="cat">${ic(CATICON[c] || 'cup')} ${esc(CATLABEL[c] || c)}</span>`;
const infoBtn = () => `<button type="button" class="info-btn" data-act="fcinfo" aria-label="Apa itu food cost?">${ic('info')}</button>`;
ACT.fcinfo = () => sheet(`<h3>Apa itu Food Cost?</h3>
  <p style="margin-bottom:10px"><b>Food cost</b> = HPP ÷ harga jual × 100%. Artinya: dari setiap Rp100 yang dibayar pelanggan, berapa rupiah yang habis untuk bahan.</p>
  <p style="margin-bottom:10px"><b>Target food cost</b> adalah batas persen yang kamu inginkan. Aplikasi memakainya untuk menyarankan harga jual:<br><b>harga jual = HPP ÷ target</b></p>
  <div class="calcbox"><div class="bd">Contoh: HPP Rp8.175, target 30%<br>8.175 ÷ 0,30 = <b>Rp27.250</b> (sekitar 3,3× HPP)</div></div>
  <table class="tbl" style="margin-bottom:12px"><thead><tr><th>Target food cost</th><th>Harga jual kira-kira</th></tr></thead><tbody>
  <tr><td>50%</td><td>2× HPP</td></tr><tr><td>40%</td><td>2,5× HPP</td></tr><tr><td>33%</td><td>3× HPP</td></tr><tr><td>30%</td><td>3,3× HPP</td></tr><tr><td>25%</td><td>4× HPP</td></tr></tbody></table>
  <p style="margin-bottom:10px"><b>Rumus "harga jual 2× HPP"</b> sama dengan food cost 50%. Bahan memang tertutup, tapi sisa 50% harus menutup gaji, sewa, listrik, gas, biaya aplikasi, dan promo. Karena itu banyak usaha memakai 3× HPP atau lebih.</p>
  <p style="margin-bottom:10px">Patokan umum: makanan sekitar 30–35%, minuman sekitar 20–30%. Ini hanya panduan, sesuaikan dengan biaya usahamu.</p>
  <p class="sub" style="margin-bottom:14px">Angka food cost berwarna merah berarti lebih tinggi dari target.</p>
  <button class="btn primary block" data-act="close">Mengerti</button>`);
const detailsOf = id => S.details.filter(d => d.recipe_id === id).sort((a, b) => a.sort_order - b.sort_order);

/* ============ router ============ */
const SOFT = ['dashboard', 'produk', 'resep', 'laporan'];
function route() {
  closeSheet();
  if (location.hash.replace(/^#\/?/, '').split('/')[0] === 'cepat') return viewQuick();
  if (!S.token || !S.user) return viewLogin();
  const h = location.hash.replace(/^#\/?/, '');
  const [r, a, b] = (h || 'dashboard').split('/');
  const adminOnly = () => { if (!isAdmin()) { toast('Hanya ADMIN yang boleh membuka halaman ini', true); location.replace('#/dashboard'); return true; } };
  switch (r) {
    case 'dashboard': return viewDashboard();
    case 'produk':
      if (a === 'baru') { if (adminOnly()) return; return viewProdukForm(null); }
      if (a === 'edit') { if (adminOnly()) return; return viewProdukForm(b); }
      return viewProduk();
    case 'kalkulator': return viewKalkulator(a === 'edit' ? b : null);
    case 'resep': return a ? viewResepDetail(a) : viewResep();
    case 'laporan': return viewLaporan();
    case 'menu': return viewMenu();
    case 'users': if (adminOnly()) return; return viewUsers();
    case 'pengaturan': if (adminOnly()) return; return viewSettings();
    case 'password': return viewPassword();
    case 'login': location.replace('#/dashboard'); return;
    default: location.replace('#/dashboard');
  }
}

/* ============ login ============ */
function viewLogin() {
  const msg = S.loginMsg;
  $app.innerHTML = `<div class="login"><div class="credit solo">${esc(CFG.CREDIT)}</div>
    <div class="login-card"><div class="logo big">${ic('calc')}</div><h1>${esc(CFG.APP_NAME)}</h1>
    <p class="sub">Masuk untuk mengelola produk dan resep</p>
    ${msg ? `<div class="alert">${esc(msg)}</div>` : ''}
    <form data-form="login"><label>Username<input name="username" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" required value="${esc(LS.get('hpp_last_user') || '')}"></label>
    <label>Password<div class="pw"><input name="password" type="password" autocomplete="current-password" required><button type="button" class="eye" data-act="togglepw" aria-label="Tampilkan password">${ic('eye')}</button></div></label>
    <div class="alert" id="lerr" style="display:none"></div>
    <button class="btn primary block" type="submit">Masuk</button></form>
    <div class="or"><span>atau</span></div>
    <a class="btn block" href="#/cepat">${ic('calc')} Kalkulator HPP Cepat</a>
    <p class="sub" style="text-align:center;font-size:12px;margin-top:6px">Tanpa login · tidak menyimpan data</p>
    <p class="hint">${ic('lock')}<span>Perangkat ini akan diingat setelah login, jadi kamu tidak perlu masuk berulang kali.</span></p></div></div>`;
}
FORM.login = async f => {
  const btn = $('button[type=submit]', f), err = $('#lerr');
  err.style.display = 'none';
  await busy(btn, async () => {
    try {
      const username = f.username.value.trim().toLowerCase();
      const d = await api('login', { username, password: f.password.value, token: null });
      S.loginMsg = ''; S.token = d.token; LS.set('hpp_token', d.token); LS.set('hpp_last_user', username);
      S.user = d.user;
      await refresh();
      location.replace('#/dashboard'); route();
    } catch (e) { err.textContent = e.message; err.style.display = 'block'; }
  });
};
ACT.togglepw = t => { const i = $('input', t.parentElement); i.type = i.type === 'password' ? 'text' : 'password'; };

/* ============ dashboard ============ */
const stat = (icon, label, val, cls = '', act = '') =>
  `<${act ? 'button' : 'div'} class="stat ${cls}" ${act}><span class="bub">${ic(icon)}</span><span><small>${label}</small><b>${val}</b></span></${act ? 'button' : 'div'}>`;
function viewDashboard() {
  const R = S.recipes, act = S.products.filter(p => p.status === 'ACTIVE').length;
  const cnt = c => R.filter(r => r.recipe_category === c).length;
  const up = R.filter(r => hppState(r) === 'up').length, down = R.filter(r => hppState(r) === 'down').length;
  shell(`<section class="hello"><h2>Halo, ${esc(S.user.display_name)}</h2><p>Ringkasan produk dan HPP resepmu.</p></section>
    <div class="stats">${stat('box', 'Produk aktif', act)}${stat('chef', 'Total resep', R.length)}
    ${stat('cup', 'Minuman', cnt('MINUMAN'))}${stat('utensils', 'Makanan', cnt('MAKANAN'))}
    ${stat('cookie', 'Snack', cnt('SNACK'))}${stat('equal', 'Tidak berubah', R.length - up - down, 'same', 'data-act="gof" data-f="same"')}
    ${stat('up', 'HPP naik', up, 'up', 'data-act="gof" data-f="up"')}${stat('down', 'HPP turun', down, 'down', 'data-act="gof" data-f="down"')}</div>
    <div class="card"><div class="card-h">${ic('history')}<span class="grow">Perubahan harga terakhir</span></div>
    ${S.recent.length ? `<div class="hist">${S.recent.slice(0, 6).map(h => `<div class="h"><div><b>${esc(h.product_name_snapshot)}</b><br><small>${fmtDate(h.changed_at)} · ${esc(h.changed_by || '')}</small></div>
      <div style="text-align:right">${h.old_purchase_price === '' ? '<small>Produk baru</small>' : `<small>${rp(h.old_purchase_price)} →</small>`}<br><b>${rp(h.new_purchase_price)}</b></div></div>`).join('')}</div>`
      : empty('history', 'Belum ada perubahan harga')}</div>
    <div class="btns"><a class="btn primary" href="#/kalkulator">${ic('calc')} Hitung HPP</a>${isAdmin() ? `<a class="btn" href="#/produk/baru">${ic('plus')} Input Produk</a>` : ''}</div>`,
    { title: 'Dashboard', active: 'dashboard' });
}
ACT.gof = t => { S.ui.resep.f = t.dataset.f; S.ui.resep.page = 1; location.hash = '#/resep'; };

/* ============ produk ============ */
function viewProduk() {
  const u = S.ui.produk;
  shell(`<div class="tools"><label class="search">${ic('search')}<input data-in="pq" placeholder="Cari nama produk..." value="${esc(u.q)}"></label></div>
    <div class="chips-row">${[['ACTIVE', 'Aktif'], ['INACTIVE', 'Nonaktif'], ['ALL', 'Semua']].map(([k, l]) => `<button class="chip-b ${u.st === k ? 'on' : ''}" data-act="pst" data-v="${k}">${l}</button>`).join('')}</div>
    <div id="plist"></div>`,
    { title: 'Produk', active: 'produk', right: isAdmin() ? `<a class="btn-top" href="#/produk/baru">${ic('plus')} Produk</a>` : '' });
  drawProduk();
}
function drawProduk() {
  const u = S.ui.produk, q = u.q.trim().toLowerCase(), per = 15;
  const rows = S.products.filter(p => (u.st === 'ALL' || p.status === u.st) && (!q || p.product_name.toLowerCase().includes(q)))
    .sort((a, b) => a.product_name.localeCompare(b.product_name));
  const pages = Math.max(1, Math.ceil(rows.length / per)); if (u.page > pages) u.page = pages;
  const slice = rows.slice((u.page - 1) * per, u.page * per);
  $('#plist').innerHTML = slice.length ? slice.map(p => `<button class="pitem" data-act="pview" data-id="${esc(p.product_id)}">
    <div class="m"><b>${esc(p.product_name)}</b><small>${qtyf(p.purchase_qty)} ${UNITLABEL[p.purchase_unit] || p.purchase_unit} · ${rp(p.purchase_price)}</small></div>
    <div class="r"><b>${rpu(+p.price_per_usage_unit)}/${p.usage_unit}</b><br>${p.status === 'ACTIVE' ? '<span class="tag">Aktif</span>' : '<span class="tag off">Nonaktif</span>'}</div></button>`).join('') + pagerHtml(rows.length, u.page, per, 'ppage')
    : empty('box', q ? 'Produk tidak ditemukan' : 'Belum ada produk');
}
IN.pq = t => { S.ui.produk.q = t.value; S.ui.produk.page = 1; drawProduk(); };
ACT.pst = t => { S.ui.produk.st = t.dataset.v; S.ui.produk.page = 1; viewProduk(); };
ACT.ppage = t => { S.ui.produk.page = +t.dataset.p; drawProduk(); };
ACT.pview = async t => {
  const p = prodById(t.dataset.id); if (!p) return;
  sheet(`<h3>${esc(p.product_name)}</h3>
    <div class="kvs" style="margin-bottom:12px"><div><span>Pembelian</span><b>${qtyf(p.purchase_qty)} ${UNITLABEL[p.purchase_unit]}</b></div>
    <div><span>Harga beli</span><b>${rp(p.purchase_price)}</b></div>
    <div><span>Harga satuan HPP</span><b>${rpu(+p.price_per_usage_unit)} per ${p.usage_unit}</b></div>
    <div><span>Status</span><b>${p.status === 'ACTIVE' ? 'Aktif' : 'Nonaktif'}</b></div></div>
    <h3 style="font-size:15px">Riwayat harga</h3><div class="hist" id="phist"><small class="sub">Memuat…</small></div>
    ${isAdmin() ? `<a class="btn primary block" style="margin-top:14px" href="#/produk/edit/${esc(p.product_id)}">${ic('edit')} Edit / Update harga</a>` : ''}`);
  try {
    const rows = await api('listPriceHistory', { product_id: p.product_id, limit: 20 });
    const el = $('#phist'); if (!el) return;
    el.innerHTML = rows.length ? rows.map(h => `<div class="h"><div><small>${fmtDate(h.changed_at)}</small><br><small>oleh ${esc(h.changed_by || '-')}${h.affected_recipes ? ` · ${h.affected_recipes} resep terdampak` : ''}</small></div>
      <div style="text-align:right">${h.old_purchase_price === '' ? '<small>Produk baru</small>' : `<small>${rp(h.old_purchase_price)} →</small>`}<br><b>${rp(h.new_purchase_price)}</b></div></div>`).join('') : '<small class="sub">Belum ada riwayat</small>';
  } catch (e) { const el = $('#phist'); if (el) el.innerHTML = `<small class="sub">${esc(e.message)}</small>`; }
};

function viewProdukForm(id) {
  const p = id ? prodById(id) : null;
  if (id && !p) { toast('Produk tidak ditemukan', true); location.replace('#/produk'); return; }
  const mode = p ? 'single' : S.ui.pmode;
  const tabs = p ? '' : `<div class="seg"><button class="${mode === 'single' ? 'on' : ''}" data-act="pmode" data-v="single">${ic('layers')} Masukkan Bijian</button>
    <button class="${mode === 'bulk' ? 'on' : ''}" data-act="pmode" data-v="bulk">${ic('table')} Masukkan Massal</button></div>`;
  let body;
  if (mode === 'single') {
    body = `<form data-form="product" data-in="pf" data-id="${p ? esc(p.product_id) : ''}">
      <div class="card"><div class="card-h">${ic('box')}<span class="grow">${p ? 'Edit Produk' : 'Input Produk (Satu per Satu)'}</span></div>
      <label>Nama Produk <span class="req">*</span><input name="pname" placeholder="Contoh: Fresh Milk" required value="${p ? esc(p.product_name) : ''}"></label>
      <div class="row2"><label>Jumlah Beli <span class="req">*</span><input name="qty" type="number" step="any" min="0" inputmode="decimal" placeholder="Contoh: 1" required value="${p ? esc(p.purchase_qty) : ''}"></label>
      <label>Satuan Beli <span class="req">*</span><select name="unit" required><option value="">Pilih Satuan</option>
      ${['KG', 'LITER', 'PCS'].map(u => `<option value="${u}" ${p && p.purchase_unit === u ? 'selected' : ''}>${UNITLABEL[u]}</option>`).join('')}</select></label></div>
      <div class="qchips">${['KG', 'LITER', 'PCS'].map(u => `<button type="button" data-act="unit" data-u="${u}">${UNITLABEL[u]}</button>`).join('')}</div>
      <label>Harga Beli (Total) <span class="req">*</span><div class="pre"><span>Rp</span><input name="price" type="number" step="any" min="0" inputmode="decimal" placeholder="Contoh: 24000" required value="${p ? esc(p.purchase_price) : ''}"></div></label>
      <div class="calcbox"><div class="hd">${ic('calc')} Harga Satuan HPP (Otomatis)</div><div class="bd">
        <div class="big"><span id="pf-l">Harga per –</span><b id="pf-v">Rp0</b></div>
        <p class="i">${ic('info')}<span>Dihitung otomatis sesuai satuan:</span></p>
        <ul><li>KG → harga per GR (1 KG = 1.000 GR)</li><li>Liter → harga per ML (1 Liter = 1.000 ML)</li><li>PCS → harga per PCS</li></ul></div></div>
      ${p ? `<label>Catatan perubahan harga <small>(opsional)</small><input name="note" placeholder="Contoh: harga naik dari supplier"></label>` : ''}
      <div class="switch"><span>Status Produk</span><span class="tg"><input type="checkbox" name="active" ${!p || p.status === 'ACTIVE' ? 'checked' : ''}><span id="pf-st">${!p || p.status === 'ACTIVE' ? 'Aktif' : 'Nonaktif'}</span></span></div>
      <div class="alert" id="perr" style="display:none"></div>
      <button class="btn primary block" type="submit">${ic('save')} Simpan Produk</button></div></form>`;
  } else {
    if (!bulkRows.length) bulkRows = [{}, {}, {}];
    body = `<div class="card"><div class="card-h">${ic('table')}<span class="grow">Input Produk Massal</span></div>
      <div id="brows">${bulkRows.map((r, i) => bulkRowHtml(r, i)).join('')}</div>
      <button class="addb" data-act="badd">${ic('plus')} Tambah Baris</button>
      <button class="btn block" style="margin-top:10px" data-act="bpaste">${ic('copy')} Tempel dari Excel / Spreadsheet</button>
      <p class="hint">${ic('info')}<span>Baris kosong diabaikan. Jika ada satu baris yang salah, tidak ada yang disimpan.</span></p></div>
      <button class="btn primary block" data-act="bsave">${ic('save')} Simpan Semua</button>`;
  }
  shell(tabs + body, { title: p ? 'Edit Produk' : 'Input Produk', back: true, nav: false, noUser: true });
  if (mode === 'single') IN.pf($('form[data-form=product]'));
}
ACT.pmode = t => { if (S.ui.pmode === 'bulk') bulkRows = collectBulk(true); S.ui.pmode = t.dataset.v; viewProdukForm(null); };
ACT.unit = t => { const f = t.closest('form'); f.unit.value = t.dataset.u; IN.pf(f); };
IN.pf = f => {
  if (!f || !f.unit) return;
  const u = f.unit.value, up = unitPrice(f.qty.value, u, f.price.value);
  $('#pf-l', f).textContent = u ? `Harga per ${USEUNIT[u]}` : 'Harga per –';
  $('#pf-v', f).textContent = up == null ? 'Rp0' : rpu(up);
  $('#pf-st', f).textContent = f.active.checked ? 'Aktif' : 'Nonaktif';
  $$('.qchips button', f).forEach(b => b.classList.toggle('on', b.dataset.u === u));
};
FORM.product = async f => {
  const err = $('#perr'); err.style.display = 'none';
  const prod = {
    product_id: f.dataset.id || undefined, product_name: f.pname.value.trim(), purchase_qty: num(f.qty.value),
    purchase_unit: f.unit.value, purchase_price: num(f.price.value), status: f.active.checked ? 'ACTIVE' : 'INACTIVE',
    change_note: f.note ? f.note.value.trim() : ''
  };
  await busy($('button[type=submit]', f), async () => {
    try {
      await api('saveProduct', { product: prod });
      await refresh(); toast('Produk disimpan'); location.replace('#/produk'); route();
    } catch (e) { err.textContent = e.message; err.style.display = 'block'; err.scrollIntoView({ block: 'center' }); }
  });
};
function bulkRowHtml(r, i) {
  return `<div class="brow" data-i="${i}" data-in="brow"><div class="top2"><input name="n" placeholder="Nama produk" value="${esc(r.n || '')}"><button class="ibtn danger" data-act="bdel" data-i="${i}" aria-label="Hapus baris">${ic('trash')}</button></div>
    <div class="g3"><input name="q" type="number" step="any" min="0" inputmode="decimal" placeholder="Jumlah" value="${esc(r.q || '')}">
    <select name="u"><option value="">Satuan</option>${['KG', 'LITER', 'PCS'].map(u => `<option value="${u}" ${r.u === u ? 'selected' : ''}>${UNITLABEL[u]}</option>`).join('')}</select>
    <input name="p" type="number" step="any" min="0" inputmode="decimal" placeholder="Harga total (Rp)" value="${esc(r.p || '')}"></div><small class="bu"></small></div>`;
}
IN.brow = t => {
  const up = unitPrice($('[name=q]', t).value, $('[name=u]', t).value, $('[name=p]', t).value);
  $('.bu', t).textContent = up == null ? '' : `${rpu(up)} per ${USEUNIT[$('[name=u]', t).value]}`;
};
function collectBulk(keepEmpty) {
  const rows = $$('.brow').map(el => ({ n: $('[name=n]', el).value, q: $('[name=q]', el).value, u: $('[name=u]', el).value, p: $('[name=p]', el).value }));
  return keepEmpty ? rows : rows.filter(r => r.n.trim() || r.q || r.u || r.p);
}
function redrawBulk() { $('#brows').innerHTML = bulkRows.map((r, i) => bulkRowHtml(r, i)).join(''); $$('.brow').forEach(IN.brow); }
ACT.badd = () => { bulkRows = collectBulk(true); bulkRows.push({}); redrawBulk(); const l = $$('.brow').pop(); $('[name=n]', l).focus(); };
ACT.bdel = t => { bulkRows = collectBulk(true); bulkRows.splice(+t.dataset.i, 1); if (!bulkRows.length) bulkRows = [{}]; redrawBulk(); };
ACT.bpaste = () => {
  sheet(`<h3>Tempel dari Excel</h3><p class="sub" style="margin-bottom:8px">Satu produk per baris dengan urutan: <b>nama, jumlah, satuan, harga</b> (dipisah tab, titik koma, atau koma).</p>
    <textarea id="bpt" rows="7" placeholder="Fresh Milk\t1\tLiter\t24000&#10;Gula Pasir\t5\tKG\t75000"></textarea>
    <div class="btns" style="margin-top:12px"><button class="btn" data-act="close">Batal</button><button class="btn primary" data-act="bpgo">Masukkan</button></div>`);
};
ACT.bpgo = () => {
  const lines = $('#bpt').value.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  const um = { kg: 'KG', kilo: 'KG', l: 'LITER', lt: 'LITER', liter: 'LITER', pcs: 'PCS', pc: 'PCS', biji: 'PCS' };
  const add = lines.map(l => {
    const c = (l.includes('\t') ? l.split('\t') : l.includes(';') ? l.split(';') : l.split(',')).map(x => x.trim());
    return { n: c[0] || '', q: String(num(c[1]) || ''), u: um[(c[2] || '').toLowerCase()] || '', p: String(num((c[3] || '').replace(/[^\d.,]/g, '').replace(/\.(?=\d{3}\b)/g, '')) || '') };
  });
  if (!add.length) return toast('Tidak ada data', true);
  bulkRows = collectBulk(false).concat(add); closeSheet(); viewProdukForm(null);
};
ACT.bsave = async t => {
  const rows = collectBulk(false);
  if (!rows.length) return toast('Isi minimal satu baris', true);
  const products = rows.map(r => ({ product_name: r.n.trim(), purchase_qty: num(r.q), purchase_unit: r.u, purchase_price: num(r.p) }));
  await busy(t, async () => {
    try {
      const d = await api('saveProducts', { products });
      bulkRows = []; await refresh();
      toast(`${d.products.length} produk disimpan` + (d.recalculated_recipes ? `, ${d.recalculated_recipes} resep dihitung ulang` : ''));
      location.replace('#/produk'); route();
    } catch (e) { errorBox('Data belum bisa disimpan', e.message); }
  });
};

/* ============ kalkulator ============ */
function newCalc() { return { id: null, name: '', cat: '', price: '', extra: '', target: +S.settings.default_target_food_cost_pct || 30, lines: [] }; }
function calcTotals() {
  let sum = 0;
  const costs = calc.lines.map(l => {
    const p = prodById(l.product_id), q = num(l.qty);
    const c = p && q > 0 ? round2(q * +p.price_per_usage_unit) : 0; sum += c; return c;
  });
  const extra = num(calc.extra) || 0, total = round2(sum + extra), price = num(calc.price) || 0, target = num(calc.target) || 0;
  return { costs, total, price, target, fc: price > 0 ? round2(total / price * 100) : null, sug: target > 0 ? suggest(total, target) : 0 };
}
function viewKalkulator(id) {
  if (id) {
    if (!calc || calc.id !== id) {
      const r = recById(id);
      if (!r) { toast('Resep tidak ditemukan', true); location.replace('#/resep'); return; }
      calc = { id, name: r.recipe_name, cat: r.recipe_category, price: r.selling_price || '', extra: r.additional_cost || '',
        target: +r.target_food_cost_pct || +S.settings.default_target_food_cost_pct || 30,
        lines: detailsOf(id).map(d => ({ product_id: d.product_id, qty: d.quantity })) };
    }
  } else if (!calc || calc.id) calc = newCalc();
  const rowsHtml = calc.lines.map((l, i) => {
    const p = prodById(l.product_id) || { product_name: '(produk hilang)', price_per_usage_unit: 0, usage_unit: '' };
    return `<div class="line"><span class="no">${i + 1}.</span><div class="nm"><b>${esc(p.product_name)}</b><small>${rpu(+p.price_per_usage_unit)}/${p.usage_unit}</small></div>
      <div class="qty"><input type="number" step="any" min="0" inputmode="decimal" value="${esc(l.qty)}" data-in="cl" data-i="${i}" aria-label="Takaran ${esc(p.product_name)}"><span class="u">${p.usage_unit}</span></div>
      <b class="cost" id="lc${i}">Rp0</b><button class="ibtn danger" data-act="cdel" data-i="${i}" aria-label="Hapus bahan">${ic('trash')}</button></div>`;
  }).join('');
  shell(`<div class="card"><div class="row2" style="grid-template-columns:1.5fr 1fr">
      <label>Nama Menu / Resep <span class="req">*</span><input data-in="cn" placeholder="Contoh: Brown Sugar Coffee" value="${esc(calc.name)}"></label>
      <label>Harga Jual<div class="pre"><span>Rp</span><input data-in="cp" type="number" step="any" min="0" inputmode="decimal" value="${esc(calc.price)}"></div></label></div>
      <div style="font-weight:600">Kategori <span class="req">*</span></div>
      <div class="catpick">${Object.keys(CATLABEL).map(c => `<button class="${calc.cat === c ? 'on' : ''}" data-act="ccat" data-c="${c}">${ic(CATICON[c])} ${CATLABEL[c]}</button>`).join('')}</div></div>
    <div class="card"><div class="card-h">${ic('bowl')}<span class="grow">Komposisi Resep</span><button class="btn sm" data-act="cadd">${ic('plus')} Tambah Bahan</button></div>
      ${calc.lines.length ? `<div class="lines"><div class="lh"><span>No.</span><span>Nama Bahan</span><span>Takaran</span><span style="text-align:right">HPP</span><span></span></div>${rowsHtml}</div>` : empty('bowl', 'Belum ada bahan. Tekan Tambah Bahan.')}
      ${calc.lines.length ? `<button class="addb" data-act="cadd">${ic('plus')} Tambah Bahan</button>` : ''}
      <label style="margin-top:12px">Biaya tambahan <small>(packaging, topping, dll.)</small><div class="pre"><span>Rp</span><input data-in="ce" type="number" step="any" min="0" inputmode="decimal" value="${esc(calc.extra)}" placeholder="0"></div></label></div>
    <div class="card"><div class="sum"><div class="l"><div class="t">${ic('chart')} Ringkasan HPP</div>
      <div class="kv"><span>Total HPP / Porsi</span><b id="s-tot" style="color:var(--p700)">Rp0</b></div>
      <div class="kv"><span>Harga Jual</span><b id="s-price">Rp0</b></div>
      <div class="fc" id="s-fc"><span>Food Cost</span><b>–</b></div></div>
      <div class="rr"><div class="t">${ic('target')} Target Food Cost${infoBtn()}</div><div class="inl"><input data-in="ct" type="number" step="any" min="1" max="100" inputmode="decimal" value="${esc(calc.target)}"><span>%</span></div>
      <div class="sub" style="font-weight:600;margin:4px 0">Saran Harga Jual</div><div class="suggest" id="s-sug">Rp0</div></div></div></div>
    <div class="btns"><button class="btn" data-act="creset">${ic('refresh')} Reset</button><button class="btn" data-act="ccopy">${ic('copy')} Salin</button>
      <button class="btn primary" data-act="csave">${ic('save')} Simpan Resep</button></div>
    ${calc.id ? '' : `<a class="btn block" style="margin-top:10px" href="#/cepat">${ic('refresh')} Kalkulator cepat (tanpa simpan, tanpa produk)</a>`}`,
    { title: calc.id ? 'Edit Resep' : 'Kalkulator HPP', back: true, active: calc.id ? 'resep' : 'kalkulator', noUser: true });
  updateCalc();
}
function updateCalc() {
  const t = calcTotals();
  t.costs.forEach((c, i) => { const el = $('#lc' + i); if (el) el.textContent = rp(c); });
  $('#s-tot').textContent = rp(t.total); $('#s-price').textContent = rp(t.price); $('#s-sug').textContent = rp(t.sug);
  const fc = $('#s-fc');
  fc.className = 'fc' + (t.fc == null ? ' none' : t.fc > t.target ? ' over' : '');
  fc.innerHTML = `<span>Food Cost${infoBtn()}</span><b>${t.fc == null ? '–' : nf1.format(t.fc) + ' %'}</b>`;
}
IN.cn = t => { calc.name = t.value; };
IN.cp = t => { calc.price = t.value; updateCalc(); };
IN.ce = t => { calc.extra = t.value; updateCalc(); };
IN.ct = t => { calc.target = t.value; updateCalc(); };
IN.cl = t => { calc.lines[+t.dataset.i].qty = t.value; updateCalc(); };
ACT.ccat = t => { calc.cat = t.dataset.c; $$('.catpick button').forEach(b => b.classList.toggle('on', b.dataset.c === calc.cat)); };
ACT.cdel = t => { calc.lines.splice(+t.dataset.i, 1); viewKalkulator(calc.id); };
ACT.cadd = () => {
  sheet(`<h3>Pilih Bahan</h3><label class="search" style="margin-bottom:8px">${ic('search')}<input id="pk-q" data-in="pkq" placeholder="Cari bahan..." autocomplete="off"></label><div id="pk-l"></div>`);
  drawPick(''); setTimeout(() => { const i = $('#pk-q'); if (i) i.focus(); }, 60);
};
function drawPick(q) {
  const used = new Set(calc.lines.map(l => l.product_id)); q = q.trim().toLowerCase();
  const rows = S.products.filter(p => p.status === 'ACTIVE' && !used.has(p.product_id) && (!q || p.product_name.toLowerCase().includes(q)))
    .sort((a, b) => a.product_name.localeCompare(b.product_name)).slice(0, 60);
  $('#pk-l').innerHTML = rows.length ? rows.map(p => `<button class="pick" data-act="cpick" data-id="${esc(p.product_id)}"><span><b>${esc(p.product_name)}</b></span><small>${rpu(+p.price_per_usage_unit)}/${p.usage_unit}</small></button>`).join('')
    : empty('box', S.products.length ? 'Bahan tidak ditemukan' : 'Belum ada produk. Input produk dulu.');
}
IN.pkq = t => drawPick(t.value);
ACT.cpick = t => {
  calc.lines.push({ product_id: t.dataset.id, qty: '' }); closeSheet(); viewKalkulator(calc.id);
  const ins = $$('.line .qty input'); if (ins.length) ins[ins.length - 1].focus();
};
ACT.creset = async () => {
  if (!(await confirmBox('Reset kalkulasi?', 'Semua isian akan dikosongkan.', 'Reset', true))) return;
  calc = newCalc(); viewKalkulator(null);
};
ACT.ccopy = async () => {
  const t = calcTotals();
  const txt = [`${calc.name || 'Resep'}${calc.cat ? ' (' + CATLABEL[calc.cat] + ')' : ''}`,
    ...calc.lines.map((l, i) => { const p = prodById(l.product_id); return `${i + 1}. ${p ? p.product_name : '?'}: ${qtyf(num(l.qty) || 0)} ${p ? p.usage_unit : ''} = ${rp(t.costs[i])}`; }),
    calc.extra ? `Biaya tambahan: ${rp(num(calc.extra) || 0)}` : '', `Total HPP: ${rp(t.total)}`, `Harga jual: ${rp(t.price)}`,
    `Food cost: ${t.fc == null ? '-' : nf1.format(t.fc) + '%'}`, `Saran harga jual (target ${t.target}%): ${rp(t.sug)}`].filter(Boolean).join('\n');
  try { await navigator.clipboard.writeText(txt); toast('Detail resep disalin'); }
  catch (e) { sheet(`<h3>Salin manual</h3><textarea rows="9" readonly>${esc(txt)}</textarea><button class="btn primary block" style="margin-top:10px" data-act="close">Tutup</button>`); }
};
ACT.csave = async t => {
  if (!calc.name.trim()) return toast('Nama menu wajib diisi', true);
  if (!calc.cat) return toast('Pilih kategori menu', true);
  if (!calc.lines.length) return toast('Tambahkan minimal satu bahan', true);
  if (calc.lines.some(l => !(num(l.qty) > 0))) return toast('Isi takaran semua bahan', true);
  await busy(t, async () => {
    try {
      const d = await api('saveRecipe', {
        recipe: { recipe_id: calc.id || undefined, recipe_name: calc.name.trim(), recipe_category: calc.cat, selling_price: num(calc.price) || 0,
          additional_cost: num(calc.extra) || 0, target_food_cost_pct: num(calc.target) || 30 },
        details: calc.lines.map(l => ({ product_id: l.product_id, quantity: num(l.qty) }))
      });
      calc = null; await refresh(); toast('Resep disimpan'); location.replace('#/resep/' + d.recipe.recipe_id); route();
    } catch (e) { errorBox('Resep belum bisa disimpan', e.message); }
  });
};

/* ============ kalkulator cepat (tanpa login, tidak disimpan) ============ */
let quick = null;
const newQuickItem = () => ({ n: '', bq: '', bu: '', bp: '', uq: '', uu: 'base' });
function newQuick() { return { name: '', price: '', extra: '', target: +S.settings.default_target_food_cost_pct || 30, items: [newQuickItem()] }; }
function usedOpts(bu) {
  return bu === 'KG' ? [['base', 'GR'], ['big', 'KG']] : bu === 'LITER' ? [['base', 'ML'], ['big', 'Liter']] : bu === 'PCS' ? [['base', 'PCS']] : [['base', '–']];
}
const usedOptsHtml = it => usedOpts(it.bu).map(([v, l]) => `<option value="${v}" ${it.uu === v ? 'selected' : ''}>${l}</option>`).join('');
function quickCalc() {
  let sum = 0;
  const rows = quick.items.map(it => {
    const up = unitPrice(it.bq, it.bu, it.bp), used = num(it.uq);
    const mult = it.uu === 'big' && (it.bu === 'KG' || it.bu === 'LITER') ? 1000 : 1;
    const cost = up != null && used > 0 ? round2(used * mult * up) : 0;
    sum += cost; return { up, cost, base: it.bu ? USEUNIT[it.bu] : '' };
  });
  const extra = num(quick.extra) || 0, total = round2(sum + extra), price = num(quick.price) || 0, target = num(quick.target) || 0;
  return { rows, total, price, target, fc: price > 0 ? round2(total / price * 100) : null, sug: target > 0 ? suggest(total, target) : 0 };
}
function quickItemHtml(it, i) {
  const f = (k, ph, extra = '') => `<input data-in="qf" data-f="${k}" data-i="${i}" type="number" step="any" min="0" inputmode="decimal" placeholder="${ph}" value="${esc(it[k])}" ${extra}>`;
  return `<div class="brow" data-i="${i}"><div class="top2"><input data-in="qf" data-f="n" data-i="${i}" placeholder="Nama bahan (contoh: Beras)" value="${esc(it.n)}" aria-label="Nama bahan">
    <button class="ibtn danger" data-act="qdel" data-i="${i}" aria-label="Hapus bahan">${ic('trash')}</button></div>
    <div class="qlbl">Dibeli</div>
    <div class="g3">${f('bq', 'Jumlah (25)')}<select data-in="qf" data-f="bu" data-i="${i}" aria-label="Satuan beli"><option value="">Satuan</option>${['KG', 'LITER', 'PCS'].map(u => `<option value="${u}" ${it.bu === u ? 'selected' : ''}>${UNITLABEL[u]}</option>`).join('')}</select>${f('bp', 'Harga total (200000)')}</div>
    <div class="qlbl">Dipakai</div>
    <div class="inl">${f('uq', 'Jumlah dipakai (500)')}<select id="qu${i}" data-in="qf" data-f="uu" data-i="${i}" data-bu="${esc(it.bu)}" aria-label="Satuan pakai">${usedOptsHtml(it)}</select></div>
    <small class="bu" id="qb${i}"></small></div>`;
}
function viewQuick() {
  if (!quick) quick = newQuick();
  const logged = !!(S.token && S.user);
  shell(`<div class="card"><div class="row2" style="grid-template-columns:1.5fr 1fr">
      <label>Nama menu <small>(opsional)</small><input data-in="qtop" data-f="name" placeholder="Contoh: Nasi Goreng" value="${esc(quick.name)}"></label>
      <label>Harga Jual<div class="pre"><span>Rp</span><input data-in="qtop" data-f="price" type="number" step="any" min="0" inputmode="decimal" value="${esc(quick.price)}"></div></label></div></div>
    <div class="card"><div class="card-h">${ic('bowl')}<span class="grow">Bahan</span></div>
      <div id="qitems">${quick.items.map(quickItemHtml).join('')}</div>
      <button class="addb" data-act="qadd">${ic('plus')} Tambah Bahan</button>
      <label style="margin-top:12px">Biaya tambahan <small>(packaging, topping, dll.)</small><div class="pre"><span>Rp</span><input data-in="qtop" data-f="extra" type="number" step="any" min="0" inputmode="decimal" value="${esc(quick.extra)}" placeholder="0"></div></label></div>
    <div class="card"><div class="sum"><div class="l"><div class="t">${ic('chart')} Ringkasan HPP</div>
      <div class="kv"><span>Total HPP</span><b id="q-tot" style="color:var(--p700)">Rp0</b></div>
      <div class="kv"><span>Harga Jual</span><b id="q-price">Rp0</b></div>
      <div class="fc" id="q-fc"><span>Food Cost</span><b>–</b></div></div>
      <div class="rr"><div class="t">${ic('target')} Target Food Cost${infoBtn()}</div><div class="inl"><input data-in="qtop" data-f="target" type="number" step="any" min="1" max="100" inputmode="decimal" value="${esc(quick.target)}"><span>%</span></div>
      <div class="sub" style="font-weight:600;margin:4px 0">Saran Harga Jual</div><div class="suggest" id="q-sug">Rp0</div></div></div></div>
    <div class="btns"><button class="btn" data-act="qreset">${ic('refresh')} Reset</button><button class="btn primary" data-act="qcopy">${ic('copy')} Salin</button></div>
    <p class="hint">${ic('info')}<span>Kalkulator cepat hanya untuk cek hitungan. Tidak memakai database produk dan tidak menyimpan apa pun.</span></p>
    ${logged ? '' : `<a class="btn block" style="margin-top:10px" href="#/login">${ic('user')} Masuk ke akun</a>`}`,
    { title: 'Kalkulator HPP Cepat', back: true, active: 'kalkulator', nav: logged ? true : false, noUser: true });
  updateQuick();
}
function updateQuick() {
  const c = quickCalc();
  quick.items.forEach((it, i) => {
    const sel = $('#qu' + i);
    if (sel && sel.dataset.bu !== it.bu) { sel.dataset.bu = it.bu; it.uu = 'base'; sel.innerHTML = usedOptsHtml(it); }
    const b = $('#qb' + i), r = c.rows[i];
    if (b) b.textContent = r.up == null ? '' : `${rpu(r.up)} per ${r.base}` + (r.cost ? ` → biaya ${rp(r.cost)}` : '');
  });
  $('#q-tot').textContent = rp(c.total); $('#q-price').textContent = rp(c.price); $('#q-sug').textContent = rp(c.sug);
  const fc = $('#q-fc');
  fc.className = 'fc' + (c.fc == null ? ' none' : c.fc > c.target ? ' over' : '');
  fc.innerHTML = `<span>Food Cost${infoBtn()}</span><b>${c.fc == null ? '–' : nf1.format(c.fc) + ' %'}</b>`;
}
IN.qf = t => { quick.items[+t.dataset.i][t.dataset.f] = t.value; updateQuick(); };
IN.qtop = t => { quick[t.dataset.f] = t.value; updateQuick(); };
ACT.qadd = () => {
  quick.items.push(newQuickItem()); $('#qitems').innerHTML = quick.items.map(quickItemHtml).join(''); updateQuick();
  const n = $$('#qitems .brow').pop(); if (n) $('[data-f=n]', n).focus();
};
ACT.qdel = t => {
  quick.items.splice(+t.dataset.i, 1); if (!quick.items.length) quick.items.push(newQuickItem());
  $('#qitems').innerHTML = quick.items.map(quickItemHtml).join(''); updateQuick();
};
ACT.qreset = async () => {
  if (!(await confirmBox('Reset kalkulator?', 'Semua isian akan dikosongkan.', 'Reset', true))) return;
  quick = newQuick(); viewQuick();
};
ACT.qcopy = async () => {
  const c = quickCalc();
  const lines = quick.items.map((it, i) => {
    if (!(it.n || it.bq || it.bp || it.uq)) return '';
    const u = (usedOpts(it.bu).find(o => o[0] === it.uu) || [0, ''])[1];
    return `${i + 1}. ${it.n || 'Bahan'}: beli ${qtyf(num(it.bq) || 0)} ${it.bu ? UNITLABEL[it.bu] : ''} = ${rp(num(it.bp) || 0)}; dipakai ${qtyf(num(it.uq) || 0)} ${u} = ${rp(c.rows[i].cost)}`;
  }).filter(Boolean);
  const txt = [quick.name ? 'HPP ' + quick.name : 'HPP', ...lines, quick.extra ? `Biaya tambahan: ${rp(num(quick.extra) || 0)}` : '',
    `Total HPP: ${rp(c.total)}`, c.price ? `Harga jual: ${rp(c.price)}` : '', c.fc == null ? '' : `Food cost: ${nf1.format(c.fc)}%`,
    c.target ? `Saran harga jual (target ${c.target}%): ${rp(c.sug)}` : ''].filter(Boolean).join('\n');
  try { await navigator.clipboard.writeText(txt); toast('Hasil hitungan disalin'); }
  catch (e) { sheet(`<h3>Salin manual</h3><textarea rows="9" readonly>${esc(txt)}</textarea><button class="btn primary block" style="margin-top:10px" data-act="close">Tutup</button>`); }
};

/* ============ buku resep ============ */
const FILTERS = [['ALL', 'Semua'], ['MINUMAN', 'Minuman'], ['MAKANAN', 'Makanan'], ['SNACK', 'Snack'], ['up', 'HPP naik'], ['down', 'HPP turun'], ['same', 'HPP tidak berubah']];
function viewResep() {
  const u = S.ui.resep, R = S.recipes;
  const up = R.filter(r => hppState(r) === 'up').length, down = R.filter(r => hppState(r) === 'down').length;
  const opts = FILTERS.concat(isAdmin() ? [['DELETED', 'Terhapus']] : []);
  shell(`<div class="tools"><label class="search">${ic('search')}<input data-in="rq" placeholder="Cari resep..." value="${esc(u.q)}"></label>
    <label class="filter">${ic('filter')}<select data-ch="rf" aria-label="Filter">${opts.map(([k, l]) => `<option value="${k}" ${u.f === k ? 'selected' : ''}>${l}</option>`).join('')}</select></label></div>
    <div class="stats four">${stat('chef', 'Total Resep', R.length, u.f === 'ALL' ? 'on' : '', 'data-act="rfq" data-f="ALL"')}
    ${stat('up', 'Naik HPP', up, 'up' + (u.f === 'up' ? ' on' : ''), 'data-act="rfq" data-f="up"')}
    ${stat('down', 'Turun HPP', down, 'down' + (u.f === 'down' ? ' on' : ''), 'data-act="rfq" data-f="down"')}
    ${stat('equal', 'Tidak Berubah', R.length - up - down, 'same' + (u.f === 'same' ? ' on' : ''), 'data-act="rfq" data-f="same"')}</div>
    <div id="rlist"></div>`,
    { title: 'Buku Resep', active: 'resep', right: `<a class="btn-top" href="#/kalkulator">${ic('plus')} Resep</a>` });
  if (u.f === 'DELETED') loadDeleted(); else drawResep();
}
async function loadDeleted() {
  try { S.deleted = await api('deletedRecipes'); } catch (e) { toast(e.message, true); }
  drawResep();
}
function drawResep() {
  const u = S.ui.resep, q = u.q.trim().toLowerCase(), per = 10, el = $('#rlist'); if (!el) return;
  let rows = u.f === 'DELETED' ? S.deleted : S.recipes;
  if (['MINUMAN', 'MAKANAN', 'SNACK'].includes(u.f)) rows = rows.filter(r => r.recipe_category === u.f);
  if (['up', 'down', 'same'].includes(u.f)) rows = rows.filter(r => hppState(r) === u.f);
  if (q) rows = rows.filter(r => `${r.recipe_name} ${CATLABEL[r.recipe_category] || ''} ${r.recipe_code}`.toLowerCase().includes(q));
  rows = rows.slice().sort((a, b) => a.recipe_name.localeCompare(b.recipe_name));
  const pages = Math.max(1, Math.ceil(rows.length / per)); if (u.page > pages) u.page = pages;
  const slice = rows.slice((u.page - 1) * per, u.page * per);
  if (!slice.length) { el.innerHTML = empty('book', q || u.f !== 'ALL' ? 'Resep tidak ditemukan' : 'Belum ada resep. Buat lewat Kalkulator HPP.'); return; }
  el.innerHTML = `<div class="rtable"><div class="rth"><span>No.</span><span>Nama Resep / Menu</span><span>HPP &amp; Perubahan</span></div>
    ${slice.map((r, i) => `<button class="ritem" data-act="ropen" data-id="${esc(r.recipe_id)}"><span class="no">${(u.page - 1) * per + i + 1}.</span>
      <span class="nm"><b>${esc(r.recipe_name)}</b>${catChip(r.recipe_category)}<span class="jual">Harga Jual <b>${rp(+r.selling_price || 0)}</b></span></span>
      <span class="hp"><span class="now">HPP Saat Ini <b>${rp(+r.current_total_hpp)}</b></span>
      <span class="pv">HPP Sebelumnya <b>${r.previous_total_hpp === '' ? '-' : rp(+r.previous_total_hpp)}</b></span>${u.f === 'DELETED' ? '<span class="badge same">Terhapus</span>' : deltaBadge(r)}</span>${ic('chev', 'go')}</button>`).join('')}</div>
    ${pagerHtml(rows.length, u.page, per, 'rpage')}`;
}
IN.rq = t => { S.ui.resep.q = t.value; S.ui.resep.page = 1; drawResep(); };
const CH = { rf: t => { S.ui.resep.f = t.value; S.ui.resep.page = 1; viewResep(); } };
ACT.rfq = t => { S.ui.resep.f = t.dataset.f; S.ui.resep.page = 1; viewResep(); };
ACT.rpage = t => { S.ui.resep.page = +t.dataset.p; drawResep(); window.scrollTo(0, 0); };
ACT.ropen = t => { location.hash = '#/resep/' + t.dataset.id; };

async function viewResepDetail(id) {
  const r = recById(id);
  if (!r) { toast('Resep tidak ditemukan', true); location.replace('#/resep'); return; }
  const deleted = r.status === 'DELETED';
  let ds = detailsOf(id);
  const draw = (hist) => {
    const sumB = ds.reduce((s, d) => s + (+d.cost_snapshot || 0), 0), extra = +r.additional_cost || 0;
    shell(`<div class="print-only">${esc(CFG.CREDIT)} · ${esc(r.recipe_name)}</div>
      <div class="card"><div style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start"><div><h2 style="font-size:21px">${esc(r.recipe_name)}</h2>
        <div style="margin-top:6px">${catChip(r.recipe_category)} <span class="sub" style="font-size:12px">${esc(r.recipe_code)}</span></div></div>${deleted ? '<span class="badge same">Terhapus</span>' : deltaBadge(r)}</div>
        <div class="kvs" style="margin-top:14px"><div><span>Harga jual</span><b>${rp(+r.selling_price || 0)}</b></div>
        <div><span>HPP saat ini</span><b style="color:var(--p700);font-size:18px">${rp(+r.current_total_hpp)}</b></div>
        <div><span>HPP sebelumnya</span><b>${r.previous_total_hpp === '' ? '-' : rp(+r.previous_total_hpp)}</b></div>
        <div><span>Food cost</span><b>${r.food_cost_pct === '' ? '-' : nf1.format(+r.food_cost_pct) + '%'}</b></div>
        <div><span>Target food cost</span><b>${nf1.format(+r.target_food_cost_pct || 0)}%</b></div>
        <div><span>Saran harga jual</span><b>${rp(+r.suggested_selling_price || 0)}</b></div></div></div>
      <div class="card"><div class="card-h">${ic('bowl')}<span class="grow">Komposisi</span></div><div class="scroll"><table class="tbl"><thead><tr><th>Bahan</th><th class="n">Takaran</th><th class="n">Harga satuan</th><th class="n">HPP</th></tr></thead><tbody>
        ${ds.map(d => `<tr><td>${esc(d.product_name_snapshot)}</td><td class="n">${qtyf(d.quantity)} ${esc(d.usage_unit)}</td><td class="n">${rpu(+d.unit_price_snapshot)}</td><td class="n">${rp(+d.cost_snapshot)}</td></tr>`).join('')}
        ${extra ? `<tr><td colspan="3">Biaya tambahan</td><td class="n">${rp(extra)}</td></tr>` : ''}</tbody>
        <tfoot><tr><td colspan="3">Total HPP</td><td class="n">${rp(sumB + extra)}</td></tr></tfoot></table></div></div>
      <div class="card"><div class="card-h">${ic('history')}<span class="grow">Riwayat HPP</span></div>
        ${hist == null ? '<small class="sub">Memuat…</small>' : hist.length ? `<div class="hist">${hist.map(h => `<div class="h"><div><small>${fmtDate(h.calculated_at)}</small><br><small>${esc(h.reason)} · oleh ${esc(h.calculated_by || '-')}</small></div><div style="text-align:right"><b>${rp(+h.total_hpp)}</b><br><small>${h.food_cost_pct === '' ? '' : nf1.format(+h.food_cost_pct) + '% food cost'}</small></div></div>`).join('')}</div>` : '<small class="sub">Belum ada riwayat</small>'}</div>
      <div class="btns noprint">${deleted ? `<button class="btn primary" data-act="rrestore" data-id="${esc(id)}">${ic('restore')} Pulihkan</button>`
        : `<button class="btn primary" data-act="redit" data-id="${esc(id)}">${ic('edit')} Edit</button><button class="btn" data-act="rdup" data-id="${esc(id)}">${ic('copy')} Duplikasi</button>
        <button class="btn" data-act="rprint">${ic('printer')} Cetak</button>${isAdmin() ? `<button class="btn danger" data-act="rdel" data-id="${esc(id)}" aria-label="Hapus">${ic('trash')}</button>` : ''}`}</div>`,
      { title: 'Detail Resep', back: true, nav: false, noUser: true });
  };
  draw(null);
  try {
    const d = await api('getRecipe', { recipe_id: id });
    if (!location.hash.endsWith('/resep/' + id)) return;
    if (deleted) ds = d.details;
    draw(d.history);
  } catch (e) { if (e.code !== 'AUTH') draw([]); }
}
ACT.redit = t => { calc = null; location.hash = '#/kalkulator/edit/' + t.dataset.id; };
ACT.rprint = () => window.print();
ACT.rdup = async t => {
  await busy(t, async () => {
    try { const d = await api('duplicateRecipe', { recipe_id: t.dataset.id }); await refresh(); toast('Resep diduplikasi'); location.hash = '#/resep/' + d.recipe.recipe_id; }
    catch (e) { errorBox('Gagal menduplikasi', e.message); }
  });
};
ACT.rdel = async t => {
  const r = recById(t.dataset.id);
  if (!(await confirmBox('Hapus resep?', `"${r.recipe_name}" disembunyikan dari daftar dan bisa dipulihkan lewat filter Terhapus.`, 'Hapus', true))) return;
  try { await api('deleteRecipe', { recipe_id: t.dataset.id }); await refresh(); toast('Resep dihapus'); location.replace('#/resep'); route(); }
  catch (e) { errorBox('Gagal menghapus', e.message); }
};
ACT.rrestore = async t => {
  try { await api('restoreRecipe', { recipe_id: t.dataset.id }); await refresh(); S.ui.resep.f = 'ALL'; toast('Resep dipulihkan'); location.replace('#/resep/' + t.dataset.id); route(); }
  catch (e) { errorBox('Gagal memulihkan', e.message); }
};

/* ============ laporan ============ */
const REPORTS = [['produk', 'Produk'], ['resep', 'Resep'], ['harga', 'Riwayat Harga'], ['hpp', 'Riwayat HPP']];
let reportData = { harga: null, hpp: null };
async function viewLaporan() {
  const tab = S.ui.laporan.tab;
  shell(`<div class="chips-row">${REPORTS.map(([k, l]) => `<button class="chip-b ${tab === k ? 'on' : ''}" data-act="rtab" data-v="${k}">${l}</button>`).join('')}</div>
    <div class="print-only">${esc(CFG.CREDIT)} · Laporan ${esc(REPORTS.find(r => r[0] === tab)[1])} · ${new Date().toLocaleDateString('id-ID')}</div>
    <div class="card" id="rep"><small class="sub">Memuat…</small></div>
    <div class="btns noprint"><button class="btn" data-act="rcsv">${ic('download')} Unduh CSV</button><button class="btn" data-act="rprint">${ic('printer')} Cetak / PDF</button></div>`,
    { title: 'Laporan', active: 'laporan' });
  const rep = await buildReport(tab);
  if (S.ui.laporan.tab !== tab || !$('#rep')) return;
  S.ui.laporan.current = rep;
  $('#rep').innerHTML = rep.rows.length ? `<div class="scroll"><table class="tbl"><thead><tr>${rep.head.map((h, i) => `<th class="${rep.right.includes(i) ? 'n' : ''}">${esc(h)}</th>`).join('')}</tr></thead>
    <tbody>${rep.rows.map(r => `<tr>${r.map((c, i) => `<td class="${rep.right.includes(i) ? 'n' : ''}">${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : empty('chart', 'Belum ada data');
}
async function buildReport(tab) {
  try {
    if (tab === 'produk') return { name: 'produk', head: ['Produk', 'Pembelian', 'Harga beli', 'Harga satuan', 'Status'], right: [2, 3],
      rows: S.products.slice().sort((a, b) => a.product_name.localeCompare(b.product_name)).map(p => [p.product_name, `${qtyf(p.purchase_qty)} ${UNITLABEL[p.purchase_unit]}`, rp(+p.purchase_price), `${rpu(+p.price_per_usage_unit)}/${p.usage_unit}`, p.status === 'ACTIVE' ? 'Aktif' : 'Nonaktif']) };
    if (tab === 'resep') return { name: 'resep', head: ['Resep', 'Kategori', 'Harga jual', 'HPP', 'Food cost', 'HPP sebelumnya', 'Selisih'], right: [2, 3, 4, 5, 6],
      rows: S.recipes.slice().sort((a, b) => a.recipe_name.localeCompare(b.recipe_name)).map(r => [r.recipe_name, CATLABEL[r.recipe_category] || r.recipe_category, rp(+r.selling_price || 0), rp(+r.current_total_hpp),
        r.food_cost_pct === '' ? '-' : nf1.format(+r.food_cost_pct) + '%', r.previous_total_hpp === '' ? '-' : rp(+r.previous_total_hpp), (+r.hpp_change > 0 ? '+' : '') + rp(+r.hpp_change || 0)]) };
    if (tab === 'harga') {
      reportData.harga = await api('listPriceHistory', { limit: 300 });
      return { name: 'riwayat-harga', head: ['Tanggal', 'Produk', 'Harga lama', 'Harga baru', 'Resep terdampak', 'Oleh'], right: [2, 3, 4],
        rows: reportData.harga.map(h => [fmtDate(h.changed_at), h.product_name_snapshot, h.old_purchase_price === '' ? '-' : rp(+h.old_purchase_price), rp(+h.new_purchase_price), h.affected_recipes || 0, h.changed_by]) };
    }
    reportData.hpp = await api('listHppHistory', { limit: 300 });
    return { name: 'riwayat-hpp', head: ['Tanggal', 'Resep', 'Total HPP', 'Harga jual', 'Food cost', 'Alasan'], right: [2, 3, 4],
      rows: reportData.hpp.map(h => [fmtDate(h.calculated_at), h.recipe_name_snapshot, rp(+h.total_hpp), rp(+h.selling_price || 0), h.food_cost_pct === '' ? '-' : nf1.format(+h.food_cost_pct) + '%', h.reason]) };
  } catch (e) { toast(e.message, true); return { name: tab, head: [], right: [], rows: [] }; }
}
ACT.rtab = t => { S.ui.laporan.tab = t.dataset.v; viewLaporan(); };
ACT.rcsv = () => {
  const rep = S.ui.laporan.current; if (!rep || !rep.rows.length) return toast('Tidak ada data untuk diunduh', true);
  const q = v => '"' + String(v).replace(/"/g, '""') + '"';
  const csv = '﻿' + [rep.head].concat(rep.rows).map(r => r.map(q).join(',')).join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  a.download = `laporan-${rep.name}-${new Date().toISOString().slice(0, 10)}.csv`; document.body.appendChild(a); a.click(); a.remove();
};

/* ============ menu, user, pengaturan ============ */
function viewMenu() {
  shell(`<div class="card"><div class="prof"><span class="avatar">${esc((S.user.display_name || '?')[0].toUpperCase())}</span>
    <div><b style="font-size:18px">${esc(S.user.display_name)}</b><br><span class="sub">@${esc(S.user.username)}</span> <span class="role">${esc(S.user.role)}</span></div></div></div>
    <div class="card menu"><a href="#/password" class="mi">${ic('lock')}Ganti password${ic('chev', 'go')}</a>
    ${isAdmin() ? `<a href="#/users" class="mi">${ic('user')}Kelola user${ic('chev', 'go')}</a><a href="#/pengaturan" class="mi">${ic('gear')}Pengaturan${ic('chev', 'go')}</a>` : ''}
    <button class="mi" data-act="refreshdata">${ic('refresh')}Muat ulang data</button>
    <button class="mi" data-act="logout">${ic('logout')}Keluar dari perangkat ini</button></div>
    <p class="sub" style="text-align:center;font-size:12px">${esc(CFG.APP_NAME)} · ${esc(CFG.CREDIT)}</p>`, { title: 'Akun', back: true, nav: false, noUser: true });
}
ACT.refreshdata = async () => { try { await refresh(); toast('Data diperbarui'); } catch (e) { toast(e.message, true); } };
ACT.logout = async () => {
  if (!(await confirmBox('Keluar?', 'Perangkat ini tidak lagi diingat dan kamu perlu login lagi.', 'Keluar', true))) return;
  try { await api('logout'); } catch (e) {}
  S.token = null; S.user = null; LS.del('hpp_token'); LS.del('hpp_cache'); calc = null; location.replace('#/login'); route();
};
function viewPassword() {
  shell(`<form data-form="password" class="card"><label>Password lama<input name="o" type="password" autocomplete="current-password" required></label>
    <label>Password baru <small>(minimal 8 karakter)</small><input name="n" type="password" autocomplete="new-password" minlength="8" required></label>
    <label>Ulangi password baru<input name="n2" type="password" autocomplete="new-password" minlength="8" required></label>
    <div class="alert" id="perr" style="display:none"></div><button class="btn primary block" type="submit">${ic('save')} Simpan Password</button></form>`, { title: 'Ganti Password', back: true, nav: false, noUser: true });
}
FORM.password = async f => {
  const err = $('#perr'); err.style.display = 'none';
  if (f.n.value !== f.n2.value) { err.textContent = 'Password baru tidak sama'; err.style.display = 'block'; return; }
  await busy($('button[type=submit]', f), async () => {
    try { await api('changePassword', { old_password: f.o.value, new_password: f.n.value }); toast('Password diganti'); history.back(); }
    catch (e) { err.textContent = e.message; err.style.display = 'block'; }
  });
};
let usersCache = [];
async function viewUsers() {
  shell(`<div class="card" id="ul"><small class="sub">Memuat…</small></div>`, { title: 'Kelola User', back: true, nav: false, noUser: true,
    right: `<button class="btn-top" data-act="unew">${ic('plus')} User</button>` });
  try { usersCache = await api('listUsers'); drawUsers(); } catch (e) { toast(e.message, true); }
}
function drawUsers() {
  const el = $('#ul'); if (!el) return;
  el.innerHTML = usersCache.map(u => `<button class="pitem" data-act="uedit" data-id="${esc(u.user_id)}" style="box-shadow:none;border-bottom:1px solid var(--line);border-radius:0">
    <div class="m"><b>${esc(u.display_name)}</b><small>@${esc(u.username)} · login terakhir ${u.last_login ? fmtDate(u.last_login) : 'belum pernah'}</small></div>
    <div class="r"><span class="role">${esc(u.role)}</span><br>${u.status === 'ACTIVE' ? '<span class="tag">Aktif</span>' : '<span class="tag off">Nonaktif</span>'}</div></button>`).join('');
}
ACT.unew = () => sheet(`<h3>Tambah User</h3><form data-form="usernew"><label>Username<input name="u" autocapitalize="none" autocomplete="off" required placeholder="huruf kecil, angka, titik, strip"></label>
  <label>Nama tampilan<input name="d" autocomplete="off" required></label><label>Password awal <small>(min. 8 karakter)</small><input name="p" type="text" autocomplete="off" minlength="8" required></label>
  <label>Peran<select name="r"><option value="STAFF">STAFF – lihat &amp; buat resep</option><option value="ADMIN">ADMIN – akses penuh</option></select></label>
  <div class="alert" id="uerr" style="display:none"></div><div class="btns"><button type="button" class="btn" data-act="close">Batal</button><button class="btn primary" type="submit">Simpan</button></div></form>`);
FORM.usernew = async f => {
  const err = $('#uerr'); err.style.display = 'none';
  await busy($('button[type=submit]', f), async () => {
    try { usersCache = await api('createUser', { username: f.u.value, display_name: f.d.value, password: f.p.value, role: f.r.value }); closeSheet(); drawUsers(); toast('User ditambahkan'); }
    catch (e) { err.textContent = e.message; err.style.display = 'block'; }
  });
};
ACT.uedit = t => {
  const u = usersCache.find(x => x.user_id === t.dataset.id); if (!u) return;
  sheet(`<h3>${esc(u.display_name)} <small class="sub">@${esc(u.username)}</small></h3>
    <form data-form="useredit" data-id="${esc(u.user_id)}"><label>Nama tampilan<input name="d" value="${esc(u.display_name)}" required></label>
    <label>Peran<select name="r"><option value="STAFF" ${u.role === 'STAFF' ? 'selected' : ''}>STAFF</option><option value="ADMIN" ${u.role === 'ADMIN' ? 'selected' : ''}>ADMIN</option></select></label>
    <div class="switch"><span>Status akun</span><span class="tg"><input type="checkbox" name="a" ${u.status === 'ACTIVE' ? 'checked' : ''}><span>Aktif</span></span></div>
    <div class="alert" id="uerr" style="display:none"></div><button class="btn primary block" type="submit">Simpan perubahan</button></form>
    <form data-form="userpw" data-id="${esc(u.user_id)}" style="margin-top:18px;border-top:1px solid var(--line);padding-top:14px"><label>Reset password <small>(min. 8 karakter)</small><input name="p" type="text" minlength="8" autocomplete="off" placeholder="Password baru" required></label>
    <button class="btn block" type="submit">${ic('lock')} Reset password</button></form>`);
};
FORM.useredit = async f => {
  const err = $('#uerr'); err.style.display = 'none';
  await busy($('button[type=submit]', f), async () => {
    try { usersCache = await api('updateUser', { user_id: f.dataset.id, display_name: f.d.value, role: f.r.value, status: f.a.checked ? 'ACTIVE' : 'INACTIVE' }); closeSheet(); drawUsers(); toast('User diperbarui'); }
    catch (e) { err.textContent = e.message; err.style.display = 'block'; }
  });
};
FORM.userpw = async f => {
  await busy($('button[type=submit]', f), async () => {
    try { await api('resetPassword', { user_id: f.dataset.id, new_password: f.p.value }); closeSheet(); toast('Password direset'); }
    catch (e) { toast(e.message, true); }
  });
};
function viewSettings() {
  const s = S.settings;
  shell(`<form data-form="settings" class="card">
    <label>Target food cost bawaan (%)<input name="default_target_food_cost_pct" type="number" step="any" min="1" max="100" value="${esc(s.default_target_food_cost_pct)}"></label>
    <label>Pembulatan saran harga jual <small>(kelipatan Rp; isi 0 untuk tanpa pembulatan)</small><input name="rounding_selling_price" type="number" step="any" min="0" value="${esc(s.rounding_selling_price)}"></label>
    <label>Lama perangkat diingat <small>(hari, isi 365 agar jarang login ulang)</small><input name="session_days" type="number" min="1" max="3650" value="${esc(s.session_days)}"></label>
    <label>Batas salah password sebelum akun dikunci<input name="max_failed_login" type="number" min="1" value="${esc(s.max_failed_login)}"></label>
    <label>Lama akun dikunci (menit)<input name="lock_minutes" type="number" min="1" value="${esc(s.lock_minutes)}"></label>
    <p class="hint" style="margin:-4px 0 12px">${ic('info')}<span>Lama perangkat diingat berlaku untuk login berikutnya.</span></p>
    <button class="btn primary block" type="submit">${ic('save')} Simpan Pengaturan</button></form>`, { title: 'Pengaturan', back: true, nav: false, noUser: true });
}
FORM.settings = async f => {
  const settings = {};
  ['default_target_food_cost_pct', 'rounding_selling_price', 'session_days', 'max_failed_login', 'lock_minutes'].forEach(k => { settings[k] = num(f[k].value); });
  await busy($('button[type=submit]', f), async () => {
    try { S.settings = await api('updateSettings', { settings }); toast('Pengaturan disimpan'); }
    catch (e) { toast(e.message, true); }
  });
};

/* ============ event delegation ============ */
ACT.back = () => { if (history.length > 1) history.back(); else location.hash = '#/dashboard'; };
ACT.close = () => closeSheet();
ACT.sheetbd = (t, e) => { if (e.target === t) closeSheet(); };
document.addEventListener('click', e => {
  const t = e.target.closest('[data-act]'); if (!t) return;
  const f = ACT[t.dataset.act]; if (f) f(t, e);
});
document.addEventListener('input', e => { const t = e.target.closest('[data-in]'); if (t && IN[t.dataset.in]) IN[t.dataset.in](t.tagName === 'FORM' || t.classList.contains('brow') ? t : e.target, e); });
document.addEventListener('change', e => {
  const t = e.target.closest('[data-ch]'); if (t && CH[t.dataset.ch]) CH[t.dataset.ch](t, e);
  const f = e.target.closest('[data-in]'); if (f && (f.tagName === 'FORM' || f.classList.contains('brow')) && IN[f.dataset.in]) IN[f.dataset.in](f, e);
});
document.addEventListener('submit', e => {
  const f = e.target.closest('form[data-form]'); if (!f) return;
  e.preventDefault(); if (FORM[f.dataset.form]) FORM[f.dataset.form](f);
});
window.addEventListener('hashchange', route);
window.addEventListener('online', () => { if (S.user) refresh().then(softRender).catch(() => {}); });
window.addEventListener('offline', () => { if (S.user) softRender(); });
function softRender() {
  const r = (location.hash.replace(/^#\/?/, '') || 'dashboard').split('/');
  const a = document.activeElement;
  if (a && /INPUT|SELECT|TEXTAREA/.test(a.tagName)) return;
  if (document.getElementById('sheet-root').firstChild) return;
  if (r.length === 1 && SOFT.includes(r[0])) { const y = window.scrollY; route(); window.scrollTo(0, y); }
}

/* ============ start ============ */
async function init() {
  if (!CFG || !CFG.API_URL || /GANTI/.test(CFG.API_URL)) {
    $app.innerHTML = '<div class="splash">Isi API_URL di config.js terlebih dahulu</div>'; return;
  }
  let cached = false;
  if (S.token) {
    try { const c = LS.get('hpp_cache'); if (c) { applyBoot(JSON.parse(c)); cached = true; } } catch (e) {}
  }
  if (S.token && !S.user) {
    $app.innerHTML = '<div class="splash">Memuat…</div>';
    try { await refresh(); }
    catch (e) {
      if (e.code === 'AUTH') return;
      $app.innerHTML = `<div class="splash" style="flex-direction:column;gap:12px;text-align:center;padding:20px">${esc(e.message)}<button class="btn primary" onclick="location.reload()">Coba lagi</button></div>`; return;
    }
  }
  if (!location.hash) location.replace('#/dashboard');
  route();
  if (cached) refresh().then(softRender).catch(() => {});
}
init();
})();
