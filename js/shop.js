'use strict';

const allProducts = [
  { id: 'n1', brand: 'Numbuzin', name: 'Rose PDRN Collagen Plumping Serum 30ml', price: 21.60 },
  { id: 'n2', brand: 'Numbuzin', name: 'No.3 Glazed Glass Serum 50ml', price: 18.90 },
  { id: 'n3', brand: 'Numbuzin', name: 'No.5 Vitamin Niacinamide Concentrated Serum 50ml', price: 17.28 },
  { id: 'n4', brand: 'Numbuzin', name: 'No.9 Super Sticky Jelly Cleanser 150ml', price: 14.40 },
  { id: 'n5', brand: 'Numbuzin', name: 'No.1 Pure Hyaluronic Acid Serum 50ml', price: 15.84 },
  { id: 'n6', brand: 'Numbuzin', name: 'No.7 Barrier Relief Serum 50ml', price: 19.44 },
  { id: 'a1', brand: 'ABIB', name: 'Modeling Creme Mask Heartleaf Scoop 71g', price: 4.32 },
  { id: 'a2', brand: 'ABIB', name: 'Bright Force Serum 13.0 Pump 30ml', price: 18.36 },
  { id: 'a3', brand: 'ABIB', name: 'Glutathiosome Dark Spot Pad Vita Touch 250ml', price: 14.04 },
  { id: 'a4', brand: 'ABIB', name: 'Glutathiosome CC Sunscreen SPF50+ PA++++ 40ml', price: 15.12 },
  { id: 'a5', brand: 'ABIB', name: 'Jericho Rose Essence 100ml', price: 22.68 },
  { id: 'a6', brand: 'ABIB', name: 'Heartleaf Mild Liquid Sunscreen SPF50+ 30ml', price: 13.50 },
];

let activeFilter = 'all';
let activeSort = 'default';

function getFilteredSorted() {
  let list = activeFilter === 'all'
    ? [...allProducts]
    : allProducts.filter(p => p.brand === activeFilter);

  if (activeSort === 'price-asc') list.sort((a, b) => a.price - b.price);
  else if (activeSort === 'price-desc') list.sort((a, b) => b.price - a.price);
  else if (activeSort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));

  return list;
}

function renderShopGrid() {
  const container = document.getElementById('shop-grid');
  if (!container) return;
  const products = getFilteredSorted();

  container.innerHTML = products.map(p => `
    <div class="product-card animate-on-scroll in-view">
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

document.addEventListener('DOMContentLoaded', () => {
  renderShopGrid();

  document.querySelectorAll('.filter-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      renderShopGrid();
    });
  });

  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      activeSort = sortSelect.value;
      renderShopGrid();
    });
  }
});
