const categories = [
  { name: "Body Care", emoji: "🧼", bg: "#FFE8FF" },
  { name: "Skin Oils", emoji: "💆", bg: "#FFF5E8" },
  { name: "Skin Care", emoji: "✨", bg: "#E8F5FF" },
  { name: "Lip Care", emoji: "💄", bg: "#FFE8F2" },
];

const todayProducts = SkinifyStore.defaultProducts;

const categoriesContainer = document.getElementById("categories");
const productGrid = document.getElementById("productGrid");
const productTypeSelect = document.getElementById("productTypeSelect");
const resetFilterButton = document.getElementById("resetFilter");
const orderList = document.getElementById("orderList");
const orderSubtotal = document.getElementById("orderSubtotal");
const orderTax = document.getElementById("orderTax");
const orderTotal = document.getElementById("orderTotal");
const clearOrderButton = document.getElementById("clearOrder");

const hasCollectionLayout =
  categoriesContainer &&
  productGrid &&
  productTypeSelect &&
  resetFilterButton &&
  orderList &&
  orderSubtotal &&
  orderTax &&
  orderTotal &&
  clearOrderButton;

function renderCategories() {
  categories.forEach((category) => {
    const card = document.createElement("div");
    card.className = "category-chip";
    card.style.background = category.bg;
    card.innerHTML = `
      <span>${category.emoji}</span>
      <p>${category.name}</p>
    `;
    categoriesContainer.appendChild(card);
  });
}

function renderProducts(products) {
  productGrid.innerHTML = "";
  const list = products.length ? products : todayProducts;

  list.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <div>
        <h3>${product.name}</h3>
        <p>${product.category}</p>
      </div>
      <div class="product-meta">
        <span class="price">$${product.price.toFixed(2)}</span>
        <span>⭐ ${product.rating.toFixed(1)}</span>
      </div>
      <a href="product-detail.html?id=${product.id}" class="product-link">See details</a>
      <button type="button" data-id="${product.id}">Add to cart</button>
    `;

    card.querySelector("button").addEventListener("click", () => {
      SkinifyStore.addOrderItem(product);
      updateOrderSummary();
    });

    productGrid.appendChild(card);
  });
}

function renderProductTypes() {
  SkinifyStore.ProductTypes.forEach((type) => {
    const option = document.createElement("option");
    option.value = type;
    option.textContent = type;
    productTypeSelect.appendChild(option);
  });
}

function filterProducts() {
  const filter = productTypeSelect.value;
  if (filter === "all") {
    renderProducts(todayProducts);
    return;
  }

  const filtered = todayProducts.filter(
    (product) => product.category === filter,
  );
  renderProducts(filtered);
}

function updateOrderSummary() {
  orderList.innerHTML = "";
  const order = SkinifyStore.orderState.items;
  if (!order.length) {
    orderList.innerHTML =
      '<p class="empty-order">No items yet. Add a product to see the bill.</p>';
  }

  order.forEach((item) => {
    const orderItem = document.createElement("div");
    orderItem.className = "order-item";
    orderItem.innerHTML = `
      <div>
        <strong>${item.name}</strong>
        <span>${item.category}</span>
        <span>${SkinifyStore.formatMoney(item.price)} each</span>
      </div>
      <div>
        <button type="button" data-decrease="${item.id}">-</button>
        <input type="number" min="1" value="${item.quantity}" data-id="${item.id}" />
        <button type="button" data-remove="${item.id}">Remove</button>
      </div>
    `;

    orderItem
      .querySelector("button[data-decrease]")
      .addEventListener("click", () => {
        const nextQuantity = item.quantity - 1;
        if (nextQuantity <= 0) {
          SkinifyStore.removeOrderItem(item.id);
        } else {
          SkinifyStore.updateOrderQuantity(item.id, nextQuantity);
        }
        updateOrderSummary();
      });

    orderItem.querySelector("input").addEventListener("change", (event) => {
      const target = event.target;
      const quantity = Number(target.value);
      SkinifyStore.updateOrderQuantity(item.id, quantity);
      updateOrderSummary();
    });

    orderItem.querySelector("button").addEventListener("click", () => {
      SkinifyStore.removeOrderItem(item.id);
      updateOrderSummary();
    });

    orderList.appendChild(orderItem);
  });

  const bill = SkinifyStore.calculateBill();
  orderSubtotal.textContent = SkinifyStore.formatMoney(bill.subtotal);
  orderTax.textContent = SkinifyStore.formatMoney(bill.tax);
  orderTotal.textContent = SkinifyStore.formatMoney(bill.total);
}

if (hasCollectionLayout) {
  renderCategories();
  renderProductTypes();
  renderProducts(todayProducts);
  updateOrderSummary();

  productTypeSelect.addEventListener("change", filterProducts);
  resetFilterButton.addEventListener("click", () => {
    productTypeSelect.value = "all";
    filterProducts();
  });
  clearOrderButton.addEventListener("click", () => {
    SkinifyStore.clearOrder();
    updateOrderSummary();
  });
}

// ── Home screen featured products ─────────────────────────────
const BODY_CARE_DISCOUNT = 0.20;

function getDiscountedPrice(product) {
  if (product.category === "Body Care") {
    return product.price * (1 - BODY_CARE_DISCOUNT);
  }
  return null;
}

function renderHomeFeatured() {
  const grid = document.getElementById("homeFeaturedGrid");
  if (!grid) return;

  // Pick 4 featured: 2 Body Care (sale) + 2 top-rated others
  const bodyCare = SkinifyStore.allProducts
    .filter(p => p.category === "Body Care")
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 2);

  const others = SkinifyStore.allProducts
    .filter(p => p.category !== "Body Care")
    .sort((a, b) => b.reviews - a.reviews)
    .slice(0, 2);

  const featured = [...bodyCare, ...others];

  featured.forEach(product => {
    const discounted = getDiscountedPrice(product);
    const priceHTML = discounted
      ? `<span class="home-product-price">$${discounted.toFixed(2)}</span>
         <span class="home-product-original-price">$${product.price.toFixed(2)}</span>
         <span class="home-product-discount-badge">-20%</span>`
      : `<span class="home-product-price">$${product.price.toFixed(2)}</span>`;

    const card = document.createElement("a");
    card.className = "home-product-card";
    card.href = `product-detail.html?id=${product.id}`;
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <div class="home-product-info">
        <p class="home-product-name">${product.name}</p>
        <div class="home-product-price-row">${priceHTML}</div>
      </div>
    `;
    grid.appendChild(card);
  });
}

renderHomeFeatured();
