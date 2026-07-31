(function () {
  const STORAGE_KEY = "oas_inventory";

  // ---- Seed data (used only the first time this loads in a browser) -------
  // Reflects the parts OAS Bay actually sells on site (see #pricing on index.html).
  const seedItems = [
    { id: 1, name: "Engine Oil 5W-30 (5L)", category: "Engine Oil", supplier: "Total Uganda", cost: 90000, qty: 18, reorder: 8 },
    { id: 2, name: "Gearbox Oil (4L)", category: "Gearbox Oil", supplier: "Total Uganda", cost: 70000, qty: 10, reorder: 6 },
    { id: 3, name: "Brake Fluid DOT 4 (1L)", category: "Brake Fluid", supplier: "AutoParts Kampala", cost: 16000, qty: 14, reorder: 6 },
    { id: 4, name: "Oil Filter", category: "Filters", supplier: "AutoParts Kampala", cost: 18000, qty: 5, reorder: 8 },
    { id: 5, name: "Brake Pads (Front Set)", category: "Brake Pads", supplier: "AutoParts Kampala", cost: 85000, qty: 6, reorder: 5 },
    { id: 6, name: "Brake Pads (Rear Set)", category: "Brake Pads", supplier: "AutoParts Kampala", cost: 75000, qty: 3, reorder: 5 },
    { id: 7, name: "Grease Cartridge", category: "Other", supplier: "Local Supplier", cost: 12000, qty: 20, reorder: 8 },
    { id: 8, name: "Tyre 195/65R15", category: "Tyres", supplier: "Bridgestone Uganda", cost: 280000, qty: 4, reorder: 4 },
  ];

  function loadItems() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seedItems));
    return seedItems.slice();
  }

  function persistItems() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }

  let items = loadItems();
  let nextId = items.reduce((max, i) => Math.max(max, i.id), 0) + 1;

  // ---- Element references ------------------------------------------------
  const tableBody = document.getElementById("invTableBody");
  const emptyState = document.getElementById("invEmpty");
  const searchInput = document.getElementById("invSearch");
  const categoryFilter = document.getElementById("invCategoryFilter");
  const addBtn = document.getElementById("invAddBtn");

  const statCount = document.getElementById("statCount");
  const statUnits = document.getElementById("statUnits");
  const statValue = document.getElementById("statValue");
  const statLow = document.getElementById("statLow");

  const modalOverlay = document.getElementById("invModalOverlay");
  const modalTitle = document.getElementById("invModalTitle");
  const form = document.getElementById("invForm");
  const cancelBtn = document.getElementById("invCancelBtn");

  const fieldId = document.getElementById("invItemId");
  const fieldName = document.getElementById("invName");
  const fieldCategory = document.getElementById("invCategory");
  const fieldSupplier = document.getElementById("invSupplier");
  const fieldCost = document.getElementById("invCost");
  const fieldQty = document.getElementById("invQty");
  const fieldReorder = document.getElementById("invReorder");

  // Bail out quietly if this script somehow loads on a page without the inventory markup.
  if (!tableBody) return;

  // ---- Helpers ------------------------------------------------------------
  function formatUGX(n) {
    return "UGX " + Number(n).toLocaleString();
  }

  function populateCategoryFilter() {
    const categories = Array.from(new Set(items.map((i) => i.category))).sort();
    categoryFilter.innerHTML = '<option value="All">All Categories</option>';
    categories.forEach((c) => {
      const opt = document.createElement("option");
      opt.value = c;
      opt.textContent = c;
      categoryFilter.appendChild(opt);
    });
  }

  function getFiltered() {
    const q = searchInput.value.trim().toLowerCase();
    const cat = categoryFilter.value;
    return items.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(q) || item.supplier.toLowerCase().includes(q);
      const matchesCategory = cat === "All" || item.category === cat;
      return matchesSearch && matchesCategory;
    });
  }

  function renderStats() {
    const totalUnits = items.reduce((sum, i) => sum + i.qty, 0);
    const totalValue = items.reduce((sum, i) => sum + i.qty * i.cost, 0);
    const lowCount = items.filter((i) => i.qty <= i.reorder).length;

    statCount.textContent = items.length;
    statUnits.textContent = totalUnits;
    statValue.textContent = formatUGX(totalValue);
    statLow.textContent = lowCount;
  }

  function renderTable() {
    const filtered = getFiltered();
    tableBody.innerHTML = "";

    if (filtered.length === 0) {
      emptyState.style.display = "block";
      renderStats();
      return;
    }
    emptyState.style.display = "none";

    filtered.forEach((item) => {
      const isLow = item.qty <= item.reorder;
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td class="inv-part-name">${escapeHtml(item.name)}</td>
        <td>${escapeHtml(item.category)}</td>
        <td>${escapeHtml(item.supplier)}</td>
        <td>${formatUGX(item.cost)}</td>
        <td>
          <span class="inv-qty-controls">
            <button type="button" class="inv-qty-btn" data-action="dec" data-id="${item.id}">−</button>
            <span>${item.qty}</span>
            <button type="button" class="inv-qty-btn" data-action="inc" data-id="${item.id}">+</button>
          </span>
        </td>
        <td><span class="inv-status ${isLow ? "inv-status--low" : "inv-status--ok"}">${isLow ? "Low Stock" : "OK"}</span></td>
        <td>${formatUGX(item.qty * item.cost)}</td>
        <td>
          <span class="inv-row-actions">
            <button type="button" class="inv-action-btn" data-action="edit" data-id="${item.id}">Edit</button>
            <button type="button" class="inv-action-btn danger" data-action="delete" data-id="${item.id}">Delete</button>
          </span>
        </td>
      `;
      tableBody.appendChild(tr);
    });

    renderStats();
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  // ---- Modal handling -------------------------------------------------------
  function openModal(item) {
    if (item) {
      modalTitle.textContent = "Edit Item";
      fieldId.value = item.id;
      fieldName.value = item.name;
      fieldCategory.value = item.category;
      fieldSupplier.value = item.supplier;
      fieldCost.value = item.cost;
      fieldQty.value = item.qty;
      fieldReorder.value = item.reorder;
    } else {
      modalTitle.textContent = "Add New Item";
      form.reset();
      fieldId.value = "";
    }
    modalOverlay.classList.add("open");
  }

  function closeModal() {
    modalOverlay.classList.remove("open");
  }

  addBtn.addEventListener("click", () => openModal(null));
  cancelBtn.addEventListener("click", closeModal);
  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = fieldId.value ? Number(fieldId.value) : null;
    const payload = {
      name: fieldName.value.trim(),
      category: fieldCategory.value,
      supplier: fieldSupplier.value.trim(),
      cost: Number(fieldCost.value) || 0,
      qty: Number(fieldQty.value) || 0,
      reorder: Number(fieldReorder.value) || 0,
    };
    if (!payload.name) return;

    if (id) {
      items = items.map((i) => (i.id === id ? { ...i, ...payload } : i));
    } else {
      items.push({ ...payload, id: nextId++ });
    }
    persistItems();

    populateCategoryFilter();
    renderTable();
    closeModal();
  });

  // ---- Row actions (event delegation) ----------------------------------------
  tableBody.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action]");
    if (!btn) return;
    const id = Number(btn.dataset.id);
    const action = btn.dataset.action;
    const item = items.find((i) => i.id === id);
    if (!item) return;

    if (action === "inc") {
      item.qty += 1;
      persistItems();
      renderTable();
    } else if (action === "dec") {
      item.qty = Math.max(0, item.qty - 1);
      persistItems();
      renderTable();
    } else if (action === "edit") {
      openModal(item);
    } else if (action === "delete") {
      if (window.confirm(`Remove "${item.name}" from inventory?`)) {
        items = items.filter((i) => i.id !== id);
        persistItems();
        populateCategoryFilter();
        renderTable();
      }
    }
  });

  // ---- Search / filter ---------------------------------------------------
  searchInput.addEventListener("input", renderTable);
  categoryFilter.addEventListener("change", renderTable);

  // ---- Init ---------------------------------------------------------------
  populateCategoryFilter();
  renderTable();
})();
