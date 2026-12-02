const cartList = document.getElementById("cartList");
const cartSubtotal = document.getElementById("cartSubtotal");
const cartTax = document.getElementById("cartTax");
const cartTotal = document.getElementById("cartTotal");
const clearCartButton = document.getElementById("clearCart");

function renderCart() {
  const items = SkinifyStore.orderState.items;

  if (!items.length) {
    cartList.innerHTML = `
      <p class="empty-order">Your cart is empty. Add products from the catalog or detail view.</p>
    `;
  } else {
    cartList.innerHTML = items
      .map((item) => {
        const discountedPrice = SkinifyStore.getItemPrice(item);
        const isOnSale = item.category === "Body Care";
        const priceDisplay = isOnSale
          ? `<span class="cart-sale-price">${SkinifyStore.formatMoney(discountedPrice)}</span>
             <span class="cart-original-price">${SkinifyStore.formatMoney(item.price)}</span>
             <span class="cart-discount-badge">-20%</span>`
          : `<span>${SkinifyStore.formatMoney(item.price)} each</span>`;
        return `
          <div class="order-item cart-item">
            <img src="${item.image}" alt="${item.name}" class="checkout-item-image" />
            <div>
              <strong>${item.name}</strong>
              <span>${item.category}</span>
              <div class="cart-price-row">${priceDisplay}</div>
            </div>
            <div>
              <button type="button" data-decrease="${item.id}">-</button>
              <input type="number" min="1" value="${item.quantity}" data-quantity="${item.id}" />
              <button type="button" data-remove="${item.id}">Remove</button>
            </div>
          </div>
        `;
      })
      .join("");

    cartList.querySelectorAll("button[data-decrease]").forEach((button) => {
      button.addEventListener("click", () => {
        const item = SkinifyStore.orderState.items.find(
          (entry) => entry.id === button.dataset.decrease,
        );
        if (!item) return;
        const nextQuantity = item.quantity - 1;
        if (nextQuantity <= 0) {
          SkinifyStore.removeOrderItem(item.id);
        } else {
          SkinifyStore.updateOrderQuantity(item.id, nextQuantity);
        }
        renderCart();
      });
    });

    cartList.querySelectorAll("input[data-quantity]").forEach((input) => {
      input.addEventListener("change", () => {
        SkinifyStore.updateOrderQuantity(
          input.dataset.quantity,
          Number(input.value),
        );
        renderCart();
      });
    });

    cartList.querySelectorAll("button[data-remove]").forEach((button) => {
      button.addEventListener("click", () => {
        SkinifyStore.removeOrderItem(button.dataset.remove);
        renderCart();
      });
    });
  }

  const bill = SkinifyStore.calculateBill();
  cartSubtotal.textContent = SkinifyStore.formatMoney(bill.subtotal);
  cartTax.textContent = SkinifyStore.formatMoney(bill.tax);
  cartTotal.textContent = SkinifyStore.formatMoney(bill.total);

  const cartDiscountRow = document.getElementById("cartDiscountRow");
  const cartDiscount = document.getElementById("cartDiscount");
  if (cartDiscountRow && cartDiscount) {
    if (bill.discount > 0) {
      cartDiscountRow.style.display = "";
      cartDiscount.textContent = `-${SkinifyStore.formatMoney(bill.discount)}`;
    } else {
      cartDiscountRow.style.display = "none";
    }
  }
}

clearCartButton.addEventListener("click", () => {
  SkinifyStore.clearOrder();
  renderCart();
});

renderCart();
