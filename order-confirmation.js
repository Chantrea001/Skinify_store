const confirmationCard = document.getElementById("confirmationCard");
let order = null;

const escapeHTML = (value) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;");

function calculateBillFromItems(items) {
  let subtotal = 0;
  let discount = 0;

  items.forEach((item) => {
    const original = item.price * item.quantity;
    const discounted = SkinifyStore.getItemPrice(item) * item.quantity;
    subtotal += discounted;
    discount += original - discounted;
  });

  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  return { subtotal, discount, tax, total };
}

function formatDate(value) {
  const date = new Date(value);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

try {
  order = JSON.parse(localStorage.getItem("skinifyLatestOrder") || "null");
} catch {
  order = null;
}

if (!order) {
  const history = window.SkinifyStore.getOrderHistory();
  if (history.length) {
    order = history[history.length - 1];
  }
}

if (!order) {
  confirmationCard.innerHTML = `
    <p class="greeting">Order confirmation</p>
    <h1 class="title">No recent order was found.</h1>
    <p class="stock-control-copy">Return to the home screen or browse products to start a new purchase.</p>
    <div class="detail-actions">
      <a href="index.html">Home</a>
      <a href="all-products.html">Products</a>
    </div>
  `;
} else {
  const orderItems = Array.isArray(order.items) ? order.items : [];
  const bill = order.bill || calculateBillFromItems(orderItems);
  const invoiceDate = new Date(order.placedAt || Date.now());
  const dueDate = new Date(invoiceDate);
  dueDate.setDate(invoiceDate.getDate() + 7);

  const orderImageList = orderItems
    .map(
      (item) => `
          <div class="confirmation-item">
            <img src="${item.image}" alt="${item.name}" class="confirmation-item-image" />
            <div>
              <strong>${escapeHTML(item.name)}</strong>
              <span>${item.quantity} item(s)</span>
            </div>
          </div>
        `,
    )
    .join("");

  const invoiceRows = orderItems
    .map((item) => {
      const unitPrice = SkinifyStore.getItemPrice(item);
      const lineTotal = unitPrice * item.quantity;
      return `
        <tr>
          <td>${escapeHTML(item.name)}</td>
          <td>${escapeHTML(item.category || "Beauty")}</td>
          <td>${item.quantity}</td>
          <td>${SkinifyStore.formatMoney(unitPrice)}</td>
          <td>${SkinifyStore.formatMoney(lineTotal)}</td>
        </tr>
      `;
    })
    .join("");

  confirmationCard.innerHTML = `
    <p class="greeting">Order confirmation</p>
    <h1 class="title">Thank you for your purchase!</h1>
    <p class="stock-control-copy">Your order has been placed successfully.</p>
    <div class="confirmation-badge">Order number ${escapeHTML(order.orderNumber)}</div>

    <div class="confirmation-items">${orderImageList}</div>

    <div class="confirmation-summary">
      <div>
        <strong>Name</strong>
        <span>${escapeHTML(order.customer.name)}</span>
      </div>
      <div>
        <strong>Phone Number</strong>
        <span>${escapeHTML(order.customer.phone)}</span>
      </div>
      <div>
        <strong>Address</strong>
        <span>${escapeHTML(order.customer.address)}</span>
      </div>
      <div>
        <strong>Payment Method</strong>
        <span>${escapeHTML(order.customer.paymentMethod)}</span>
      </div>
      <div>
        <strong>Total</strong>
        <span>${SkinifyStore.formatMoney(order.bill?.total ?? bill.total)}</span>
      </div>
    </div>

    <section class="invoice-section">
      <div class="invoice-header">
        <div class="invoice-company">
          <div class="invoice-logo">S</div>
          <div>
            <strong>Skinify</strong>
            <span>123 Glow Avenue<br />New York, NY 10001<br />hello@skinify.com</span>
          </div>
        </div>
        <div class="invoice-meta">
          <h2>Invoice</h2>
          <p><strong>Invoice number:</strong> ${escapeHTML(order.orderNumber)}</p>
          <p><strong>Invoice date:</strong> ${formatDate(invoiceDate)}</p>
          <p><strong>Due date:</strong> ${formatDate(dueDate)}</p>
        </div>
      </div>

      <div class="invoice-billing-grid">
        <div>
          <h3>Billed to</h3>
          <p>${escapeHTML(order.customer.name)}</p>
          <p>${escapeHTML(order.customer.address)}</p>
          <p>${escapeHTML(order.customer.phone)}</p>
        </div>
        <div>
          <h3>Payment information</h3>
          <p><strong>Method:</strong> ${escapeHTML(order.customer.paymentMethod || "Card on file")}</p>
          <p><strong>Status:</strong> Paid</p>
          <p><strong>Reference:</strong> ${escapeHTML(order.orderNumber)}</p>
        </div>
      </div>

      <table class="invoice-table">
        <thead>
          <tr>
            <th>Item</th>
            <th>Category</th>
            <th>Qty</th>
            <th>Unit price</th>
            <th>Line total</th>
          </tr>
        </thead>
        <tbody>${invoiceRows}</tbody>
      </table>

      <div class="invoice-totals">
        <div class="invoice-total-row">
          <span>Subtotal</span>
          <strong>${SkinifyStore.formatMoney(bill.subtotal)}</strong>
        </div>
        <div class="invoice-total-row">
          <span>Tax</span>
          <strong>${SkinifyStore.formatMoney(bill.tax)}</strong>
        </div>
        <div class="invoice-total-row">
          <span>Discount</span>
          <strong>-${SkinifyStore.formatMoney(bill.discount)}</strong>
        </div>
        <div class="invoice-total-row invoice-total-highlight">
          <span>Total</span>
          <strong>${SkinifyStore.formatMoney(bill.total)}</strong>
        </div>
      </div>

      <div class="invoice-footer">
        <p><strong>Notes</strong></p>
        <p>Thank you for shopping with Skinify. Please keep this invoice as your purchase record.</p>
        <p><strong>Terms</strong></p>
        <p>Payment is due within 7 days. Orders are processed promptly and shipped within 1–3 business days.</p>
      </div>
    </section>

    <div class="detail-actions">
      <a href="index.html">Back to Home</a>
      <a href="all-products.html">Continue Shopping</a>
    </div>
  `;
}
