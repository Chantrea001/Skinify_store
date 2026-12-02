const ProductTypes = [
  "Skin Care",
  "Sun Care",
  "Lip Care",
  "Body Care",
  "Mask",
  "Eye Care",
];

// ── Admin: custom (admin-added) categories ─────────────────────
const BUILT_IN_PRODUCT_TYPES = ProductTypes.slice();
const CUSTOM_CATEGORIES_KEY = "skinifyCustomCategories";

function loadCustomCategories() {
  try {
    return JSON.parse(localStorage.getItem(CUSTOM_CATEGORIES_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveCustomCategories() {
  const custom = ProductTypes.filter(
    (type) => !BUILT_IN_PRODUCT_TYPES.includes(type),
  );
  localStorage.setItem(CUSTOM_CATEGORIES_KEY, JSON.stringify(custom));
}

// Populate ProductTypes in place (same array reference is shared by
// every script on the page) with any categories saved by an admin.
loadCustomCategories().forEach((category) => {
  if (!ProductTypes.includes(category)) {
    ProductTypes.push(category);
  }
});

function isValidProductType(type) {
  return ProductTypes.includes(type);
}

function isCustomCategory(type) {
  return !BUILT_IN_PRODUCT_TYPES.includes(type);
}

function addCategory(name) {
  const clean = String(name || "").trim();
  if (!clean) {
    throw new Error("Please enter a category name.");
  }
  const exists = ProductTypes.some(
    (type) => type.toLowerCase() === clean.toLowerCase(),
  );
  if (exists) {
    throw new Error(`"${clean}" already exists as a category.`);
  }

  ProductTypes.push(clean);
  saveCustomCategories();
  return clean;
}

function removeCategory(name) {
  const index = ProductTypes.findIndex((type) => type === name);
  if (index === -1) return false;
  if (!isCustomCategory(name)) {
    throw new Error("Built-in categories can't be removed.");
  }
  const inUse = allProducts.some((product) => product.category === name);
  if (inUse) {
    throw new Error(
      `Can't remove "${name}" while products still use this category.`,
    );
  }

  ProductTypes.splice(index, 1);
  saveCustomCategories();
  return true;
}

function createProduct({
  name,
  category,
  price,
  image,
  description = "No description available.",
  rating = 4.8,
  reviews = 0,
  stock = 25,
}) {
  if (!isValidProductType(category)) {
    throw new Error(`Invalid product type: ${category}`);
  }

  return {
    id: `${category}-${name}`.replace(/\s+/g, "-").toLowerCase(),
    name,
    category,
    price,
    image,
    description,
    rating,
    reviews,
    stock,
    quantity: 1,
  };
}

const defaultProducts = [
  createProduct({
    name: "Sunscreen Shield",
    category: "Sun Care",
    price: 24.0,
    image: "img/Suncare/sunscreen-protection-cosmetics_1284-4094.avif",
    description:
      "Broad spectrum SPF protection with a lightweight, non-greasy finish.",
    rating: 4.7,
    reviews: 63,
  }),
  createProduct({
    name: "Bright Sun Mist",
    category: "Sun Care",
    price: 23.0,
    image: "img/Suncare/istockphoto-1369566468-612x612.jpg",
    description:
      "A lightweight sun mist that refreshes skin while helping defend against daily exposure.",
    rating: 4.6,
    reviews: 51,
  }),
  createProduct({
    name: "Sun Defense Gel",
    category: "Sun Care",
    price: 25.0,
    image:
      "img/Suncare/nib-articulosentradas-a-retocar-2024-04-09t100016-733.png",
    description:
      "A cooling gel formula for comfortable sun protection with a clean finish.",
    rating: 4.7,
    reviews: 46,
  }),
  createProduct({
    name: "Daily Sunscreen Promo",
    category: "Sun Care",
    price: 26.0,
    image: "img/Suncare/realistic-sunscreen-product-promo_52683-62422.avif",
    description:
      "A daily sunscreen option with a smooth texture and skin-friendly protection.",
    rating: 4.8,
    reviews: 72,
  }),
  createProduct({
    name: "Protection Cream",
    category: "Sun Care",
    price: 24.0,
    image:
      "img/Suncare/tube-with-a-sunscreen-product-spf-summer-skincare-product-design-spf-50-cream-or-lotion-illustration-free-vector.jpg",
    description:
      "A protective sunscreen cream designed for everyday use and broad coverage.",
    rating: 4.8,
    reviews: 80,
  }),
  createProduct({
    name: "Rose Lip Butter",
    category: "Lip Care",
    price: 12.0,
    image: "img/Lip_Care/photo-1643168186368-c42359c82573.avif",
    description:
      "Hydrating lip butter enriched with rose oil for nourished, soft lips.",
    rating: 4.6,
    reviews: 58,
  }),
  createProduct({
    name: "Berry Lip Balm",
    category: "Lip Care",
    price: 11.0,
    image: "img/Lip_Care/44a86ac7-beb2-4353-afb7-6a86a953e4ac.webp",
    description:
      "A nourishing berry balm that helps soften lips and lock in moisture.",
    rating: 4.7,
    reviews: 49,
  }),
  createProduct({
    name: "Classic Lip Treatment",
    category: "Lip Care",
    price: 13.0,
    image: "img/Lip_Care/61fWYx3XtyL.jpg",
    description:
      "A daily lip treatment designed to keep lips smooth, calm, and hydrated.",
    rating: 4.6,
    reviews: 62,
  }),
  createProduct({
    name: "Strawberry Shimmer Lip Care",
    category: "Lip Care",
    price: 14.0,
    image: "img/Lip_Care/35508233_BeeslineShimmerStrawberryLipCare-4g-1.png",
    description:
      "A strawberry lip care formula with a soft shimmer finish and rich moisture.",
    rating: 4.8,
    reviews: 71,
  }),
  createProduct({
    name: "Peach Pink Lip Balm",
    category: "Lip Care",
    price: 10.0,
    image:
      "img/Lip_Care/one-peach-pink-tinted-lip-balm-cosmetic-care-product-isolated-on-vertical-white-background-free-photo.jpg",
    description:
      "A peach-tinted balm that gives lips a soft tint and lightweight hydration.",
    rating: 4.5,
    reviews: 53,
  }),
  createProduct({
    name: "Lip Repair Essence",
    category: "Lip Care",
    price: 12.0,
    image: "img/Lip_Care/TM-15-08-Products_COMP-B.webp",
    description:
      "A smoothing lip essence for everyday repair and lasting comfort.",
    rating: 4.7,
    reviews: 44,
  }),
  createProduct({
    name: "Cucumber Body Mist",
    category: "Body Care",
    price: 22.0,
    image:
      "img/BodyCare/natural-skincare-products-with-cucumber-and-green-leaves-on-a-soft-blurred-background-photo.jpeg",
    description:
      "A fresh cucumber mist to hydrate and refresh skin after every shower.",
    rating: 4.7,
    reviews: 42,
  }),
];

const allProducts = [
  ...defaultProducts,
  createProduct({
    name: "GlowRenew Facial Oil",
    category: "Skin Care",
    price: 15.0,
    image:
      "img/Skin_Care/the-five-step-essentials-skincare-kit-bcskin-beauty-creations-189465.webp",
    description:
      "A nourishing blend of oils to restore glow and hydration overnight.",
    rating: 4.8,
    reviews: 94,
  }),
  createProduct({
    name: "Snail Repair Cream",
    category: "Skin Care",
    price: 29.0,
    image:
      "img/Skin_Care/best-cosrx-products-advanced-snail-92-all-in-one-cream.png",
    description:
      "A rich repair cream formulated to help smooth and support damaged skin.",
    rating: 4.8,
    reviews: 88,
  }),
  createProduct({
    name: "Face Care Prep Cream",
    category: "Skin Care",
    price: 21.0,
    image:
      "img/Skin_Care/product-categorie-navi-facecare-406x460px@x2-02-prep.jpg",
    description:
      "A lightweight prep cream that helps balance and ready skin for the day.",
    rating: 4.7,
    reviews: 76,
  }),
  createProduct({
    name: "Oily Skin Routine Cream",
    category: "Skin Care",
    price: 27.0,
    image:
      "img/Skin_Care/sun-protection-skin-routine-oily-skin-natavis-rMp.webp",
    description:
      "A skin routine formula designed to help manage oil while keeping skin calm.",
    rating: 4.6,
    reviews: 69,
  }),
  createProduct({
    name: "Five Step Essentials Kit",
    category: "Skin Care",
    price: 35.0,
    image:
      "img/Skin_Care/best-cosrx-products-advanced-snail-92-all-in-one-cream.png",
    description:
      "A complete skincare kit built for a simple daily glow routine.",
    rating: 4.9,
    reviews: 97,
  }),
  createProduct({
    name: "AHA BHA Exfoliating Serum",
    category: "Skin Care",
    price: 31.0,
    image: "img/Skin_Care/The-Ordinary-Skincare-AHA-BHA.jpg",
    description:
      "An exfoliating serum for smoother-looking skin and refined texture.",
    rating: 4.8,
    reviews: 84,
  }),
  createProduct({
    name: "Clay Mask",
    category: "Mask",
    price: 24.0,
    image: "img/Mask/24k-gold-mask.jpg",
    description:
      "Detoxifies skin and minimizes pores with natural clay extracts.",
    rating: 4.7,
    reviews: 89,
  }),
  createProduct({
    name: "Gold Detox Mask",
    category: "Mask",
    price: 26.0,
    image: "img/Mask/540a719c30376dcd67780ac1d43f6971e7709941.jpg",
    description:
      "A gold-infused mask designed to brighten and refresh the complexion.",
    rating: 4.8,
    reviews: 77,
  }),
  createProduct({
    name: "Hydra Clay Mask",
    category: "Mask",
    price: 25.0,
    image: "img/Mask/c6047778607f40d0b57cfa2429712a2-1.jpg",
    description:
      "A hydrating clay mask that helps cleanse while keeping skin comfortable.",
    rating: 4.7,
    reviews: 68,
  }),
  createProduct({
    name: "Purifying Mask",
    category: "Mask",
    price: 23.0,
    image: "img/Mask/file.jpg",
    description:
      "A daily purifying mask for helping remove buildup and excess oil.",
    rating: 4.6,
    reviews: 54,
  }),
  createProduct({
    name: "Luciaci Mask",
    category: "Mask",
    price: 27.0,
    image: "img/Mask/lucaci-mask-650829175988758785434659-e.jpg",
    description:
      "A smoothing mask made to support clearer-looking and softer skin.",
    rating: 4.8,
    reviews: 61,
  }),
  createProduct({
    name: "Eye Cream",
    category: "Eye Care",
    price: 28.0,
    image: "img/EyeCare/0c4d526BIEXX00000084_1.avif",
    description:
      "Smooths fine lines and reduces puffiness around the eye area.",
    rating: 4.8,
    reviews: 102,
  }),
  createProduct({
    name: "Bright Eye Gel",
    category: "Eye Care",
    price: 26.0,
    image: "img/EyeCare/9cda82d8223c074e08c829b26214f9d7.jpg_720x720q80.jpg",
    description:
      "A cooling gel that helps brighten tired eyes and reduce the look of puffiness.",
    rating: 4.7,
    reviews: 81,
  }),
  createProduct({
    name: "Soothing Eye Mask",
    category: "Eye Care",
    price: 22.0,
    image: "img/EyeCare/eye-care-products-manufacturers-5-1-768x576.jpg",
    description:
      "A calming eye treatment designed to refresh and comfort delicate skin.",
    rating: 4.6,
    reviews: 67,
  }),
  createProduct({
    name: "Hydra Eye Essence",
    category: "Eye Care",
    price: 30.0,
    image: "img/EyeCare/first_image_for_pdp_copy.webp",
    description:
      "A lightweight essence that delivers hydration and supports smoother-looking skin.",
    rating: 4.8,
    reviews: 74,
  }),
  createProduct({
    name: "Defensive Eye Serum",
    category: "Eye Care",
    price: 34.0,
    image:
      "img/EyeCare/Genucel_Eye_Essentials_Productshot1024_2e24109b-070a-497f-a956-15ecda7180c0.webp",
    description:
      "A concentrated serum for supporting the delicate under-eye area.",
    rating: 4.9,
    reviews: 59,
  }),
  createProduct({
    name: "Daily Eye Duo",
    category: "Eye Care",
    price: 38.0,
    image:
      "img/EyeCare/product-thumb-eye-cream-duo_8cd28121-f199-4088-a6de-17e3bdff0cc6.webp",
    description:
      "A daily eye care duo for hydration, comfort, and a brighter refreshed look.",
    rating: 4.8,
    reviews: 91,
  }),
  createProduct({
    name: "Revive Body Wash",
    category: "Body Care",
    price: 20.0,
    image: "img/BodyCare/1707963865-619DHc3VIuL.avif",
    description:
      "A creamy body wash that soothes and renews skin with every use.",
    rating: 4.9,
    reviews: 112,
  }),
  createProduct({
    name: "Hydrating Body Cleanser",
    category: "Body Care",
    price: 19.0,
    image: "img/BodyCare/11584-size-1000.webp",
    description:
      "Gentle cleanser designed to keep body skin soft, smooth, and moisturized.",
    rating: 4.8,
    reviews: 87,
  }),
  createProduct({
    name: "Botanical Shower Gel",
    category: "Body Care",
    price: 23.0,
    image: "img/BodyCare/Body_Washes_HP_Desktop_Hero1920x1080_1920x_2x.webp",
    description:
      "Botanical shower gel infused with natural extracts for a nourishing cleanse.",
    rating: 4.8,
    reviews: 73,
  }),
  createProduct({
    name: "Fresh Skin Bar",
    category: "Body Care",
    price: 16.0,
    image: "img/BodyCare/360_F_430012373_wrveCHVZNIUux3CMI9TgtP2Askh71ozn.jpg",
    description:
      "A refreshing body bar made for daily use to cleanse and calm sensitive skin.",
    rating: 4.6,
    reviews: 54,
  }),
];

var inventoryState = loadSavedStock() || {};

allProducts.forEach((product) => {
  if (typeof inventoryState[product.id] !== "number") {
    inventoryState[product.id] = product.stock;
  }
});

saveStock();

// ── Admin: custom (admin-added) products ──────────────────────
function loadCustomProducts() {
  try {
    return JSON.parse(localStorage.getItem("skinifyCustomProducts") || "[]");
  } catch {
    return [];
  }
}

function saveCustomProducts() {
  const custom = allProducts.filter((product) => product.isCustom);
  localStorage.setItem("skinifyCustomProducts", JSON.stringify(custom));
}

loadCustomProducts().forEach((product) => {
  allProducts.push(product);
  if (typeof inventoryState[product.id] !== "number") {
    inventoryState[product.id] = product.stock;
  }
});
saveStock();

function generateUniqueId(baseId) {
  let id = baseId;
  let suffix = 1;
  while (getProductById(id)) {
    id = `${baseId}-${suffix}`;
    suffix += 1;
  }
  return id;
}

function addProduct(data) {
  const base = createProduct(data);
  const product = { ...base, id: generateUniqueId(base.id), isCustom: true };

  allProducts.push(product);
  inventoryState[product.id] = product.stock;
  saveStock();
  saveCustomProducts();

  return product;
}

function removeCustomProduct(productId) {
  const index = allProducts.findIndex(
    (product) => product.id === productId && product.isCustom,
  );
  if (index === -1) return false;

  allProducts.splice(index, 1);
  delete inventoryState[productId];
  saveStock();
  saveCustomProducts();
  return true;
}

function getCustomProducts() {
  return allProducts.filter((product) => product.isCustom);
}

function loadSavedOrder() {
  try {
    return JSON.parse(localStorage.getItem("skinifyOrder") || "[]");
  } catch {
    return [];
  }
}

function loadSavedFavorites() {
  try {
    return JSON.parse(localStorage.getItem("skinifyFavorites") || "[]");
  } catch {
    return [];
  }
}

function loadSavedStock() {
  try {
    return JSON.parse(localStorage.getItem("skinifyStock") || "null");
  } catch {
    return null;
  }
}

function saveOrder() {
  localStorage.setItem("skinifyOrder", JSON.stringify(orderState.items));
}

function loadSavedOrderHistory() {
  try {
    return JSON.parse(localStorage.getItem("skinifyOrderHistory") || "[]");
  } catch {
    return [];
  }
}

function saveOrderHistory() {
  localStorage.setItem(
    "skinifyOrderHistory",
    JSON.stringify(orderHistory.orders),
  );
}

function saveFavorites() {
  localStorage.setItem(
    "skinifyFavorites",
    JSON.stringify(favoriteState.productIds),
  );
}

function saveStock() {
  localStorage.setItem("skinifyStock", JSON.stringify(inventoryState));
}

const orderState = {
  items: loadSavedOrder(),
};

const orderHistory = {
  orders: loadSavedOrderHistory(),
};

const favoriteState = {
  productIds: loadSavedFavorites(),
};

function getStock(productId) {
  const product = getProductById(productId);
  if (!product) {
    return 0;
  }

  return Number.isFinite(inventoryState[productId])
    ? inventoryState[productId]
    : product.stock;
}

function setStock(productId, stock) {
  inventoryState[productId] = Math.max(0, stock);
  saveStock();
}

function reduceStockForOrder(items) {
  for (const item of items) {
    const remaining = getStock(item.id) - item.quantity;
    if (remaining < 0) {
      return false;
    }
  }

  items.forEach((item) => {
    setStock(item.id, getStock(item.id) - item.quantity);
  });

  return true;
}

function findOrderItem(productId) {
  return orderState.items.find((item) => item.id === productId);
}

function addOrderItem(product, quantity = 1) {
  const existing = findOrderItem(product.id);
  const available = getStock(product.id);
  const existingQuantity = existing ? existing.quantity : 0;
  const nextQuantity = Math.min(existingQuantity + quantity, available);

  if (!available || nextQuantity <= existingQuantity) {
    return;
  }

  if (existing) {
    existing.quantity = nextQuantity;
  } else {
    orderState.items.push({ ...product, quantity: nextQuantity });
  }
  saveOrder();
}

function removeOrderItem(productId) {
  orderState.items = orderState.items.filter((item) => item.id !== productId);
  saveOrder();
}

function updateOrderQuantity(productId, quantity) {
  const item = findOrderItem(productId);
  if (!item) return;
  item.quantity = Math.min(Math.max(1, quantity), getStock(productId));
  saveOrder();
}

function clearOrder() {
  orderState.items = [];
  saveOrder();
}

function addOrderToHistory(order) {
  orderHistory.orders.push(order);
  saveOrderHistory();
}

function getOrderHistory() {
  return orderHistory.orders;
}

function clearOrderHistory() {
  orderHistory.orders = [];
  saveOrderHistory();
}

function isFavorite(productId) {
  return favoriteState.productIds.includes(productId);
}

function toggleFavorite(product) {
  if (isFavorite(product.id)) {
    favoriteState.productIds = favoriteState.productIds.filter(
      (id) => id !== product.id,
    );
  } else {
    favoriteState.productIds.push(product.id);
  }
  saveFavorites();
}

function getFavoriteProducts() {
  return allProducts.filter((product) => isFavorite(product.id));
}

function clearFavorites() {
  favoriteState.productIds = [];
  saveFavorites();
}

const BODY_CARE_DISCOUNT_RATE = 0.20;

function getItemPrice(item) {
  return item.category === "Body Care"
    ? item.price * (1 - BODY_CARE_DISCOUNT_RATE)
    : item.price;
}

function calculateBill() {
  let subtotal = 0;
  let discount = 0;
  orderState.items.forEach((item) => {
    const original = item.price * item.quantity;
    const discounted = getItemPrice(item) * item.quantity;
    subtotal += discounted;
    discount += original - discounted;
  });
  const tax = subtotal * 0.08;
  const total = subtotal + tax;
  return { subtotal, discount, tax, total };
}

function formatMoney(value) {
  return `$${value.toFixed(2)}`;
}

function getProductById(id) {
  return allProducts.find((product) => product.id === id);
}

window.SkinifyStore = {
  ProductTypes,
  isValidProductType,
  createProduct,
  defaultProducts,
  allProducts,
  getProductById,
  orderState,
  favoriteState,
  inventoryState,
  addOrderItem,
  removeOrderItem,
  updateOrderQuantity,
  clearOrder,
  getStock,
  setStock,
  reduceStockForOrder,
  isFavorite,
  toggleFavorite,
  getFavoriteProducts,
  clearFavorites,
  getItemPrice,
  calculateBill,
  formatMoney,
  getProductById,
  addOrderToHistory,
  getOrderHistory,
  clearOrderHistory,
  addProduct,
  removeCustomProduct,
  getCustomProducts,
  addCategory,
  removeCategory,
  isCustomCategory,
};
