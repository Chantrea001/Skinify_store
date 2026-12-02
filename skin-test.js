const skinTestForm = document.getElementById("skinTestForm");
const skinTestResult = document.getElementById("skinTestResult");

const skinTypeMap = {
  oily: {
    label: "Oily skin",
    categories: ["Skin Care", "Mask", "Sun Care"],
    note: "Look for lightweight, balancing products with a fresh finish.",
  },
  dry: {
    label: "Dry skin",
    categories: ["Body Care", "Skin Care", "Lip Care"],
    note: "Choose richer hydrating formulas and barrier-supporting care.",
  },
  combination: {
    label: "Combination skin",
    categories: ["Skin Care", "Sun Care", "Mask"],
    note: "Use balanced products that hydrate without feeling heavy.",
  },
  sensitive: {
    label: "Sensitive skin",
    categories: ["Skin Care", "Eye Care", "Body Care"],
    note: "Stick to calming, simple formulas with soothing ingredients.",
  },
};

function getSavedSkinTest() {
  try {
    return JSON.parse(localStorage.getItem("skinifySkinTestResult") || "null");
  } catch {
    return null;
  }
}

function recommendProducts(categories) {
  return SkinifyStore.allProducts
    .filter((product) => categories.includes(product.category))
    .slice(0, 4);
}

function renderResult(result) {
  const recommendations = recommendProducts(result.categories)
    .map(
      (product) => `
        <li>
          <strong>${product.name}</strong>
          <span>${product.category}</span>
        </li>
      `,
    )
    .join("");

  skinTestResult.innerHTML = `
    <div class="skin-test-result-box">
      <p class="greeting">Suggested match</p>
      <h3>${result.label}</h3>
      <p class="stock-control-copy">${result.note}</p>
      <div class="confirmation-badge">Concern: ${result.concern}</div>
    </div>
    <div class="skin-test-reco">
      <h3>Recommended products</h3>
      <ul class="skin-test-list">${recommendations}</ul>
      <a href="all-products.html" class="promo-button home-next-button">Browse products</a>
    </div>
  `;
}

const savedResult = getSavedSkinTest();
if (savedResult) {
  renderResult(savedResult);
}

skinTestForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(skinTestForm);
  const skinFeeling = formData.get("skinFeeling");
  const mainConcern = formData.get("mainConcern");
  const result = skinTypeMap[skinFeeling];

  if (!result) {
    return;
  }

  const concernLabels = {
    acne: "Breakouts",
    hydration: "Hydration",
    glow: "Glow",
    protection: "Protection",
  };

  const payload = {
    ...result,
    concern: concernLabels[mainConcern] || mainConcern,
  };

  localStorage.setItem("skinifySkinTestResult", JSON.stringify(payload));
  renderResult(payload);
});
