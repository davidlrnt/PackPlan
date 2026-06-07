const STORAGE_KEY = "overland-packer-state-v1";

const quickKits = [
  { id: "essentials", label: "Essentials", tag: "essential" },
  { id: "remote", label: "Remote roads", tag: "remote" },
  { id: "kitchen", label: "Camp kitchen", tag: "kitchen" },
  { id: "water", label: "Water day", tag: "water" },
  { id: "cold", label: "Cold night", tag: "cold" },
  { id: "comfort", label: "Comfort", tag: "comfort" }
];

const baseCategories = [
  {
    id: "shelter",
    name: "Shelter",
    note: "Camp structure, shade, and repairs",
    items: [
      item("tent", "Tent", ["essential", "weekend"]),
      item("ground-tarp", "Ground tarp", ["essential"]),
      item("tent-stakes", "Tent stakes", ["essential"]),
      item("mallet", "Mallet", ["essential"]),
      item("canopy", "Canopy or shade awning", ["comfort"]),
      item("guy-lines", "Extra guy lines", ["remote"]),
      item("tent-repair", "Tent repair tape", ["remote"]),
      item("camp-rug", "Outdoor rug", ["comfort"])
    ]
  },
  {
    id: "sleeping",
    name: "Sleeping",
    note: "Warmth, padding, and night comfort",
    items: [
      item("sleeping-bag", "Sleeping bag", ["essential", "cold"]),
      item("sleeping-pad", "Sleeping pad", ["essential"]),
      item("camp-pillow", "Camp pillow", ["essential", "comfort"]),
      item("extra-blanket", "Extra blanket", ["cold", "comfort"]),
      item("base-layer-sleep", "Sleep base layers", ["cold"]),
      item("earplugs", "Earplugs", ["comfort"]),
      item("eye-mask", "Eye mask", ["comfort"]),
      item("hot-water-bottle", "Hot water bottle", ["cold"])
    ]
  },
  {
    id: "kitchen",
    name: "Cooking",
    note: "Stove, prep, serving, and clean-up",
    items: [
      item("stove", "Camp stove", ["essential", "kitchen"]),
      item("propane", "Propane tanks", ["essential", "kitchen"]),
      item("lighter", "Lighter", ["essential", "kitchen"]),
      item("matches", "Waterproof matches", ["remote", "kitchen"]),
      item("cook-pot", "Cooking pot", ["essential", "kitchen"]),
      item("pan", "Pan", ["kitchen"]),
      item("cooking-utensils", "Cooking utensils", ["essential", "kitchen"]),
      item("knife", "Camp knife", ["essential", "kitchen"]),
      item("cutting-board", "Cutting board", ["kitchen"]),
      item("plates-bowls", "Plates and bowls", ["essential", "kitchen"]),
      item("mugs", "Mugs", ["essential", "kitchen"]),
      item("french-press", "Coffee maker", ["kitchen", "comfort"]),
      item("dish-soap", "Dish soap", ["essential", "kitchen"]),
      item("sponge", "Sponge", ["essential", "kitchen"]),
      item("trash-bags", "Trash bags", ["essential"]),
      item("foil", "Foil", ["kitchen"]),
      item("paper-towels", "Paper towels", ["kitchen"]),
      item("cooler", "Cooler", ["essential", "kitchen"]),
      item("dry-food-bin", "Dry food bin", ["kitchen", "remote"])
    ]
  },
  {
    id: "food-water",
    name: "Food & Water",
    note: "Meals, hydration, and daily basics",
    items: [
      item("breakfasts", "Breakfasts", ["essential"]),
      item("lunches", "Lunches", ["essential"]),
      item("dinners", "Dinners", ["essential"]),
      item("snacks", "Snacks", ["essential"]),
      item("coffee", "Coffee", ["kitchen", "comfort"]),
      item("tea", "Tea", ["kitchen", "comfort"]),
      item("condiments", "Condiments", ["kitchen"]),
      item("spices", "Spices", ["kitchen"]),
      item("water-jug", "Water jug", ["essential", "water", "remote"]),
      item("water-bottle", "Water bottle", ["essential", "water"]),
      item("water-filter", "Water filter", ["remote", "water"]),
      item("electrolytes", "Electrolyte mix", ["water"]),
      item("ice", "Ice", ["kitchen"]),
      item("bear-canister", "Bear canister", ["remote"])
    ]
  },
  {
    id: "clothing",
    name: "Clothing",
    note: "Layers for weather and camp life",
    items: [
      item("rain-jacket", "Rain jacket", ["essential"]),
      item("warm-jacket", "Warm jacket", ["essential", "cold"]),
      item("base-layers", "Base layers", ["cold"]),
      item("shirts", "Shirts", ["essential"]),
      item("pants", "Pants", ["essential"]),
      item("socks", "Socks", ["essential"]),
      item("underwear", "Underwear", ["essential"]),
      item("beanie", "Beanie", ["cold"]),
      item("gloves", "Gloves", ["cold"]),
      item("camp-shoes", "Camp shoes", ["comfort"]),
      item("hiking-boots", "Hiking boots", ["essential"]),
      item("sun-hat", "Sun hat", ["water"]),
      item("swimsuit", "Swimsuit", ["water"]),
      item("laundry-bag", "Laundry bag", ["comfort"])
    ]
  },
  {
    id: "safety",
    name: "Safety",
    note: "Emergency, wildlife, and visibility",
    items: [
      item("first-aid", "First aid kit", ["essential", "remote"]),
      item("medications", "Medications", ["essential"]),
      item("sunscreen", "Sunscreen", ["essential", "water"]),
      item("mosquito-spray", "Mosquito spray", ["essential"]),
      item("bear-spray", "Bear spray", ["remote"]),
      item("emergency-blanket", "Emergency blanket", ["remote", "cold"]),
      item("whistle", "Whistle", ["remote"]),
      item("fire-extinguisher", "Fire extinguisher", ["essential", "remote"]),
      item("headlamp", "Headlamp", ["essential"]),
      item("spare-batteries", "Spare batteries", ["essential", "remote"]),
      item("multi-tool", "Multi-tool", ["essential", "remote"]),
      item("work-gloves", "Work gloves", ["remote"])
    ]
  },
  {
    id: "navigation",
    name: "Navigation & Comms",
    note: "Route finding, power, and contact",
    items: [
      item("phone", "Phone", ["essential"]),
      item("offline-maps", "Offline maps", ["essential", "remote"]),
      item("paper-map", "Paper map", ["remote"]),
      item("compass", "Compass", ["remote"]),
      item("walkies", "Walkies", ["remote"]),
      item("satellite-communicator", "Satellite communicator", ["remote"]),
      item("phone-charger", "Phone charger", ["essential"]),
      item("power-bank", "Power bank", ["essential", "remote"]),
      item("twelve-volt-adapter", "12V adapter", ["essential"]),
      item("route-notes", "Route notes", ["remote"])
    ]
  },
  {
    id: "vehicle-recovery",
    name: "Vehicle & Recovery",
    note: "Tires, traction, and trail fixes",
    items: [
      item("spare-tire", "Spare tire", ["essential", "remote"]),
      item("tire-repair-kit", "Tire repair kit", ["remote"]),
      item("air-compressor", "Air compressor", ["remote"]),
      item("tire-gauge", "Tire gauge", ["remote"]),
      item("traction-boards", "Traction boards", ["remote"]),
      item("recovery-strap", "Recovery strap", ["remote"]),
      item("shackles", "Recovery shackles", ["remote"]),
      item("shovel", "Shovel", ["remote"]),
      item("jumper-cables", "Jumper cables", ["essential", "remote"]),
      item("jump-starter", "Jump starter", ["remote"]),
      item("engine-oil", "Engine oil", ["remote"]),
      item("coolant", "Coolant", ["remote"]),
      item("funnel", "Funnel", ["remote"]),
      item("jack", "Jack", ["essential", "remote"]),
      item("lug-wrench", "Lug wrench", ["essential", "remote"])
    ]
  },
  {
    id: "tools",
    name: "Tools & Repair",
    note: "Small fixes and camp rigging",
    items: [
      item("tool-roll", "Basic tool roll", ["remote"]),
      item("duct-tape", "Duct tape", ["essential", "remote"]),
      item("zip-ties", "Zip ties", ["essential", "remote"]),
      item("bungee-cords", "Bungee cords", ["remote"]),
      item("paracord", "Paracord", ["remote"]),
      item("spare-fuses", "Spare fuses", ["remote"]),
      item("ratchet-straps", "Ratchet straps", ["remote"]),
      item("tarp-clips", "Tarp clips", ["remote"]),
      item("spare-keys", "Spare keys", ["remote"]),
      item("rags", "Rags", ["remote"])
    ]
  },
  {
    id: "hygiene",
    name: "Hygiene",
    note: "Clean-up, bathroom, and personal care",
    items: [
      item("toothbrush", "Toothbrush", ["essential"]),
      item("toothpaste", "Toothpaste", ["essential"]),
      item("wipes", "Wipes", ["essential"]),
      item("camp-towel", "Towel", ["essential", "water"]),
      item("toilet-paper", "Toilet paper", ["essential"]),
      item("trowel", "Trowel", ["remote"]),
      item("hand-sanitizer", "Hand sanitizer", ["essential"]),
      item("biodegradable-soap", "Biodegradable soap", ["essential"]),
      item("shower-bag", "Shower bag", ["comfort"]),
      item("waste-bags", "Waste bags", ["essential"]),
      item("deodorant", "Deodorant", ["comfort"])
    ]
  },
  {
    id: "comfort",
    name: "Camp Comfort",
    note: "Downtime and quality-of-life gear",
    items: [
      item("camp-chair", "Camp chair", ["essential", "comfort"]),
      item("camp-table", "Camp table", ["comfort"]),
      item("lantern", "Lantern", ["essential", "comfort"]),
      item("hammock", "Hammock", ["comfort"]),
      item("book", "Book", ["comfort"]),
      item("camera", "Camera", ["comfort"]),
      item("binoculars", "Binoculars", ["comfort"]),
      item("games", "Games", ["comfort"]),
      item("portable-speaker", "Portable speaker", ["comfort"]),
      item("bug-net", "Bug net", ["comfort"])
    ]
  },
  {
    id: "activities",
    name: "Activities",
    note: "Water, hiking, riding, and hobbies",
    items: [
      item("paddle-board", "Paddle board", ["water"]),
      item("paddle", "Paddle", ["water"]),
      item("pfd", "PFD", ["water"]),
      item("dry-bag", "Dry bag", ["water"]),
      item("daypack", "Daypack", ["essential"]),
      item("hiking-poles", "Hiking poles", ["comfort"]),
      item("bike-helmet", "Bike helmet", []),
      item("bike-repair-kit", "Bike repair kit", []),
      item("fishing-kit", "Fishing kit", ["comfort"]),
      item("camera-tripod", "Camera tripod", ["comfort"])
    ]
  },
  {
    id: "documents",
    name: "Documents & Money",
    note: "Access, permits, and backup payment",
    items: [
      item("driver-license", "Driver license", ["essential"]),
      item("registration", "Vehicle registration", ["essential"]),
      item("insurance", "Insurance card", ["essential"]),
      item("park-pass", "Park pass", ["essential"]),
      item("cash", "Cash", ["essential", "remote"]),
      item("cards", "Credit or debit card", ["essential"]),
      item("reservations", "Reservations", ["essential"]),
      item("permits", "Permits", ["remote"])
    ]
  },
  {
    id: "family-pets",
    name: "Family & Pets",
    note: "Small passengers and trail companions",
    items: [
      item("pet-food", "Pet food", []),
      item("pet-water-bowl", "Pet water bowl", []),
      item("pet-leash", "Leash", []),
      item("pet-bed", "Pet bed", []),
      item("kid-snacks", "Kid snacks", []),
      item("kid-layers", "Kid layers", ["cold"]),
      item("diapers", "Diapers", []),
      item("favorite-toy", "Favorite toy", [])
    ]
  }
];

const elements = {
  selectionView: document.querySelector("#selection-view"),
  checklistView: document.querySelector("#checklist-view"),
  categoryList: document.querySelector("#category-list"),
  packedList: document.querySelector("#packed-list"),
  selectedCount: document.querySelector("#selected-count"),
  barSelectedCount: document.querySelector("#bar-selected-count"),
  barSummary: document.querySelector("#bar-summary"),
  visibleCount: document.querySelector("#visible-count"),
  generateButton: document.querySelector("#generate-button"),
  actionBar: document.querySelector("#action-bar"),
  searchInput: document.querySelector("#search-input"),
  kitButtons: document.querySelector("#kit-buttons"),
  clearSelection: document.querySelector("#clear-selection"),
  expandAll: document.querySelector("#expand-all"),
  addItemForm: document.querySelector("#add-item-form"),
  customCategory: document.querySelector("#custom-category"),
  packedCount: document.querySelector("#packed-count"),
  remainingCount: document.querySelector("#remaining-count"),
  progressBar: document.querySelector("#progress-bar"),
  editButton: document.querySelector("#edit-button"),
  resetPacked: document.querySelector("#reset-packed"),
  printButton: document.querySelector("#print-button"),
  toast: document.querySelector("#toast")
};

let toastTimer;

const state = loadState();

render();
bindEvents();

function item(id, name, tags = []) {
  return { id, name, tags };
}

function loadState() {
  const fallback = {
    selected: {},
    packed: {},
    collapsed: {},
    customItems: [],
    view: "select",
    filter: ""
  };

  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return {
      ...fallback,
      ...stored,
      selected: stored?.selected || {},
      packed: stored?.packed || {},
      collapsed: stored?.collapsed || {},
      customItems: Array.isArray(stored?.customItems) ? stored.customItems : []
    };
  } catch {
    return fallback;
  }
}

function saveState() {
  prunePackedItems();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function bindEvents() {
  elements.categoryList.addEventListener("click", onCategoryClick);
  elements.categoryList.addEventListener("change", onItemToggle);
  elements.packedList.addEventListener("click", onPackedToggle);
  elements.searchInput.addEventListener("input", onSearch);
  elements.generateButton.addEventListener("click", showChecklist);
  elements.editButton.addEventListener("click", showSelection);
  elements.resetPacked.addEventListener("click", resetPackedItems);
  elements.printButton.addEventListener("click", () => window.print());
  elements.clearSelection.addEventListener("click", clearSelections);
  elements.expandAll.addEventListener("click", expandAllCategories);
  elements.addItemForm.addEventListener("submit", addCustomItem);
}

function render() {
  const categories = getCategories();
  const selectedIds = getSelectedIds();
  const selectedCount = selectedIds.length;

  elements.selectionView.classList.toggle("is-hidden", state.view !== "select");
  elements.checklistView.classList.toggle("is-hidden", state.view !== "checklist");
  elements.actionBar.classList.toggle("is-hidden", state.view !== "select");
  elements.searchInput.value = state.filter;

  renderKitButtons();
  renderCategorySelect(categories);
  renderCategories(categories);
  renderChecklist(categories);
  renderCounts(categories, selectedCount);

  elements.generateButton.disabled = selectedCount === 0;
  saveState();
}

function renderKitButtons() {
  elements.kitButtons.innerHTML = quickKits
    .map((kit) => `<button class="kit-button" type="button" data-kit="${kit.id}">${escapeHtml(kit.label)}</button>`)
    .join("");

  elements.kitButtons.querySelectorAll("[data-kit]").forEach((button) => {
    button.addEventListener("click", () => applyQuickKit(button.dataset.kit));
  });
}

function renderCategorySelect(categories) {
  elements.customCategory.innerHTML = categories
    .filter((category) => !category.customOnly)
    .map((category) => `<option value="${escapeHtml(category.id)}">${escapeHtml(category.name)}</option>`)
    .join("");
}

function renderCategories(categories) {
  const query = state.filter.trim().toLowerCase();
  let visibleItems = 0;

  const markup = categories
    .map((category, index) => {
      const filteredItems = category.items.filter((gearItem) => matchesFilter(gearItem, category, query));
      if (query && filteredItems.length === 0) return "";
      visibleItems += filteredItems.length;

      const selectedInCategory = category.items.filter((gearItem) => state.selected[gearItem.id]).length;
      const isOpen = query ? true : isCategoryOpen(category.id, index);

      return `
        <article class="category ${isOpen ? "is-open" : ""}" data-category-id="${escapeHtml(category.id)}">
          <button class="category-toggle" type="button" aria-expanded="${isOpen}" data-toggle-category="${escapeHtml(category.id)}">
            <span>
              <span class="category-title">${escapeHtml(category.name)}</span>
              <span class="category-meta">${escapeHtml(category.note)}</span>
            </span>
            <span class="category-count">${selectedInCategory} / ${category.items.length}</span>
            <span class="chevron" aria-hidden="true">v</span>
          </button>
          <div class="item-grid">
            ${filteredItems.map(renderGearItem).join("")}
          </div>
        </article>
      `;
    })
    .join("");

  elements.categoryList.innerHTML =
    markup || `<div class="empty-state">No matching items.</div>`;
  elements.visibleCount.textContent = `${visibleItems} ${visibleItems === 1 ? "item" : "items"}`;
}

function renderGearItem(gearItem) {
  const isSelected = Boolean(state.selected[gearItem.id]);
  const customButton = gearItem.custom
    ? `<button class="remove-custom" type="button" data-remove-custom="${escapeHtml(gearItem.id)}" aria-label="Remove ${escapeHtml(gearItem.name)}">x</button>`
    : "";

  return `
    <div class="gear-row ${isSelected ? "is-selected" : ""}">
      <label class="gear-item">
        <input type="checkbox" data-item-id="${escapeHtml(gearItem.id)}" ${isSelected ? "checked" : ""}>
        <span class="check-visual" aria-hidden="true"></span>
        <span class="gear-name">${escapeHtml(gearItem.name)}</span>
      </label>
      ${customButton}
    </div>
  `;
}

function renderChecklist(categories) {
  const selectedCategories = categories
    .map((category) => ({
      ...category,
      items: category.items.filter((gearItem) => state.selected[gearItem.id])
    }))
    .filter((category) => category.items.length > 0);

  elements.packedList.innerHTML = selectedCategories.length
    ? selectedCategories
        .map((category) => `
          <section class="check-category">
            <h3>${escapeHtml(category.name)}</h3>
            ${category.items.map(renderPackedItem).join("")}
          </section>
        `)
        .join("")
    : `<div class="empty-state">No items selected.</div>`;
}

function renderPackedItem(gearItem) {
  const isPacked = Boolean(state.packed[gearItem.id]);

  return `
    <button class="check-item ${isPacked ? "is-packed" : ""}" type="button" data-packed-id="${escapeHtml(gearItem.id)}" aria-pressed="${isPacked}">
      <span class="packed-dot" aria-hidden="true">✓</span>
      <span class="packed-text">${escapeHtml(gearItem.name)}</span>
    </button>
  `;
}

function renderCounts(categories, selectedCount) {
  const packedIds = getSelectedIds().filter((id) => state.packed[id]);
  const packedCount = packedIds.length;
  const remaining = selectedCount - packedCount;
  const totalItems = categories.reduce((sum, category) => sum + category.items.length, 0);
  const percentage = selectedCount === 0 ? 0 : Math.round((packedCount / selectedCount) * 100);

  elements.selectedCount.textContent = selectedCount;
  elements.barSelectedCount.textContent = `${selectedCount} selected`;
  elements.barSummary.textContent = `${totalItems} total items`;
  elements.packedCount.textContent = `${packedCount} / ${selectedCount} packed`;
  elements.remainingCount.textContent =
    selectedCount === 0 ? "0 remaining" : `${remaining} ${remaining === 1 ? "remaining" : "remaining"}`;
  elements.progressBar.style.width = `${percentage}%`;
}

function onCategoryClick(event) {
  const toggle = event.target.closest("[data-toggle-category]");
  const remove = event.target.closest("[data-remove-custom]");

  if (remove) {
    removeCustomItem(remove.dataset.removeCustom);
    return;
  }

  if (!toggle) return;

  const categoryId = toggle.dataset.toggleCategory;
  const isOpenNow = toggle.getAttribute("aria-expanded") === "true";
  state.collapsed[categoryId] = isOpenNow;
  render();
}

function onItemToggle(event) {
  const checkbox = event.target.closest("[data-item-id]");
  if (!checkbox) return;

  const itemId = checkbox.dataset.itemId;
  if (checkbox.checked) {
    state.selected[itemId] = true;
  } else {
    delete state.selected[itemId];
    delete state.packed[itemId];
  }

  render();
}

function onPackedToggle(event) {
  const button = event.target.closest("[data-packed-id]");
  if (!button) return;

  const itemId = button.dataset.packedId;
  state.packed[itemId] = !state.packed[itemId];
  if (!state.packed[itemId]) delete state.packed[itemId];
  render();
}

function onSearch(event) {
  state.filter = event.target.value;
  render();
}

function showChecklist() {
  if (getSelectedIds().length === 0) return;
  state.view = "checklist";
  state.filter = "";
  window.scrollTo({ top: 0, behavior: "smooth" });
  render();
}

function showSelection() {
  state.view = "select";
  window.scrollTo({ top: 0, behavior: "smooth" });
  render();
}

function resetPackedItems() {
  state.packed = {};
  render();
  showToast("Packed items reset.");
}

function clearSelections() {
  if (getSelectedIds().length === 0) return;

  state.selected = {};
  state.packed = {};
  state.view = "select";
  render();
  showToast("Selections cleared.");
}

function expandAllCategories() {
  baseCategories.forEach((category) => {
    state.collapsed[category.id] = false;
  });
  render();
}

function applyQuickKit(kitId) {
  const kit = quickKits.find((candidate) => candidate.id === kitId);
  if (!kit) return;

  const matchingItems = getAllItems().filter((gearItem) => gearItem.tags?.includes(kit.tag));
  matchingItems.forEach((gearItem) => {
    state.selected[gearItem.id] = true;
  });

  render();
  showToast(`${kit.label} added.`);
}

function addCustomItem(event) {
  event.preventDefault();
  const form = new FormData(elements.addItemForm);
  const name = String(form.get("name") || "").trim();
  const categoryId = String(form.get("category") || "comfort");
  if (!name) return;

  const id = `custom-${Date.now()}-${slugify(name)}`;
  state.customItems.push({ id, name, categoryId, custom: true, tags: [] });
  state.selected[id] = true;
  elements.addItemForm.reset();
  render();
  showToast(`${name} added.`);
}

function removeCustomItem(itemId) {
  state.customItems = state.customItems.filter((gearItem) => gearItem.id !== itemId);
  delete state.selected[itemId];
  delete state.packed[itemId];
  render();
}

function getCategories() {
  return baseCategories.map((category) => ({
    ...category,
    items: [
      ...category.items,
      ...state.customItems.filter((gearItem) => gearItem.categoryId === category.id)
    ]
  }));
}

function getAllItems() {
  return getCategories().flatMap((category) => category.items);
}

function getSelectedIds() {
  return Object.keys(state.selected).filter((id) => state.selected[id]);
}

function prunePackedItems() {
  const selected = new Set(getSelectedIds());
  Object.keys(state.packed).forEach((id) => {
    if (!selected.has(id)) delete state.packed[id];
  });
}

function isCategoryOpen(categoryId, index) {
  if (Object.prototype.hasOwnProperty.call(state.collapsed, categoryId)) {
    return !state.collapsed[categoryId];
  }

  return index < 4;
}

function matchesFilter(gearItem, category, query) {
  if (!query) return true;
  const haystack = `${gearItem.name} ${category.name} ${category.note}`.toLowerCase();
  return haystack.includes(query);
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  elements.toast.textContent = message;
  elements.toast.classList.add("is-visible");
  toastTimer = window.setTimeout(() => {
    elements.toast.classList.remove("is-visible");
  }, 1800);
}

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 28) || "item";
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
