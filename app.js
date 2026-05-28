/* ============================================================
   Myntra — Application Logic
============================================================ */

/* ===== DATA ===== */
const PRODUCTS = [
  // ── WOMEN ──────────────────────────────────────────────────
  { id:1,  category:'Women', brand:'Sabyasachi',      name:'Chanderi Silk Saree',       price:42000, original:58000, rating:4.9, reviews:284, badge:'bestseller', sizes:['XS','S','M','L','XL'],       colors:['#c4a882','#8b1a2f','#1a2a4a','#2a4a2a'], imgs:['https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600&q=80','https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80'] },
  { id:2,  category:'Women', brand:'Manish Malhotra', name:'Embroidered Lehenga',        price:89000, original:120000,rating:4.8, reviews:196, badge:'new',        sizes:['XS','S','M','L'],             colors:['#d4af7a','#c4556a','#3a3a5a'],           imgs:['https://images.unsplash.com/photo-1594938298603-c8148c4b4057?w=600&q=80','https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600&q=80'] },
  { id:3,  category:'Women', brand:'Anita Dongre',    name:'Cotton Anarkali Set',        price:8400,  original:12000, rating:4.6, reviews:531, badge:'trending',   sizes:['XS','S','M','L','XL','XXL'], colors:['#e8d5b8','#d4a0a0','#a0c4d4'],           imgs:['https://images.unsplash.com/photo-1616528494183-bba3b77c0c12?w=600&q=80'] },
  { id:4,  category:'Women', brand:'Ritu Kumar',      name:'Banarasi Silk Dupatta',      price:12500, original:16000, rating:4.8, reviews:167, badge:'new',        sizes:['Free Size'],                  colors:['#c9a84c','#8b1a2f','#1a1a2a'],           imgs:['https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=600&q=80'] },
  { id:5,  category:'Women', brand:'Sabyasachi',      name:'Heritage Zardozi Blouse',    price:28000, original:38000, rating:4.9, reviews:143, badge:'bestseller', sizes:['XS','S','M','L'],             colors:['#c9a84c','#8b6032','#2a1a0a'],           imgs:['https://images.unsplash.com/photo-1520367445093-50dc08a59d9d?w=600&q=80'] },
  { id:6,  category:'Women', brand:'Abu Jani',        name:'Hand-beaded Kurta',          price:34000, original:48000, rating:4.9, reviews:89,  badge:'luxury',     sizes:['S','M','L','XL'],             colors:['#f0e8d8','#c4a882','#2a2a3a'],           imgs:['https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80'] },
  { id:7,  category:'Women', brand:'Tarun Tahiliani', name:'Floral Silk Midi Dress',     price:22000, original:32000, rating:4.7, reviews:312, badge:'trending',   sizes:['XS','S','M','L'],             colors:['#f4c2c2','#b5d5c5','#f0e6d3'],           imgs:['https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80'] },
  { id:8,  category:'Women', brand:'Masaba Gupta',    name:'Printed Wrap Dress',         price:7500,  original:11000, rating:4.5, reviews:408, badge:'sale',       sizes:['XS','S','M','L','XL'],       colors:['#e8c4a0','#a0c8e8','#c8a0e8'],           imgs:['https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600&q=80'] },

  // ── MEN ────────────────────────────────────────────────────
  { id:9,  category:'Men',   brand:'Tarun Tahiliani', name:'Linen Suit — Sand',          price:18900, original:26000, rating:4.6, reviews:228, badge:'trending',   sizes:['S','M','L','XL','XXL'],       colors:['#d4c8b0','#8a8070','#3a3020'],           imgs:['https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80'] },
  { id:10, category:'Men',   brand:'Raymond',         name:'Slim Fit Bandhgala Suit',    price:15600, original:22000, rating:4.7, reviews:185, badge:'bestseller', sizes:['38','40','42','44','46'],     colors:['#1a1a2a','#2a3a1a','#3a1a1a'],           imgs:['https://images.unsplash.com/photo-1593032465175-481ac7f401a0?w=600&q=80'] },
  { id:11, category:'Men',   brand:'Fabindia',        name:'Khadi Cotton Kurta',         price:3200,  original:5000,  rating:4.5, reviews:620, badge:'bestseller', sizes:['S','M','L','XL','XXL','3XL'],colors:['#e8d8c4','#c4a882','#8a6a4a'],           imgs:['https://images.unsplash.com/photo-1551489186-cf8726f514f8?w=600&q=80'] },
  { id:12, category:'Men',   brand:'Manyavar',        name:'Embroidered Sherwani',       price:28000, original:38000, rating:4.8, reviews:156, badge:'new',        sizes:['38','40','42','44'],          colors:['#c9a84c','#2a1a0a','#1a2a4a'],           imgs:['https://images.unsplash.com/photo-1589310243389-96a5483213a8?w=600&q=80'] },
  { id:13, category:'Men',   brand:'Arrow',           name:'Premium Twill Shirt',        price:2800,  original:4200,  rating:4.4, reviews:892, badge:'sale',       sizes:['S','M','L','XL','XXL'],       colors:['#e8f0f8','#f0e8d8','#c8e8c8'],           imgs:['https://images.unsplash.com/photo-1621072156002-e2fccdc0b176?w=600&q=80'] },
  { id:14, category:'Men',   brand:'Tarun Tahiliani', name:'Cashmere Shawl',             price:15800, original:22000, rating:4.7, reviews:412, badge:'sale',       sizes:['Free Size'],                  colors:['#e8e0d0','#8a7a6a','#2a3a2a'],           imgs:['https://images.unsplash.com/photo-1544441893-675973e31985?w=600&q=80'] },
  { id:15, category:'Men',   brand:'Park Avenue',     name:'Structured Blazer — Navy',   price:8500,  original:13000, rating:4.6, reviews:274, badge:'trending',   sizes:['38','40','42','44','46'],     colors:['#1a2a4a','#2a2a2a','#c9a84c'],           imgs:['https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600&q=80'] },
  { id:16, category:'Men',   brand:'Manyavar',        name:'Kurta Pyjama Set — Ivory',   price:5200,  original:7800,  rating:4.5, reviews:338, badge:'new',        sizes:['S','M','L','XL','XXL'],       colors:['#f0ebe0','#e8d8c0','#d0c8b0'],           imgs:['https://images.unsplash.com/photo-1580651214613-f4692d6d138f?w=600&q=80'] },

  // ── LUXURY ─────────────────────────────────────────────────
  { id:17, category:'Luxury',brand:'Sabyasachi',      name:'Bridal Lehenga — Crimson',   price:285000,original:380000,rating:5.0, reviews:42,  badge:'luxury',     sizes:['XS','S','M','L'],             colors:['#8b1a2f','#c9a84c','#1a1a2a'],           imgs:['https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600&q=80'] },
  { id:18, category:'Luxury',brand:'Abu Jani',        name:'Couture Anarkali — Gold',    price:145000,original:190000,rating:4.9, reviews:28,  badge:'luxury',     sizes:['XS','S','M'],                 colors:['#c9a84c','#f0e8d8','#8b1a2f'],           imgs:['https://images.unsplash.com/photo-1614676471928-2ed0ad1061a4?w=600&q=80'] },
  { id:19, category:'Luxury',brand:'Tarun Tahiliani', name:'Crystal Embellished Gown',   price:195000,original:260000,rating:4.9, reviews:19,  badge:'new',        sizes:['XS','S','M','L'],             colors:['#e8e0f0','#c0b8e0','#f0e8d8'],           imgs:['https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80'] },
  { id:20, category:'Luxury',brand:'Manish Malhotra', name:'Velvet Shawl — Midnight',    price:42000, original:58000, rating:4.8, reviews:67,  badge:'luxury',     sizes:['Free Size'],                  colors:['#1a1a4a','#4a1a4a','#c9a84c'],           imgs:['https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=600&q=80'] },

  // ── ACCESSORIES ────────────────────────────────────────────
  { id:21, category:'Accessories',brand:'Tribe Amrapali',name:'Gold-plated Jhumkas',    price:4200,  original:6000,  rating:4.8, reviews:523, badge:'bestseller', sizes:['One Size'],                   colors:['#c9a84c','#8b1a2f'],                     imgs:['https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=80'] },
  { id:22, category:'Accessories',brand:'Curio Cottage', name:'Silk Potli Clutch',      price:3800,  original:5500,  rating:4.6, reviews:287, badge:'trending',   sizes:['One Size'],                   colors:['#c4a882','#8b1a2f','#1a2a4a'],           imgs:['https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80'] },
  { id:23, category:'Accessories',brand:'Tanishq',       name:'Diamond Choker Necklace', price:85000, original:110000,rating:4.9, reviews:89,  badge:'luxury',     sizes:['One Size'],                   colors:['#c9a84c','#e8e8e8'],                     imgs:['https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=600&q=80'] },
  { id:24, category:'Accessories',brand:'Hidesign',      name:'Full-grain Leather Tote', price:8900,  original:13000, rating:4.7, reviews:412, badge:'bestseller', sizes:['One Size'],                   colors:['#5a3a1a','#2a1a0a','#c8b090'],           imgs:['https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&q=80'] },

  // ── SALE ───────────────────────────────────────────────────
  { id:25, category:'Sale',  brand:'Biba',            name:'Printed Kurta Set',          price:1299,  original:3200,  rating:4.3, reviews:1240,badge:'sale',       sizes:['XS','S','M','L','XL','XXL'], colors:['#e8c4a0','#c8a0e8','#a0c8a0'],           imgs:['https://images.unsplash.com/photo-1536766820879-059fec98ec0a?w=600&q=80'] },
  { id:26, category:'Sale',  brand:'W for Woman',     name:'Straight Fit Palazzo Set',   price:999,   original:2800,  rating:4.2, reviews:890, badge:'sale',       sizes:['XS','S','M','L','XL'],       colors:['#d4b896','#96b4d4','#b496d4'],           imgs:['https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80'] },
  { id:27, category:'Sale',  brand:'Allen Solly',     name:'Regular Fit Chinos',         price:1499,  original:3500,  rating:4.4, reviews:675, badge:'sale',       sizes:['28','30','32','34','36'],     colors:['#c8b090','#8a7a6a','#1a2a4a'],           imgs:['https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80'] },
  { id:28, category:'Sale',  brand:'Puma',            name:'Running Shoes — Electric',   price:2999,  original:6000,  rating:4.5, reviews:2180,badge:'sale',       sizes:['6','7','8','9','10','11'],    colors:['#e8f020','#2020e8','#e82020'],            imgs:['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80'] },
];

/* Category filter map */
const CATEGORY_MAP = {
  'Women':       p => p.category === 'Women',
  'Men':         p => p.category === 'Men',
  'Luxury':      p => p.category === 'Luxury',
  'Accessories': p => p.category === 'Accessories',
  'Sale':        p => p.category === 'Sale',
  'New Arrivals':p => p.badge === 'new',
  'New In':      p => p.badge === 'new',
};

const REELS_DATA = [
  { bg:'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&q=80', name:'Priya Mehta',    handle:'@priyastyle',    views:'284K' },
  { bg:'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&q=80', name:'Style by Asha',  handle:'@ashaedits',     views:'192K' },
  { bg:'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&q=80', name:'Rahul Luxe',     handle:'@rahulluxe',     views:'145K' },
  { bg:'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=400&q=80', name:'Naina Couture',  handle:'@nainacouture',  views:'378K' },
  { bg:'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&q=80', name:'Delhi Darling',  handle:'@delhidarling',  views:'221K' },
  { bg:'https://images.unsplash.com/photo-1536766820879-059fec98ec0a?w=400&q=80', name:'Bombay Style',   handle:'@bombaystyle',   views:'98K'  },
];

/* ===== STATE ===== */
let cart = [];
let wishlist = new Set();
let currentModal = null;
let heroIndex = 0;
let heroTimer = null;
let countdownTarget = null;
let isDark = true;

/* ===== LOADER ===== */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
    initApp();
  }, 2000);
});

function initApp() {
  initHero();
  initMarquee();
  renderSaleProducts();
  renderTrending();
  renderReels();
  initCountdown();
  initScrollReveal();
  initNavScroll();
}

/* ===== HERO ===== */
function initHero() {
  const slides = document.querySelectorAll('.hero-slide');
  const dotsContainer = document.getElementById('hero-dots');
  slides.forEach((_,i) => {
    const d = document.createElement('div');
    d.className = 'hero-dot' + (i===0?' active':'');
    d.onclick = () => goHero(i);
    dotsContainer.appendChild(d);
  });
  heroTimer = setInterval(() => moveHero(1), 5000);
}
function moveHero(dir) {
  const slides = document.querySelectorAll('.hero-slide');
  slides[heroIndex].classList.remove('active');
  heroIndex = (heroIndex + dir + slides.length) % slides.length;
  slides[heroIndex].classList.add('active');
  updateDots();
  clearInterval(heroTimer);
  heroTimer = setInterval(() => moveHero(1), 5000);
}
function goHero(i) {
  const slides = document.querySelectorAll('.hero-slide');
  slides[heroIndex].classList.remove('active');
  heroIndex = i;
  slides[heroIndex].classList.add('active');
  updateDots();
}
function updateDots() {
  document.querySelectorAll('.hero-dot').forEach((d,i) => d.classList.toggle('active', i===heroIndex));
}

/* ===== MARQUEE ===== */
function initMarquee() {
  const items = ['NEW ARRIVALS 2026','MYNTRA STYLE','FREE RETURNS','AUTHENTICATED PIECES','EXCLUSIVE DESIGNERS','HANDCRAFTED IN INDIA','MONSOON COLLECTION','PREMIUM CASHMERE','BRIDAL EDIT'];
  const track = document.getElementById('marquee-track');
  const html = items.map((t,i) => `<span class="marquee-item${i%3===0?' highlight':''}">${t}</span>`).join('');
  track.innerHTML = html + html;
}

/* ===== RENDER PRODUCTS ===== */
function renderProductCard(p) {
  const disc = Math.round((1 - p.price/p.original)*100);
  const stars = '★'.repeat(Math.floor(p.rating));
  const badgeLabel = {bestseller:'Best Seller',new:'New',sale:`${disc}% Off`,trending:'Trending',luxury:'Luxury'}[p.badge] || p.badge;
  const badgeClass = p.badge === 'new' ? 'new-badge' : '';
  const isWished = wishlist.has(p.id);
  return `<div class="product-card fade-in" onclick="openModal(${p.id})">
    <div class="product-img-wrap">
      <img src="${p.imgs[0]}" alt="${p.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=600&q=80'">
      <span class="product-badge ${badgeClass}">${badgeLabel}</span>
      <button class="product-wishlist ${isWished?'active':''}" onclick="toggleWishlist(event,${p.id})">
        ${isWished?'♥':'♡'}
      </button>
      <div class="product-quick-view">Quick View</div>
    </div>
    <div class="product-info">
      <p class="product-brand">${p.brand}</p>
      <h3 class="product-name">${p.name}</h3>
      <div class="product-rating">
        <span class="stars">${stars}</span>
        <span class="rating-count">(${p.reviews})</span>
      </div>
      <div class="product-price">
        <span class="price-current">₹${p.price.toLocaleString('en-IN')}</span>
        <span class="price-original">₹${p.original.toLocaleString('en-IN')}</span>
        <span class="price-discount">${disc}% off</span>
      </div>
      <button class="product-add-btn" onclick="event.stopPropagation();addToCart(${p.id})">Add to Cart</button>
    </div>
  </div>`;
}

function renderSaleProducts() {
  const container = document.getElementById('sale-products');
  const saleItems = PRODUCTS.filter(p => p.badge === 'sale' || p.badge === 'bestseller').slice(0,4);
  container.innerHTML = saleItems.map(p => renderProductCard(p)).join('');
}

function renderTrending() {
  const container = document.getElementById('trending-products');
  container.innerHTML = PRODUCTS.slice(0,8).map(p => renderProductCard(p)).join('');
}

function renderReels() {
  const grid = document.getElementById('reels-grid');
  grid.innerHTML = REELS_DATA.map(r => `
    <div class="reel-card">
      <div class="reel-bg" style="background-image:url('${r.bg}')"></div>
      <div class="reel-overlay"></div>
      <div class="reel-play">▶</div>
      <div class="reel-info">
        <div class="reel-name">${r.name}</div>
        <div class="reel-handle">${r.handle} · ${r.views} views</div>
      </div>
    </div>
  `).join('');
}

/* ===== COUNTDOWN ===== */
function initCountdown() {
  const end = new Date();
  end.setHours(end.getHours() + 8, end.getMinutes() + 34, end.getSeconds() + 17);
  countdownTarget = end;
  updateCountdown();
  setInterval(updateCountdown, 1000);
}
function updateCountdown() {
  if (!countdownTarget) return;
  const now = new Date();
  let diff = Math.max(0, countdownTarget - now);
  const h = Math.floor(diff/3600000);
  const m = Math.floor((diff%3600000)/60000);
  const s = Math.floor((diff%60000)/1000);
  document.getElementById('cd-h').textContent = String(h).padStart(2,'0');
  document.getElementById('cd-m').textContent = String(m).padStart(2,'0');
  document.getElementById('cd-s').textContent = String(s).padStart(2,'0');
}

/* ===== CART ===== */
function addToCart(id) {
  const p = PRODUCTS.find(x=>x.id===id);
  if (!p) return;
  const existing = cart.find(x=>x.id===id);
  if (existing) existing.qty++;
  else cart.push({...p, qty:1});
  updateCartUI();
  showToast(`${p.name} added to your edit ✓`, 'success');
}
function updateCartUI() {
  const count = cart.reduce((s,x)=>s+x.qty, 0);
  document.getElementById('cart-count').textContent = count;
  document.getElementById('fc-count').textContent = count;
  renderCartItems();
}
function renderCartItems() {
  const list = document.getElementById('cart-items-list');
  const footer = document.getElementById('cart-footer');
  if (cart.length === 0) {
    list.innerHTML = `<div class="empty-cart"><div class="empty-cart-icon">🛍</div><p class="empty-cart-text">Your edit is empty.<br><span style="color:var(--gold);cursor:pointer" onclick="toggleCart();showPLP('Women')">Start shopping →</span></p></div>`;
    footer.style.display = 'none';
    return;
  }
  footer.style.display = 'block';
  list.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img class="cart-item-img" src="${item.imgs[0]}" alt="${item.name}" onerror="this.src='https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=120&q=80'">
      <div class="cart-item-details">
        <div class="cart-item-brand">${item.brand}</div>
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-meta">Size: M · Colour: Default</div>
        <div class="cart-item-actions">
          <button class="qty-btn" onclick="changeQty(${item.id},-1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id},1)">+</button>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;align-items:flex-end;gap:8px">
        <span class="cart-item-price">₹${(item.price*item.qty).toLocaleString('en-IN')}</span>
        <button class="cart-item-remove" onclick="removeFromCart(${item.id})">🗑</button>
      </div>
    </div>
  `).join('');
  renderPriceBreakdown();
}
function changeQty(id, delta) {
  const item = cart.find(x=>x.id===id);
  if (!item) return;
  item.qty = Math.max(0, item.qty + delta);
  if (item.qty === 0) cart = cart.filter(x=>x.id!==id);
  updateCartUI();
}
function removeFromCart(id) {
  cart = cart.filter(x=>x.id!==id);
  updateCartUI();
  showToast('Item removed from cart');
}
function renderPriceBreakdown() {
  const subtotal = cart.reduce((s,x)=>s+x.price*x.qty, 0);
  const discount = Math.round(subtotal * 0.05);
  const delivery = subtotal > 5000 ? 0 : 299;
  const total = subtotal - discount + delivery;
  document.getElementById('price-breakdown').innerHTML = `
    <div class="price-rows">
      <div class="price-row"><span>Subtotal (${cart.reduce((s,x)=>s+x.qty,0)} items)</span><span>₹${subtotal.toLocaleString('en-IN')}</span></div>
      <div class="price-row discount"><span>Member Discount (5%)</span><span>−₹${discount.toLocaleString('en-IN')}</span></div>
      <div class="price-row"><span>Delivery</span><span>${delivery===0?'<span style="color:#4ade80">Free</span>':'₹'+delivery}</span></div>
      <div class="price-row total"><span>Total</span><span>₹${total.toLocaleString('en-IN')}</span></div>
    </div>
  `;
}
function applyCoupon() {
  const code = document.getElementById('coupon-input').value.trim().toUpperCase();
  if (code === 'MYNTRA10') showToast('Coupon applied! Extra 10% off ✓', 'success');
  else if (code === 'FIRST15') showToast('Coupon applied! 15% off your first order ✓', 'success');
  else showToast('Invalid coupon code', 'error');
}
function checkout() {
  if (cart.length === 0) { showToast('Your cart is empty', 'error'); return; }
  showToast('Redirecting to checkout… ✓', 'success');
  setTimeout(() => { cart = []; updateCartUI(); toggleCart(); }, 1500);
}
function toggleCart() {
  document.getElementById('cart-drawer').classList.toggle('open');
}

/* ===== WISHLIST ===== */
function toggleWishlist(e, id) {
  e.stopPropagation();
  const p = PRODUCTS.find(x=>x.id===id);
  if (wishlist.has(id)) {
    wishlist.delete(id);
    showToast(`Removed from wishlist`);
  } else {
    wishlist.add(id);
    showToast(`${p.name} saved to wishlist ♥`, 'success');
  }
  document.querySelectorAll(`[onclick*="toggleWishlist(event,${id})"]`).forEach(btn => {
    btn.classList.toggle('active', wishlist.has(id));
    btn.innerHTML = wishlist.has(id) ? '♥' : '♡';
  });
}

/* ===== QUICK MODAL ===== */
function openModal(id) {
  const p = PRODUCTS.find(x=>x.id===id);
  if (!p) return;
  currentModal = p;
  document.getElementById('modal-brand').textContent = p.brand;
  document.getElementById('modal-name').textContent = p.name;
  const disc = Math.round((1-p.price/p.original)*100);
  document.getElementById('modal-price').textContent = `₹${p.price.toLocaleString('en-IN')}`;
  document.getElementById('modal-orig').textContent = `₹${p.original.toLocaleString('en-IN')}`;
  document.getElementById('modal-discount').textContent = `${disc}% off`;
  document.getElementById('modal-main-img').src = p.imgs[0];
  document.getElementById('modal-strip').innerHTML = p.imgs.map((img,i) =>
    `<img class="gallery-thumb${i===0?' active':''}" src="${img}" onclick="switchImg('${img}',this)" alt="">`
  ).join('');
  document.getElementById('modal-sizes').innerHTML = p.sizes.map((s,i) =>
    `<button class="size-btn${i===0?' active':''}" onclick="selectSize(this)">${s}</button>`
  ).join('');
  document.getElementById('modal-colors').innerHTML = p.colors.map((c,i) =>
    `<div class="color-dot${i===0?' active':''}" style="background:${c}" onclick="selectColor(this)"></div>`
  ).join('');
  document.getElementById('quick-modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  document.getElementById('quick-modal').classList.remove('open');
  document.body.style.overflow = '';
  currentModal = null;
}
function switchImg(src, el) {
  document.getElementById('modal-main-img').src = src;
  document.querySelectorAll('.gallery-thumb').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
}
function selectSize(btn) {
  document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}
function selectColor(dot) {
  document.querySelectorAll('.color-dot').forEach(d => d.classList.remove('active'));
  dot.classList.add('active');
}
function addFromModal() {
  if (currentModal) { addToCart(currentModal.id); closeModal(); }
}

/* ===== TOAST ===== */
function showToast(msg, type = '') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = msg;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.animation = 'toastOut 0.3s ease forwards';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

/* ===== SEARCH ===== */
function toggleSearch() {
  const overlay = document.getElementById('search-overlay');
  overlay.classList.toggle('open');
  if (overlay.classList.contains('open')) {
    document.getElementById('search-input').focus();
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = '';
  }
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeModal();
    toggleSearchClose();
    closeMobileNav();
  }
});
function toggleSearchClose() {
  const overlay = document.getElementById('search-overlay');
  if (overlay.classList.contains('open')) { overlay.classList.remove('open'); document.body.style.overflow = ''; }
}

/* ===== THEME ===== */
function toggleTheme() {
  isDark = !isDark;
  document.documentElement.setAttribute('data-theme', isDark?'dark':'light');
  document.getElementById('theme-btn').textContent = isDark ? '🌙' : '☀️';
  showToast(isDark ? 'Dark mode on' : 'Light mode on');
}

/* ===== MOBILE NAV ===== */
function toggleMobileNav() {
  document.getElementById('mobile-nav').classList.toggle('open');
}
function closeMobileNav() {
  document.getElementById('mobile-nav').classList.remove('open');
}

/* ===== SCROLL REVEAL ===== */
function initScrollReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

/* ===== NAV SCROLL ===== */
function initNavScroll() {
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50);
  });
}

/* ===== PLP PAGE ===== */
function showPLP(category) {
  const plp = document.getElementById('plp-page');
  plp.classList.add('show');
  document.getElementById('plp-title').textContent = category;

  // Filter products by category
  const filterFn = CATEGORY_MAP[category];
  let filtered = filterFn ? PRODUCTS.filter(filterFn) : PRODUCTS;

  // If no products found for this category, show all
  if (filtered.length === 0) filtered = PRODUCTS;

  document.getElementById('plp-item-count').textContent = `Showing ${filtered.length} pieces in ${category}`;
  const grid = document.getElementById('plp-grid');
  grid.innerHTML = filtered.map(p => renderProductCard(p)).join('');
  document.body.style.overflow = 'hidden';
  plp.scrollTo(0,0);
  initScrollReveal();
}

function closePLP() {
  document.getElementById('plp-page').classList.remove('show');
  document.body.style.overflow = '';
}
function sortProducts(val) {
  showToast(`Sorted by: ${val}`);
}

/* ===== AUTH ===== */
function showAuth() {
  document.getElementById('auth-page').classList.add('show');
  document.body.style.overflow = 'hidden';
}
function closeAuth() {
  document.getElementById('auth-page').classList.remove('show');
  document.body.style.overflow = '';
}
function switchAuthTab(tab, el) {
  document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('auth-login').style.display = tab==='login'?'flex':'none';
  document.getElementById('auth-signup').style.display = tab==='signup'?'flex':'none';
}
function handleLogin() { showToast('Signed in successfully ✓', 'success'); closeAuth(); }
function handleSignup() { showToast('Account created! Welcome to Myntra ✓', 'success'); closeAuth(); }
function socialAuth(provider) { showToast(`Signing in with ${provider}…`); setTimeout(closeAuth, 1000); }

/* ===== ADMIN ===== */
function showAdmin() {
  document.getElementById('admin-page').classList.add('show');
  document.body.style.overflow = 'hidden';
}
function closeAdmin() {
  document.getElementById('admin-page').classList.remove('show');
  document.body.style.overflow = '';
}

/* ===== HOME ===== */
function showHome() {
  closePLP();
  closeAdmin();
  document.getElementById('auth-page').classList.remove('show');
  document.body.style.overflow = '';
  window.scrollTo({top:0,behavior:'smooth'});
}

/* ===== NEWSLETTER ===== */
function handleNewsletter(e) {
  e.preventDefault();
  showToast('You\'re on the list. Welcome to the circle. ✓', 'success');
  e.target.reset();
}

/* ===== FILTER TOGGLE ===== */
document.querySelectorAll('.filter-option').forEach(opt => {
  opt.addEventListener('click', () => opt.classList.toggle('checked'));
});

/* ===== KEYBOARD ===== */
document.getElementById('search-input').addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    const val = e.target.value.trim();
    if (val) { toggleSearchClose(); showPLP(val); }
  }
});
