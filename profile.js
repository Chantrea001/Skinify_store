const profileForm = document.getElementById("profileForm");
const profileAvatar = document.querySelector(".profile-avatar");
const profileNameHeading = document.getElementById("profileNameHeading");
const profileSkinType = document.getElementById("profileSkinType");
const profileStats = document.getElementById("profileStats");

function loadProfile() {
  try {
    return JSON.parse(localStorage.getItem("skinifyProfile") || "null");
  } catch {
    return null;
  }
}

function getInitials(name) {
  return String(name || "")
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0].toUpperCase())
    .slice(0, 2)
    .join("") || "EA";
}

function loadSkinTest() {
  try {
    return JSON.parse(localStorage.getItem("skinifySkinTestResult") || "null");
  } catch {
    return null;
  }
}

function renderProfile() {
  const savedProfile = loadProfile();
  const authUser = window.SkinifyAuth.getCurrentUser();
  const profile =
    savedProfile ||
    (authUser ? { name: authUser.name, email: authUser.email } : null) ||
    { name: "Emily Ava", email: "" };
  const skinTest = loadSkinTest();
  const orderHistoryCount = SkinifyStore.getOrderHistory().length;
  const cartCount = SkinifyStore.orderState.items.length;

  profileNameHeading.textContent = profile.name || "Emily Ava";
  if (profileAvatar) {
    profileAvatar.textContent = getInitials(profile.name);
  }
  profileSkinType.textContent = skinTest
    ? `${skinTest.label} - ${skinTest.concern}`
    : "No skin test saved yet.";

  profileStats.innerHTML = `
    <div class="profile-stats-grid">
      <div class="profile-stat-card">
        <span class="stat-number">${orderHistoryCount}</span>
        <span class="stat-label">Orders placed</span>
      </div>
      <div class="profile-stat-card">
        <span class="stat-number">${cartCount}</span>
        <span class="stat-label">Items in cart</span>
      </div>
      <div class="profile-stat-card">
        <span class="stat-number" style="font-size:1rem">${skinTest ? skinTest.label : 'No test'}</span>
        <span class="stat-label">Skin type</span>
      </div>
      <div class="profile-stat-card">
        <span class="stat-number" style="font-size:1rem">${profile.email ? '✓' : '—'}</span>
        <span class="stat-label">Email ${profile.email ? 'saved' : 'not set'}</span>
      </div>
    </div>
  `;

  if (profileForm) {
    if (profileForm.name) profileForm.name.value = profile.name || "";
    if (profileForm.email) profileForm.email.value = profile.email || "";
  }
}

if (profileForm) {
  profileForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(profileForm);
    const profile = {
      name: formData.get("name") || "Emily Ava",
      email: formData.get("email") || "",
    };

    localStorage.setItem("skinifyProfile", JSON.stringify(profile));
    renderProfile();
  });
}

renderProfile();
