// North Star Bakery: favorite products and accessible inquiry validation.
"use strict";

const products = [
  { id: "bread", name: "Signature Loaf" },
  { id: "pastry", name: "Bakery pastries" },
  { id: "cake", name: "Celebration cakes" }
];
const storageKey = "northStarBakery.favorites";
let favorites = loadFavorites();

function loadFavorites() {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) || "[]");
    return Array.isArray(stored)
      ? [...new Set(stored.filter(id => products.some(product => product.id === id)))]
      : [];
  } catch {
    return [];
  }
}

function saveFavorites() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(favorites));
    return true;
  } catch {
    return false;
  }
}

function favoriteNames() {
  return favorites.map(id => products.find(product => product.id === id).name);
}

function renderFavorites(saved = true) {
  const status = document.querySelector("#favorite-status");
  const list = document.querySelector("#favorite-list");
  const requestLink = document.querySelector("#favorite-request");
  if (!status || !list || !requestLink) return;

  list.replaceChildren();
  favoriteNames().forEach(name => {
    const item = document.createElement("li");
    item.textContent = name;
    list.append(item);
  });
  const count = favorites.length;
  status.textContent = count
    ? count + " favorite" + (count === 1 ? "" : "s") + " saved."
    : "No favorites saved yet.";
  if (!saved) status.textContent += " Browser storage is unavailable; changes will not persist.";
  requestLink.hidden = count === 0;

  document.querySelectorAll("[data-favorite]").forEach(button => {
    const product = products.find(item => item.id === button.dataset.favorite);
    const selected = favorites.includes(product.id);
    button.setAttribute("aria-pressed", String(selected));
    button.textContent = (selected ? "Remove " : "Save ") + product.name;
  });
}

function toggleFavorite(id) {
  favorites = favorites.includes(id)
    ? favorites.filter(item => item !== id)
    : [...favorites, id];
  renderFavorites(saveFavorites());
}

function initProducts() {
  const panel = document.querySelector("#favorites");
  if (!panel) return;
  panel.hidden = false;
  document.querySelectorAll("[data-favorite]").forEach(button => {
    button.hidden = false;
    button.addEventListener("click", () => toggleFavorite(button.dataset.favorite));
  });
  renderFavorites();
}

function addFavoritesToRequest() {
  const details = document.querySelector("#details");
  const request = document.querySelector("#request");
  const status = document.querySelector("#prefill-status");
  const names = favoriteNames();
  if (!names.length) return;
  // Keep any existing user text, and do not append the same list twice.
  const line = "Interested in: " + names.join(", ") + ".";
  if (!details.value.includes(line)) {
    details.value = details.value.trim()
      ? details.value.trim() + "\n" + line
      : line;
  }
  request.value = "preorder";
  updatePickupRequirement();
  if (details.value.trim().length >= 5) showError(details, "");
  showError(request, "");
  status.textContent = "Saved favorites added to your pre-order details.";
}

function initSavedItems() {
  const panel = document.querySelector("#saved-items");
  if (!panel || !favorites.length) return;
  panel.hidden = false;
  document.querySelector("#saved-summary").textContent =
    "Saved favorites: " + favoriteNames().join(", ") + ".";
  document.querySelector("#use-favorites").addEventListener("click", addFavoritesToRequest);
  if (new URLSearchParams(window.location.search).get("favorites") === "1") {
    addFavoritesToRequest();
  }
}

// Each validator returns a specific field message or an empty string.
const validators = {
  name: field => field.value.trim() ? "" : "Please enter your name.",
  email: field => !field.value.trim()
    ? "Please enter your email address."
    : (field.validity.typeMismatch || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim()))
      ? "Enter a valid email address (for example, name@example.com)." : "",
  request: field => field.value ? "" : "Select a request type.",
  pickup: field => document.querySelector("#request").value === "preorder" && !field.value
    ? "Select a pickup date for your pre-order." : "",
  details: field => field.value.trim().length >= 5 ? "" : "Enter at least 5 characters describing your request."
};

function updatePickupRequirement() {
  document.querySelector("#pickup").required = document.querySelector("#request").value === "preorder";
}

function showError(field, message) {
  document.querySelector("#" + field.id + "-error").textContent = message;
  if (message) field.setAttribute("aria-invalid", "true");
  else field.removeAttribute("aria-invalid");
}

function validateField(field) {
  const message = validators[field.id](field);
  showError(field, message);
  return !message;
}

function initForm() {
  const form = document.querySelector("#request-form");
  if (!form) return;
  // Native HTML validation still works if JavaScript is unavailable.
  form.noValidate = true;
  let attempted = false;
  const fields = Object.keys(validators).map(id => document.getElementById(id));
  const status = document.querySelector("#form-status");

  fields.forEach(field => {
    field.addEventListener("input", () => {
      if (field.id === "request") {
        updatePickupRequirement();
        if (attempted) validateField(document.querySelector("#pickup"));
      }
      if (attempted) {
        validateField(field);
        status.textContent = "";
      }
    });
  });

  form.addEventListener("submit", event => {
    event.preventDefault();
    attempted = true;
    updatePickupRequirement();
    const invalid = fields.filter(field => !validateField(field));
    if (invalid.length) {
      status.textContent = "Please correct the highlighted fields.";
      invalid[0].focus();
      return;
    }
    status.textContent = "Your request is valid. This is a demo; no real order was sent.";
  });

  updatePickupRequirement();
  initSavedItems();
}

initProducts();
initForm();
