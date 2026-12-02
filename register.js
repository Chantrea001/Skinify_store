const registerForm = document.getElementById("registerForm");
const registerError = document.getElementById("registerError");

registerForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(registerForm);
  const password = formData.get("password");
  const confirmPassword = formData.get("confirmPassword");

  if (password !== confirmPassword) {
    registerError.textContent = "Passwords do not match.";
    registerError.hidden = false;
    return;
  }

  const result = window.SkinifyAuth.registerUser({
    name: formData.get("name"),
    email: formData.get("email"),
    password,
    adminCode: formData.get("adminCode"),
  });

  if (!result.ok) {
    registerError.textContent = result.error;
    registerError.hidden = false;
    return;
  }

  registerError.hidden = true;
  window.location.href = "index.html";
});
