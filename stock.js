const stockForm = document.getElementById('stockForm');
const stockProductSelect = document.getElementById('stockProductSelect');
const stockList = document.getElementById('stockList');
const stockError = document.getElementById('stockError');
const stockSuccess = document.getElementById('stockSuccess');

function renderStockProducts() {
  stockProductSelect.innerHTML = '';
  SkinifyStore.allProducts.forEach((product) => {
    const option = document.createElement('option');
    option.value = product.id;
    option.textContent = `${product.name} (${SkinifyStore.getStock(product.id)} in stock)`;
    stockProductSelect.appendChild(option);
  });
}

function renderStockList() {
  stockList.innerHTML = '';

  const products = SkinifyStore.allProducts.slice().sort((a, b) => a.name.localeCompare(b.name));
  if (!products.length) {
    stockList.innerHTML = '<p class="empty-order">No products available.</p>';
    return;
  }

  products.forEach((product) => {
    const row = document.createElement('div');
    row.className = 'admin-product-row';
    row.innerHTML = `
      <div class="admin-product-info">
        <strong>${product.name}</strong>
        <span>${product.category}</span>
      </div>
      <div class="admin-product-info">
        <strong>${SkinifyStore.getStock(product.id)}</strong>
        <span>Current stock</span>
      </div>
    `;
    stockList.appendChild(row);
  });
}

stockForm.addEventListener('submit', (event) => {
  event.preventDefault();
  stockError.hidden = true;
  stockSuccess.hidden = true;

  const formData = new FormData(stockForm);
  const productId = String(formData.get('productId') || '');
  const quantity = Number(formData.get('quantity'));

  if (!productId || !Number.isFinite(quantity) || quantity <= 0) {
    stockError.textContent = 'Please choose a product and enter a valid quantity.';
    stockError.hidden = false;
    return;
  }

  const product = SkinifyStore.getProductById(productId);
  if (!product) {
    stockError.textContent = 'Selected product was not found.';
    stockError.hidden = false;
    return;
  }

  SkinifyStore.setStock(productId, SkinifyStore.getStock(productId) + quantity);
  stockSuccess.textContent = `${quantity} units added to ${product.name}.`;
  stockSuccess.hidden = false;
  stockForm.reset();
  renderStockProducts();
  renderStockList();
});

renderStockProducts();
renderStockList();
