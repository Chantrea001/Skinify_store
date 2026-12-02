const historyGrid = document.getElementById("historyGrid");
const clearHistoryButton = document.getElementById("clearHistory");

function renderHistory() {
  const orders = SkinifyStore.getOrderHistory();

  if (!orders.length) {
    historyGrid.innerHTML = `
      <div class="history-empty">
        <p class="empty-order">No order history yet. Place an order to see it here.</p>
        <a href="all-products.html" class="view-all">Shop now</a>
      </div>
    `;
    return;
  }

  historyGrid.innerHTML = orders
    .slice()
    .reverse()
    .map((order) => {
      const itemList = order.items
        .map(
          (item) => `<li>${item.quantity} × ${item.name} — ${SkinifyStore.formatMoney(SkinifyStore.getItemPrice(item))}</li>`,
        )
        .join("");

      return `
        <article class="history-order-row">
          <div class="history-order-main">
            <div>
              <h3>Order ${order.orderNumber}</h3>
              <p>${new Date(order.placedAt).toLocaleString()}</p>
            </div>
            <div class="history-order-total">${SkinifyStore.formatMoney(order.bill.total)}</div>
          </div>
          <div class="history-order-meta">
            <span>${order.items.length} item(s)</span>
            <span>${order.customer?.name || "Customer"}</span>
          </div>
          <div class="order-history-items">
            <ul>${itemList}</ul>
          </div>
        </article>
      `;
    })
    .join("");
}

clearHistoryButton.addEventListener("click", () => {
  SkinifyStore.clearOrderHistory();
  renderHistory();
});

renderHistory();
