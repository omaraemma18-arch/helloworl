// Guard: only admin & technician may view this page.
const currentUser = OASAuth.requireRole(["admin", "technician"]);

// Greeting + role badge (fills in once the guard above confirms a valid session)
document.getElementById("dashGreeting").innerHTML =
  "Welcome, " + currentUser.name + '<span class="dash-role-badge">' + currentUser.role + "</span>";

// Tab switching
document.querySelectorAll(".dash-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".dash-tab").forEach((t) => t.classList.remove("active"));
    document.querySelectorAll(".dash-panel").forEach((p) => p.classList.remove("active"));
    tab.classList.add("active");
    document.getElementById(tab.dataset.tab).classList.add("active");
  });
});

// ---- Bookings panel rendering ----
const bookingsBody = document.getElementById("bookingsTableBody");
const bookingsEmpty = document.getElementById("bookingsEmpty");
const bookingSearch = document.getElementById("bookingSearch");
const bookingStatusFilter = document.getElementById("bookingStatusFilter");

function renderBookings() {
  const q = bookingSearch.value.trim().toLowerCase();
  const statusFilter = bookingStatusFilter.value;
  const bookings = OASBookings.getBookings().filter((b) => {
    const matchesSearch =
      b.customerName.toLowerCase().includes(q) || b.vehicle.toLowerCase().includes(q);
    const matchesStatus = statusFilter === "All" || b.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  bookingsBody.innerHTML = "";
  if (bookings.length === 0) {
    bookingsEmpty.style.display = "block";
    return;
  }
  bookingsEmpty.style.display = "none";

  bookings.forEach((b) => {
    const tr = document.createElement("tr");
    const date = new Date(b.createdAt).toLocaleDateString();
    tr.innerHTML = `
      <td><strong>${escapeHtml(b.customerName)}</strong><br><span style="color:var(--color-text-muted);font-size:0.82rem;">${escapeHtml(b.customerEmail)}</span></td>
      <td>${escapeHtml(b.phone || "—")}</td>
      <td>${escapeHtml(b.vehicle || "—")}</td>
      <td>${escapeHtml(b.service)}</td>
      <td style="max-width:220px;">${escapeHtml(b.message || "—")}</td>
      <td>${date}</td>
      <td>
        <select class="status-select" data-id="${b.id}">
          <option ${b.status === "Pending" ? "selected" : ""}>Pending</option>
          <option ${b.status === "Confirmed" ? "selected" : ""}>Confirmed</option>
          <option ${b.status === "Completed" ? "selected" : ""}>Completed</option>
          <option ${b.status === "Cancelled" ? "selected" : ""}>Cancelled</option>
        </select>
      </td>
    `;
    bookingsBody.appendChild(tr);
  });

  bookingsBody.querySelectorAll(".status-select").forEach((select) => {
    select.addEventListener("change", (e) => {
      OASBookings.updateBookingStatus(Number(e.target.dataset.id), e.target.value);
      renderBookings();
    });
  });
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

bookingSearch.addEventListener("input", renderBookings);
bookingStatusFilter.addEventListener("change", renderBookings);
renderBookings();
