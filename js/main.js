'use strict';

/* =============================================
   DATA
   ============================================= */

const numbuzinProducts = [
  { id: 'n1', brand: 'Numbuzin', name: 'Rose PDRN Collagen Plumping Serum 30ml', price: 21.60 },
  { id: 'n2', brand: 'Numbuzin', name: 'No.3 Glazed Glass Serum 50ml', price: 18.90 },
  { id: 'n3', brand: 'Numbuzin', name: 'No.5 Vitamin Niacinamide Concentrated Serum 50ml', price: 17.28 },
  { id: 'n4', brand: 'Numbuzin', name: 'No.9 Super Sticky Jelly Cleanser 150ml', price: 14.40 },
];

const abibProducts = [
  { id: 'a1', brand: 'ABIB', name: 'Modeling Creme Mask Heartleaf Scoop 71g', price: 4.32 },
  { id: 'a2', brand: 'ABIB', name: 'Bright Force Serum 13.0 Pump 30ml', price: 18.36 },
  { id: 'a3', brand: 'ABIB', name: 'Glutathiosome Dark Spot Pad Vita Touch 250ml', price: 14.04 },
  { id: 'a4', brand: 'ABIB', name: 'Glutathiosome CC Sunscreen SPF50+ PA++++ 40ml', price: 15.12 },
];

const faqs = [
  {
    q: 'What is your return policy?',
    a: 'We accept returns within 30 days of delivery on most items. Products must be unused and in their original packaging. Certain final-sale items are non-refundable — these will be clearly marked at time of purchase.'
  },
  {
    q: 'Are any items final sale?',
    a: 'Yes. Items marked "Final Sale" at checkout cannot be returned or exchanged. Please review product descriptions carefully before purchasing.'
  },
  {
    q: 'How long does shipping take?',
    a: 'Domestic orders typically arrive within 5–10 business days. International delivery times vary by destination. You will receive a tracking link as soon as your order ships.'
  },
  {
    q: 'Where are your products manufactured?',
    a: 'Our products are manufactured both locally and internationally. We carefully vet every brand partner to ensure formulations meet our quality and safety standards.'
  },
  {
    q: 'How much does shipping cost?',
    a: 'Shipping costs are calculated at checkout based on your location and order weight. We offer free shipping on all domestic orders over $50.'
  },
  {
    q: 'Do you ship internationally?',
    a: 'Yes, we ship to most countries worldwide. International shipping rates and estimated delivery windows are shown at checkout before you complete your purchase.'
  },
];

/* =============================================
   CART STATE
   ============================================= */

let cart = JSON.parse(localStorage.getItem('ruya_cart') || '[]');

function saveCart() {
  localStorage.setItem('ruya_cart', JSON.stringify(cart));
}

function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const badge = document.querySelector('.cart-count');
  badge.textContent = count;
  badge.classList.toggle('visible', count > 0);
}

function addToCart(product) {
  const existing = cart.find(i => i.id === product.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  saveCart();
  updateCartCount();
  renderCartItems();
  openCart();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  updateCartCount();
  renderCartItems();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) { removeFromCart(id); return; }
  saveCart();
  updateCartCount();
  renderCartItems();
}

function renderCartItems() {
  const container = document.getElementById('cart-items');
  const footer = document.getElementById('cart-footer');
  const totalEl = document.getElementById('cart-total-price');

  if (!cart.length) {
    container.innerHTML = '<p class="cart-empty">Your cart is empty.</p>';
    footer.style.display = 'none';
    return;
  }

  footer.style.display = 'block';

  let total = 0;
  container.innerHTML = cart.map(item => {
    total += item.price * item.qty;
    return `
      <div class="cart-item">
        <div class="cart-item-img">${item.brand}<br/>${item.name.split(' ').slice(0, 3).join(' ')}</div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">$${item.price.toFixed(2)}</div>
          <div class="cart-item-qty">
            <button class="qty-btn" onclick="changeQty('${item.id}', -1)">−</button>
            <span>${item.qty}</span>
            <button class="qty-btn" onclick="changeQty('${item.id}', 1)">+</button>
          </div>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart('${item.id}')" aria-label="Remove">✕</button>
      </div>
    `;
  }).join('');

  totalEl.textContent = '$' + total.toFixed(2);
}

/* =============================================
   CART DRAWER
   ============================================= */

function openCart() {
  document.getElementById('cart-drawer').classList.add('open');
  document.getElementById('cart-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cart-drawer').classList.remove('open');
  document.getElementById('cart-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

/* =============================================
   PRODUCT CARD RENDERER
   ============================================= */

function renderProducts(products, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = products.map(p => `
    <div class="product-card">
      <div class="product-card-image">${p.brand}<br/>${p.name.split(' ').slice(0, 4).join(' ')}</div>
      <div class="product-card-body">
        <div class="product-card-brand">${p.brand}</div>
        <div class="product-card-name">${p.name}</div>
        <div class="product-card-price">$${p.price.toFixed(2)}</div>
      </div>
      <div class="product-card-footer">
        <button class="btn btn-outline" onclick="addToCart(${JSON.stringify(p).replace(/"/g, '&quot;')})">Add to Cart</button>
      </div>
    </div>
  `).join('');
}

/* =============================================
   FAQ RENDERER
   ============================================= */

function renderFAQs() {
  const container = document.getElementById('faq-list');
  if (!container) return;
  container.innerHTML = faqs.map((faq, i) => `
    <div class="faq-item" id="faq-${i}">
      <button class="faq-question" onclick="toggleFAQ(${i})">
        ${faq.q}
        <span class="faq-icon">+</span>
      </button>
      <div class="faq-answer">${faq.a}</div>
    </div>
  `).join('');
}

function toggleFAQ(index) {
  const item = document.getElementById('faq-' + index);
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(el => el.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}

/* =============================================
   SEARCH
   ============================================= */

function toggleSearch() {
  const bar = document.getElementById('search-bar');
  const isOpen = bar.classList.contains('open');
  bar.classList.toggle('open', !isOpen);
  if (!isOpen) document.getElementById('search-input').focus();
}

/* =============================================
   MOBILE MENU
   ============================================= */

function toggleMobileMenu() {
  document.getElementById('mobile-nav').classList.toggle('open');
}

/* =============================================
   NEWSLETTER
   ============================================= */

function setupNewsletter() {
  const form = document.getElementById('newsletter-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    form.style.display = 'none';
    document.getElementById('newsletter-success').style.display = 'block';
  });
}

/* =============================================
   SCROLL ANIMATIONS
   ============================================= */

function setupScrollAnimations() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.value-card, .product-card, .faq-item').forEach(el => {
    el.classList.add('animate-on-scroll');
    observer.observe(el);
  });
}

/* =============================================
   INIT
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {
  renderProducts(numbuzinProducts, 'numbuzin-grid');
  renderProducts(abibProducts, 'abib-grid');
  renderFAQs();
  renderCartItems();
  updateCartCount();
  setupNewsletter();
  setupScrollAnimations();

  document.getElementById('search-toggle').addEventListener('click', toggleSearch);
  document.getElementById('search-close').addEventListener('click', toggleSearch);
  document.getElementById('cart-toggle').addEventListener('click', openCart);
  document.getElementById('cart-close').addEventListener('click', closeCart);
  document.getElementById('cart-overlay').addEventListener('click', closeCart);
  document.getElementById('mobile-menu-toggle').addEventListener('click', toggleMobileMenu);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeCart(); toggleSearch(); }
  });
});
