// (function () {
//   const form = document.getElementById("addItemForm");
//   const saveBtn = document.getElementById("saveBtn");
//   const cancelBtn = document.getElementById("cancelBtn");

//   const itemName = document.getElementById("itemName");
//   const itemCategory = document.getElementById("itemCategory");
//   const itemSupplier = document.getElementById("itemSupplier");
//   const itemCost = document.getElementById("itemCost");
//   const itemQty = document.getElementById("itemQty");

//   const requiredFields = [itemName, itemCost, itemQty];

//   function isDuplicateName(name) {
    if (typeof OASInventory === "undefined") return false;
    const normalized = name.trim().toLowerCase();
    return OASInventory.getItems().some((i) => i.name.trim().toLowerCase() === normalized);
  }

  const validators = {
    itemName: (val) => {
      const trimmed = val.trim();
      if (trimmed.length < 2) return "Enter the item's name.";
      if (isDuplicateName(trimmed)) return "An item with this name already exists.";
      return "";
    },
    itemCost: (val) => {
      if (val === "" || Number.isNaN(Number(val))) return "Enter a valid unit cost.";
      if (Number(val) < 0) return "Unit cost can't be negative.";
      return "";
    },
    itemQty: (val) => {
      if (val === "" || Number.isNaN(Number(val))) return "Enter a valid quantity.";
      if (Number(val) < 0) return "Quantity can't be negative.";
      if (!Number.isInteger(Number(val))) return "Quantity must be a whole number.";
      return "";
    },
  };

  function validateField(input) {
    const message = validators[input.id](input.value);
    const errorEl = document.getElementById(input.id + "Error");
    if (message) {
      input.classList.add("invalid");
      if (errorEl) errorEl.textContent = message;
    } else {
      input.classList.remove("invalid");
      if (errorEl) errorEl.textContent = "";
    }
    return !message;
  }

  requiredFields.forEach((input) => {
    input.addEventListener("input", () => validateField(input));
    input.addEventListener("blur", () => validateField(input));
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const results = requiredFields.map(validateField);
    if (!results.every(Boolean)) {
      const firstInvalid = requiredFields.find((el) => el.classList.contains("invalid"));
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    if (typeof OASInventory !== "undefined") {
      OASInventory.addItem({
        name: itemName.value.trim(),
        category: itemCategory.value,
        supplier: itemSupplier.value.trim(),
        cost: Number(itemCost.value) || 0,
        qty: Number(itemQty.value) || 0,
      });
    }

  //   form.reset();
  //   requiredFields.forEach((el) => el.classList.remove("invalid"));
  //   // Swap this alert for a redirect (e.g. window.location.href = "inventory.html")
  //   // once this is wired into the real site.
  //   alert("Item saved.");
  // });

  cancelBtn.addEventListener("click", () => {
    form.reset();
    requiredFields.forEach((el) => el.classList.remove("invalid"));
    document.querySelectorAll(".field-error").forEach((el) => (el.textContent = ""));
    // Swap this for something like: window.location.href = "inventory.html"
  });
})();
