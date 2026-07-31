const loginForm = document.getElementById("loginForm");
const loginError = document.getElementById("loginError");

// If already logged in, skip straight to the right dashboard.
const existing = OASAuth.getSession();
if (existing) {
  window.location.href = OASAuth.dashboardUrlForRole(existing.role);
}

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  const result = OASAuth.loginUser(email, password);
  if (!result.ok) {
    loginError.textContent = result.error;
    loginError.classList.add("visible");
    return;
  }
  window.location.href = OASAuth.dashboardUrlForRole(result.user.role);
});
