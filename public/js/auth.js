/*
  Oyera Auto Service Bay — Demo Auth
  ----------------------------------
  FRONT-END DEMO ONLY. This is not real security:
  - Passwords are stored in plain text in the browser's localStorage.
  - Anyone with dev tools open can read or edit "oas_users" / "oas_session".
  - There is no server verifying anything — every check here can be bypassed
    by editing localStorage directly.
  This exists to demonstrate the login/register/role flow and UI, not to
  protect real accounts or real data. Swap this out for a real backend
  (hashed passwords, server-side sessions) before using this with real users.
*/

(function () {
  const USERS_KEY = "oas_users";
  const SESSION_KEY = "oas_session";

  // ---- Seed demo staff accounts (once) ------------------------------------
  function seedDemoUsers() {
    const existing = localStorage.getItem(USERS_KEY);
    if (existing) return;

    const demoUsers = [
      { name: "Admin", email: "admin@oasbay.com", password: "admin123", role: "admin" },
      { name: "Technician", email: "tech@oasbay.com", password: "tech123", role: "technician" },
    ];
    localStorage.setItem(USERS_KEY, JSON.stringify(demoUsers));
  }

  function getUsers() {
    return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
  }

  function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  // ---- Public API -----------------------------------------------------------
  function registerUser({ name, email, phone, password, role }) {
    const users = getUsers();
    const emailLower = email.trim().toLowerCase();

    if (users.some((u) => u.email.toLowerCase() === emailLower)) {
      return { ok: false, error: "An account with that email already exists." };
    }

    const newUser = {
      name: name.trim(),
      email: emailLower,
      phone: (phone || "").trim(),
      password, // demo only — never do this in a real app
      role: role || "customer",
    };
    users.push(newUser);
    saveUsers(users);
    setSession(newUser);
    return { ok: true, user: newUser };
  }

  function loginUser(email, password) {
    const users = getUsers();
    const emailLower = email.trim().toLowerCase();
    const user = users.find((u) => u.email.toLowerCase() === emailLower);

    if (!user || user.password !== password) {
      return { ok: false, error: "Incorrect email or password." };
    }
    setSession(user);
    return { ok: true, user };
  }

  function setSession(user) {
    const { password, ...safeUser } = user;
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(safeUser));
  }

  function getSession() {
    const raw = sessionStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  }

  function logout() {
    sessionStorage.removeItem(SESSION_KEY);
    window.location.href = "index.html";
  }

  // Redirect helper for protected pages.
  // Usage at top of a protected page: OASAuth.requireRole(["admin", "technician"]);
  function requireRole(allowedRoles) {
    const user = getSession();
    if (!user || !allowedRoles.includes(user.role)) {
      window.location.href = "login.html";
    }
    return user;
  }

  function dashboardUrlForRole(role) {
    if (role === "admin" || role === "technician") return "inventory.html";
    return "dashboard-customer.html";
  }

  // ---- Nav injection ----------------------------------------------------
  // Looks for <li id="authNavSlot"></li> in the nav and fills it based on session state.
  function renderAuthNav() {
    const slot = document.getElementById("authNavSlot");
    if (!slot) return;

    const user = getSession();
    if (user) {
      slot.innerHTML = `
        <span class="nav-user-pill">Hi, <strong>${escapeHtml(user.name.split(" ")[0])}</strong></span>
      `;
      const dashLi = document.createElement("li");
      dashLi.innerHTML = `<a href="${dashboardUrlForRole(user.role)}">Dashboard</a>`;
      slot.after(dashLi);

      const logoutLi = document.createElement("li");
      logoutLi.innerHTML = `<a href="#" class="nav-logout-link" id="navLogoutBtn">Logout</a>`;
      dashLi.after(logoutLi);

      document.getElementById("navLogoutBtn").addEventListener("click", (e) => {
        e.preventDefault();
        logout();
      });
    } else {
      const loginLi = document.createElement("li");
      loginLi.innerHTML = `<a href="login.html">Login</a>`;
      slot.after(loginLi);

      const registerLi = document.createElement("li");
      registerLi.innerHTML = `<a href="register.html" class="nav-cta">Sign Up</a>`;
      loginLi.after(registerLi);
    }
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  seedDemoUsers();
  document.addEventListener("DOMContentLoaded", renderAuthNav);

  window.OASAuth = {
    registerUser,
    loginUser,
    logout,
    getSession,
    requireRole,
    dashboardUrlForRole,
  };
})();
