const adminProductForm = document.getElementById("adminProductForm");
const adminCategorySelect = document.getElementById("adminCategorySelect");
const adminProductList = document.getElementById("adminProductList");
const adminError = document.getElementById("adminError");
const adminSuccess = document.getElementById("adminSuccess");

const adminCategoryForm = document.getElementById("adminCategoryForm");
const adminCategoryList = document.getElementById("adminCategoryList");
const categoryError = document.getElementById("categoryError");
const categorySuccess = document.getElementById("categorySuccess");

function renderCategoryOptions() {
  adminCategorySelect.innerHTML = "";
  SkinifyStore.ProductTypes.forEach((type) => {
    const option = document.createElement("option");
    option.value = type;
    option.textContent = type;
    adminCategorySelect.appendChild(option);
  });
}

function renderCategoryList() {
  adminCategoryList.innerHTML = "";

  SkinifyStore.ProductTypes.forEach((type) => {
    const row = document.createElement("div");
    row.className = "admin-product-row";

    const isCustom = SkinifyStore.isCustomCategory(type);
    row.innerHTML = `
      <div class="admin-product-info">
        <strong>${type}</strong>
        <span>${isCustom ? "Custom category" : "Built-in category"}</span>
      </div>
      ${isCustom ? `<button type="button" data-remove-category="${type}">Remove</button>` : ""}
    `;

    const removeButton = row.querySelector("[data-remove-category]");
    if (removeButton) {
      removeButton.addEventListener("click", () => {
        categoryError.hidden = true;
        categorySuccess.hidden = true;
        try {
          SkinifyStore.removeCategory(type);
        } catch (err) {
          categoryError.textContent = err.message || "Could not remove category.";
          categoryError.hidden = false;
          return;
        }
        renderCategoryOptions();
        renderCategoryList();
      });
    }

    adminCategoryList.appendChild(row);
  });
}

adminCategoryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  categoryError.hidden = true;
  categorySuccess.hidden = true;

  const formData = new FormData(adminCategoryForm);
  const categoryName = String(formData.get("categoryName") || "").trim();

  let added;
  try {
    added = SkinifyStore.addCategory(categoryName);
  } catch (err) {
    categoryError.textContent = err.message || "Could not add category.";
    categoryError.hidden = false;
    return;
  }

  categorySuccess.textContent = `"${added}" was added as a category.`;
  categorySuccess.hidden = false;
  adminCategoryForm.reset();
  renderCategoryOptions();
  renderCategoryList();
});

const adminImageFile = document.getElementById("adminImageFile");
const adminImageUrl = document.getElementById("adminImageUrl");
const adminImagePreviewWrap = document.getElementById("adminImagePreviewWrap");
const adminImagePreview = document.getElementById("adminImagePreview");

let uploadedImageDataUrl = "";

adminImageFile.addEventListener("change", () => {
  const file = adminImageFile.files && adminImageFile.files[0];
  if (!file) {
    uploadedImageDataUrl = "";
    adminImagePreviewWrap.hidden = true;
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    uploadedImageDataUrl = String(reader.result || "");
    adminImagePreview.src = uploadedImageDataUrl;
    adminImagePreviewWrap.hidden = false;
  };
  reader.readAsDataURL(file);
});

function renderAdminProductList() {
  const customProducts = SkinifyStore.getCustomProducts();
  adminProductList.innerHTML = "";

  if (!customProducts.length) {
    adminProductList.innerHTML =
      '<p class="empty-order">No admin-added products yet.</p>';
    return;
  }

  customProducts.forEach((product) => {
    const row = document.createElement("div");
    row.className = "admin-product-row";
    row.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <div class="admin-product-info">
        <strong>${product.name}</strong>
        <span>${product.category} • ${SkinifyStore.formatMoney(product.price)}</span>
        <span>Stock: ${SkinifyStore.getStock(product.id)}</span>
      </div>
      <button type="button" data-remove="${product.id}">Remove</button>
    `;

    row.querySelector("button").addEventListener("click", () => {
      SkinifyStore.removeCustomProduct(product.id);
      renderAdminProductList();
    });

    adminProductList.appendChild(row);
  });
}

adminProductForm.addEventListener("submit", (event) => {
  event.preventDefault();
  adminError.hidden = true;
  adminSuccess.hidden = true;

  const formData = new FormData(adminProductForm);
  const name = String(formData.get("name") || "").trim();
  const category = formData.get("category");
  const price = Number(formData.get("price"));
  const image = uploadedImageDataUrl || String(formData.get("image") || "").trim();
  const description = String(formData.get("description") || "").trim();
  const stock = Number(formData.get("stock")) || 25;

  if (!name || !image || !Number.isFinite(price) || price < 0) {
    adminError.textContent =
      "Please fill in name, price, and either upload a picture or enter an image path/URL.";
    adminError.hidden = false;
    return;
  }

  try {
    SkinifyStore.addProduct({
      name,
      category,
      price,
      image,
      description: description || undefined,
      stock,
    });
  } catch (err) {
    adminError.textContent = err.message || "Could not add product.";
    adminError.hidden = false;
    return;
  }

  adminSuccess.textContent = `"${name}" was added to the store.`;
  adminSuccess.hidden = false;
  adminProductForm.reset();
  uploadedImageDataUrl = "";
  adminImagePreviewWrap.hidden = true;
  renderAdminProductList();
});

renderCategoryOptions();
renderCategoryList();
renderAdminProductList();
