// const registerForm = document.getElementById("registerForm");
// const registerError = document.getElementById("registerError");

// const existing = OASAuth.getSession();
// if (existing) {
//   window.location.href = OASAuth.dashboardUrlForRole(existing.role);
// }

// registerForm.addEventListener("submit", (e) => {
//   e.preventDefault();
//   const name = document.getElementById("regName").value;
//   const email = document.getElementById("regEmail").value;
//   const phone = document.getElementById("regPhone").value;
//   const password = document.getElementById("regPassword").value;
//   const confirm = document.getElementById("regPasswordConfirm").value;

//   registerError.classList.remove("visible");

//   if (password !== confirm) {
//     registerError.textContent = "Passwords don't match.";
//     registerError.classList.add("visible");
//     return;
//   }

//   const result = OASAuth.registerUser({ name, email, phone, password, role: "customer" });
//   if (!result.ok) {
//     registerError.textContent = result.error;
//     registerError.classList.add("visible");
//     return;
//   }
//   window.location.href = "dashboard-customer.html";
// });
