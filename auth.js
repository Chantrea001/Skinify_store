// ── Skinify Auth ──────────────────────────────────────────────
// NOTE: This is a demo, front-end-only auth system. Accounts and
// passwords are stored in the browser's localStorage (not a real
// database) so this is NOT secure for production use.

const AUTH_USERS_KEY = "skinifyUsers";
const AUTH_SESSION_KEY = "skinifyCurrentUser";
const AUTH_PUBLIC_PAGES = ["login.html", "register.html"];
const AUTH_ADMIN_PAGES = ["admin.html"];
const AUTH_ADMIN_CODE = "SkinifyAdmin2026";

function loadUsers() {
  try {
    return JSON.parse(localStorage.getItem(AUTH_USERS_KEY) || "null") || [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(AUTH_USERS_KEY, JSON.stringify(users));
}

function seedDefaultAdmin() {
  const users = loadUsers();
  const hasAdmin = users.some(
    (user) => user.email === "admin@skinify.com",
  );
  if (!hasAdmin) {
    users.push({
      name: "Admin",
      email: "admin@skinify.com",
      password: "admin123",
      isAdmin: true,
    });
    saveUsers(users);
  }
}
seedDefaultAdmin();

function findUserByEmail(email) {
  const normalized = String(email || "").trim().toLowerCase();
  return loadUsers().find((user) => user.email === normalized);
}

function registerUser({ name, email, password, adminCode }) {
  const cleanName = String(name || "").trim();
  const cleanEmail = String(email || "").trim().toLowerCase();
  const cleanPassword = String(password || "");
  const cleanAdminCode = String(adminCode || "").trim();

  if (!cleanName || !cleanEmail || !cleanPassword) {
    return { ok: false, error: "Please fill in every field." };
  }
  if (cleanPassword.length < 4) {
    return { ok: false, error: "Password must be at least 4 characters." };
  }
  if (findUserByEmail(cleanEmail)) {
    return { ok: false, error: "An account with this email already exists." };
  }

  const users = loadUsers();
  const user = {
    name: cleanName,
    email: cleanEmail,
    password: cleanPassword,
    isAdmin: cleanAdminCode === AUTH_ADMIN_CODE,
  };
  users.push(user);
  saveUsers(users);
  setSession(cleanEmail);
  return { ok: true, user };
}

function loginUser({ email, password, role = "customer" }) {
  const cleanEmail = String(email || "").trim().toLowerCase();
  const selectedRole = String(role || "customer").toLowerCase();
  const user = findUserByEmail(cleanEmail);

  if (!user || user.password !== password) {
    return { ok: false, error: "Incorrect email or password." };
  }

  if (selectedRole === "admin" && !user.isAdmin) {
    return { ok: false, error: "This account is not an admin account." };
  }

  if (selectedRole === "customer" && user.isAdmin) {
    return { ok: false, error: "Admin accounts must choose Admin login." };
  }

  setSession(cleanEmail);
  return { ok: true, user };
}

function setSession(email) {
  localStorage.setItem(AUTH_SESSION_KEY, email);
  const user = findUserByEmail(email);
  if (user) {
    localStorage.setItem(
      "skinifyProfile",
      JSON.stringify({ name: user.name, email: user.email }),
    );
  }
}

function logoutUser() {
  localStorage.removeItem(AUTH_SESSION_KEY);
  window.location.href = "login.html";
}

function requestLogoutConfirmation() {
  const existingModal = document.getElementById("logout-confirmation-modal");
  if (existingModal) {
    existingModal.remove();
  }

  const modal = document.createElement("div");
  modal.id = "logout-confirmation-modal";
  modal.className = "logout-confirmation-overlay";
  modal.innerHTML = `
    <div class="logout-confirmation-card" role="dialog" aria-modal="true" aria-labelledby="logout-confirmation-title">
      <h3 id="logout-confirmation-title">Log out?</h3>
      <p>Are you sure you want to log out?</p>
      <div class="logout-confirmation-actions">
        <button type="button" class="logout-confirmation-btn logout-confirmation-cancel" data-action="cancel-logout">No</button>
        <button type="button" class="logout-confirmation-btn logout-confirmation-confirm" data-action="confirm-logout">Yes</button>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  const cancelButton = modal.querySelector('[data-action="cancel-logout"]');
  const confirmButton = modal.querySelector('[data-action="confirm-logout"]');

  const closeModal = () => modal.remove();

  cancelButton.addEventListener("click", closeModal);
  confirmButton.addEventListener("click", () => {
    closeModal();
    logoutUser();
  });
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });
}

function getCurrentUser() {
  const email = localStorage.getItem(AUTH_SESSION_KEY);
  if (!email) return null;
  return findUserByEmail(email) || null;
}

function isLoggedIn() {
  return !!getCurrentUser();
}

function isAdminUser() {
  const user = getCurrentUser();
  return !!(user && user.isAdmin);
}

function currentPageName() {
  const path = window.location.pathname;
  const page = path.substring(path.lastIndexOf("/") + 1);
  return page || "index.html";
}

function enforceAuthGuard() {
  const page = currentPageName();

  if (AUTH_PUBLIC_PAGES.includes(page)) {
    if (isLoggedIn()) {
      window.location.replace("index.html");
    }
    return;
  }

  if (!isLoggedIn()) {
    window.location.replace("login.html");
    return;
  }

  if (AUTH_ADMIN_PAGES.includes(page) && !isAdminUser()) {
    window.location.replace("index.html");
  }
}

enforceAuthGuard();

function injectAccountNav() {
  const nav = document.querySelector(".bottom-nav");
  const user = getCurrentUser();
  if (!nav || !user) return;

  if (user.isAdmin && !nav.querySelector('[data-nav="admin"]')) {
    const adminLink = document.createElement("a");
    adminLink.href = "admin.html";
    adminLink.className = "nav-item";
    adminLink.dataset.nav = "admin";
    adminLink.textContent = "🛠️ Admin";
    if (currentPageName() === "admin.html") {
      adminLink.classList.add("active");
    }
    nav.appendChild(adminLink);
  }

  if (!nav.querySelector('[data-nav="invoice"]')) {
    const invoiceLink = document.createElement("a");
    invoiceLink.href = "order-confirmation.html";
    invoiceLink.className = "nav-item";
    invoiceLink.dataset.nav = "invoice";
    invoiceLink.textContent = "🧾 Invoice";
    if (currentPageName() === "order-confirmation.html") {
      invoiceLink.classList.add("active");
    }
    nav.appendChild(invoiceLink);
  }

  if (!nav.querySelector('[data-nav="logout"]')) {
    const logoutLink = document.createElement("a");
    logoutLink.href = "#";
    logoutLink.className = "nav-item";
    logoutLink.dataset.nav = "logout";
    logoutLink.textContent = "🚪 Logout";
    logoutLink.addEventListener("click", (event) => {
      event.preventDefault();
      requestLogoutConfirmation();
    });
    nav.appendChild(logoutLink);
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", injectAccountNav);
} else {
  injectAccountNav();
}

window.SkinifyAuth = {
  registerUser,
  loginUser,
  logoutUser,
  requestLogoutConfirmation,
  getCurrentUser,
  isLoggedIn,
  isAdminUser,
};
