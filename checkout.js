const checkoutItems = document.getElementById("checkoutItems");
const checkoutSubtotal = document.getElementById("checkoutSubtotal");
const checkoutTax = document.getElementById("checkoutTax");
const checkoutTotal = document.getElementById("checkoutTotal");
const checkoutForm = document.getElementById("checkoutForm");

const orderItems = SkinifyStore.orderState.items;

function renderCheckoutSummary() {
  if (!orderItems.length) {
    checkoutItems.innerHTML = `
      <p class="empty-order">Your cart is empty. Add a product before checkout.</p>
      <a href="all-products.html" class="view-all">Browse products</a>
    `;
    return;
  }

  checkoutItems.innerHTML = orderItems
    .map((item) => {
      const discountedPrice = SkinifyStore.getItemPrice(item);
      const isOnSale = item.category === "Body Care";
      const unitPriceHTML = isOnSale
        ? `<span class="cart-sale-price">${SkinifyStore.formatMoney(discountedPrice)}</span>
           <span class="cart-original-price">${SkinifyStore.formatMoney(item.price)}</span>
           <span class="cart-discount-badge">-20%</span>`
        : `<span>${SkinifyStore.formatMoney(item.price)}</span>`;
      return `
        <div class="checkout-item">
          <img src="${item.image}" alt="${item.name}" class="checkout-item-image" />
          <div>
            <strong>${item.name}</strong>
            <span>${item.category}</span>
            <div class="cart-price-row">${unitPriceHTML}</div>
          </div>
          <div>
            <span>${item.quantity} x ${SkinifyStore.formatMoney(discountedPrice)}</span>
            <strong>${SkinifyStore.formatMoney(discountedPrice * item.quantity)}</strong>
          </div>
        </div>
      `;
    })
    .join("");

  const bill = SkinifyStore.calculateBill();
  checkoutSubtotal.textContent = SkinifyStore.formatMoney(bill.subtotal);
  checkoutTax.textContent = SkinifyStore.formatMoney(bill.tax);
  checkoutTotal.textContent = SkinifyStore.formatMoney(bill.total);

  const checkoutDiscountRow = document.getElementById("checkoutDiscountRow");
  const checkoutDiscount = document.getElementById("checkoutDiscount");
  if (checkoutDiscountRow && checkoutDiscount) {
    if (bill.discount > 0) {
      checkoutDiscountRow.style.display = "";
      checkoutDiscount.textContent = `-${SkinifyStore.formatMoney(bill.discount)}`;
    } else {
      checkoutDiscountRow.style.display = "none";
    }
  }
}

checkoutForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!orderItems.length) {
    alert("Your cart is empty.");
    return;
  }

  if (!SkinifyStore.reduceStockForOrder(orderItems)) {
    alert(
      "Some items are out of stock. Please update your cart and try again.",
    );
    renderCheckoutSummary();
    return;
  }

  const formData = new FormData(checkoutForm);
  const customer = {
    name: formData.get("name"),
    phone: formData.get("phone"),
    address: formData.get("address"),
    paymentMethod: formData.get("paymentMethod"),
  };

  const bill = SkinifyStore.calculateBill();
  const orderNumber = `SK-${Date.now().toString().slice(-6)}`;
  const order = {
    orderNumber,
    customer,
    items: orderItems.map((item) => ({ ...item })),
    bill,
    placedAt: new Date().toISOString(),
  };

  localStorage.setItem("skinifyLatestOrder", JSON.stringify(order));
  SkinifyStore.addOrderToHistory(order);
  SkinifyStore.clearOrder();
  window.location.href = "order-confirmation.html";
});

renderCheckoutSummary();
