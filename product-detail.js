const detailContainer = document.getElementById("detailContainer");
const queryParams = new URLSearchParams(window.location.search);
const productId = queryParams.get("id");
const product = SkinifyStore.getProductById(productId);

function getIngredients(productCategory) {
  const ingredientsByCategory = {
    "Sun Care": ["Zinc oxide", "Aloe vera", "Vitamin E"],
    "Lip Care": ["Shea butter", "Jojoba oil", "Candelilla wax"],
    "Body Care": ["Glycerin", "Coconut extract", "Ceramides"],
    "Skin Care": ["Niacinamide", "Hyaluronic acid", "Panthenol"],
    Mask: ["Kaolin clay", "Green tea extract", "Botanical water"],
    "Eye Care": ["Caffeine", "Peptides", "Cucumber extract"],
  };

  return (
    ingredientsByCategory[productCategory] || [
      "Skin-friendly base",
      "Botanical extracts",
      "Moisturizing agents",
    ]
  );
}

function getReviewHighlight(productItem) {
  const reviewTemplates = [
    "Leaves skin feeling comfortable and fresh.",
    "Feels lightweight and works well in a daily routine.",
    "A reliable option with a smooth finish and good results.",
  ];

  return reviewTemplates[
    productItem.rating >= 4.8 ? 0 : productItem.rating >= 4.6 ? 1 : 2
  ];
}

if (!product) {
  detailContainer.innerHTML = `
    <div>
      <p class="empty-order">Product not found.</p>
      <a href="all-products.html" class="view-all">Back to all products</a>
    </div>
  `;
} else {
  const discountedPrice = SkinifyStore.getItemPrice(product);
  const isOnSale = product.category === "Body Care";
  const priceHTML = isOnSale
    ? `<div class="detail-price-row">
        <span class="price">${SkinifyStore.formatMoney(discountedPrice)}</span>
        <span class="detail-original-price">${SkinifyStore.formatMoney(product.price)}</span>
        <span class="detail-discount-badge">20% OFF</span>
       </div>`
    : `<p class="price">${SkinifyStore.formatMoney(product.price)}</p>`;

  detailContainer.innerHTML = `
    <img class="detail-image" src="${product.image}" alt="${product.name}" />
    <div class="detail-meta">
      <h1>${product.name}</h1>
      ${priceHTML}
      <p><strong>Category:</strong> ${product.category}</p>
      <p><strong>Stock:</strong> ${SkinifyStore.getStock(product.id)}</p>
      <p><strong>Rating:</strong> ${product.rating.toFixed(1)} ★ (${product.reviews} reviews)</p>
      <p>${product.description}</p>
      <div class="detail-info-block">
        <h2>Ingredients</h2>
        <ul class="ingredient-list">
          ${getIngredients(product.category)
            .map((ingredient) => `<li>${ingredient}</li>`)
            .join("")}
        </ul>
      </div>
      <div class="detail-info-block">
        <h2>Reviews</h2>
        <p class="review-summary">
          ${product.rating.toFixed(1)} out of 5 from ${product.reviews} buyers.
        </p>
        <div class="review-card">
          <strong>Customer highlight</strong>
          <p>${getReviewHighlight(product)}</p>
        </div>
      </div>
      <div class="detail-actions">
        <button id="addToCart" ${SkinifyStore.getStock(product.id) > 0 ? "" : "disabled"}>Add to cart</button>
        <button id="checkoutNow" ${SkinifyStore.getStock(product.id) > 0 ? "" : "disabled"}>Checkout</button>
        <a href="all-products.html">Back to all products</a>
      </div>
    </div>
  `;

  document.getElementById("addToCart").addEventListener("click", () => {
    SkinifyStore.addOrderItem(product);
    const btn = document.getElementById("addToCart");
    const orig = btn.textContent;
    btn.textContent = "Added to cart ✓";
    btn.disabled = true;
    setTimeout(() => { btn.textContent = orig; btn.disabled = false; }, 1400);
  });

  document.getElementById("checkoutNow").addEventListener("click", () => {
    SkinifyStore.addOrderItem(product);
    window.location.href = "checkout.html";
  });
}
