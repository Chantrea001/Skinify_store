const loginForm = document.getElementById("loginForm");
const loginError = document.getElementById("loginError");

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(loginForm);
  const role = String(formData.get("role") || "customer");
  const result = window.SkinifyAuth.loginUser({
    email: formData.get("email"),
    password: formData.get("password"),
    role,
  });

  if (!result.ok) {
    loginError.textContent = result.error;
    loginError.hidden = false;
    return;
  }

  loginError.hidden = true;
  window.location.href = role === "admin" ? "admin.html" : "index.html";
});
