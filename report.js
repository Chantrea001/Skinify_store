const todaySalesEl = document.getElementById("todaySales");
const monthSalesEl = document.getElementById("monthSales");
const todayOrdersEl = document.getElementById("todayOrders");
const monthOrdersEl = document.getElementById("monthOrders");
const recentSalesList = document.getElementById("recentSalesList");
const topItemsList = document.getElementById("topItemsList");

function getOrders() {
  return SkinifyStore.getOrderHistory();
}

function isSameDay(dateA, dateB) {
  return (
    dateA.getFullYear() === dateB.getFullYear() &&
    dateA.getMonth() === dateB.getMonth() &&
    dateA.getDate() === dateB.getDate()
  );
}

function isSameMonth(dateA, dateB) {
  return dateA.getFullYear() === dateB.getFullYear() && dateA.getMonth() === dateB.getMonth();
}

function renderReport() {
  const now = new Date();
  const orders = getOrders();

  const todayOrders = orders.filter((order) => isSameDay(new Date(order.placedAt), now));
  const monthOrders = orders.filter((order) => isSameMonth(new Date(order.placedAt), now));

  const todayRevenue = todayOrders.reduce((sum, order) => sum + (order.bill?.total || 0), 0);
  const monthRevenue = monthOrders.reduce((sum, order) => sum + (order.bill?.total || 0), 0);

  todaySalesEl.textContent = SkinifyStore.formatMoney(todayRevenue);
  monthSalesEl.textContent = SkinifyStore.formatMoney(monthRevenue);
  todayOrdersEl.textContent = String(todayOrders.length);
  monthOrdersEl.textContent = String(monthOrders.length);

  recentSalesList.innerHTML = todayOrders.length
    ? todayOrders
        .slice()
        .sort((a, b) => new Date(b.placedAt) - new Date(a.placedAt))
        .map((order) => `
          <li>
            <span>Order ${order.orderNumber}</span>
            <strong>${SkinifyStore.formatMoney(order.bill?.total || 0)}</strong>
          </li>
        `)
        .join("")
    : '<li><span>No sales recorded today.</span></li>';

  const itemTotals = {};
  orders.forEach((order) => {
    order.items?.forEach((item) => {
      itemTotals[item.name] = (itemTotals[item.name] || 0) + (item.quantity || 1);
    });
  });

  const topItems = Object.entries(itemTotals)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  topItemsList.innerHTML = topItems.length
    ? topItems
        .map(([name, qty]) => `
          <li>
            <span>${name}</span>
            <strong>${qty} sold</strong>
          </li>
        `)
        .join("")
    : '<li><span>No product sales yet.</span></li>';
}

renderReport();
