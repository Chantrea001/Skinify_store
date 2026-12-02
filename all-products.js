const productGrid = document.getElementById("productGrid");
const productTypeSelect = document.getElementById("productTypeSelect");
const searchInput = document.getElementById("searchInput");
const products = SkinifyStore.allProducts;

function renderProductTypes() {
  SkinifyStore.ProductTypes.forEach((type) => {
    const option = document.createElement("option");
    option.value = type;
    option.textContent = type;
    productTypeSelect.appendChild(option);
  });
}

function renderProducts(list) {
  productGrid.innerHTML = "";
  const items = list.length ? list : products;

  if (!items.length) {
    productGrid.innerHTML = "<p class='empty-order'>No products found.</p>";
    return;
  }

  items.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <div class="product-image-wrap">
        <img src="${product.image}" alt="${product.name}" />
      </div>
      <div>
        <h3>${product.name}</h3>
        <p>${product.category}</p>
        <p>Stock: ${SkinifyStore.getStock(product.id)}</p>
      </div>
      <div class="product-meta">
        ${(() => {
          const discPrice = SkinifyStore.getItemPrice(product);
          const onSale = product.category === 'Body Care';
          return onSale
            ? `<div class="product-price-col">`
              + `<span class="price">$${discPrice.toFixed(2)}</span>`
              + `<span class="product-original-price">$${product.price.toFixed(2)}</span>`
              + `<span class="product-sale-badge">-20%</span>`
              + `</div>`
            : `<span class="price">$${product.price.toFixed(2)}</span>`;
        })()}
        <span>⭐ ${product.rating.toFixed(1)}</span>
      </div>
      <a href="product-detail.html?id=${product.id}" class="product-link">View details</a>
      <button type="button" data-id="${product.id}" ${SkinifyStore.getStock(product.id) > 0 ? "" : "disabled"}>${SkinifyStore.getStock(product.id) > 0 ? "Add to cart" : "Out of stock"}</button>
    `;

    card.querySelector("button[data-id]").addEventListener("click", (e) => {
      SkinifyStore.addOrderItem(product);
      const btn = e.currentTarget;
      const orig = btn.textContent;
      btn.textContent = "Added ✓";
      btn.disabled = true;
      setTimeout(() => { btn.textContent = orig; btn.disabled = false; }, 1200);
    });

    productGrid.appendChild(card);
  });
}

function filterProducts() {
  const type = productTypeSelect.value;
  const query = searchInput.value.trim().toLowerCase();
  let filtered = products;

  if (type !== "all") {
    filtered = filtered.filter((product) => product.category === type);
  }

  if (query) {
    filtered = filtered.filter(
      (product) =>
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query),
    );
  }

  renderProducts(filtered);
}

renderProductTypes();

const urlParams = new URLSearchParams(window.location.search);
const urlCategory = urlParams.get("category");
if (urlCategory && SkinifyStore.ProductTypes.includes(urlCategory)) {
  productTypeSelect.value = urlCategory;
}

filterProducts();

productTypeSelect.addEventListener("change", filterProducts);
searchInput.addEventListener("input", filterProducts);
