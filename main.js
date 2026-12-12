// Supabase connection - PASTE YOUR KEY HERE
const SUPABASE_URL = "https://sfsicedvdftnbnxnkcgxu.supabase.co";
const SUPABASE_KEY = "sb_publishable_zb9ikKZofzLLfF8RBf0Qmw_jioZwOjN";
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY); // Shared utilities for BoardMate
const FAVORITES_KEY = "boardmate_favorites";

function getFavorites() {
  return JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
}

function isFavorite(id) {
  return getFavorites().includes(Number(id));
}

function toggleFavorite(id) {
  id = Number(id);
  const favs = getFavorites();
  const idx = favs.indexOf(id);
  if (idx >= 0) favs.splice(idx, 1);
  else favs.push(id);
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favs));
  updateFavCount();
  return favs.includes(id);
}

function updateFavCount() {
  const el = document.getElementById("favCount");
  if (!el) return;
  const n = getFavorites().length;
  el.textContent = n;
  el.style.display = n > 0 ? "inline-flex" : "none";
}

function formatPeso(n) {
  return "₱" + Number(n).toLocaleString("en-PH");
}

function amenityIcon(name) {
  const icons = {
    WiFi: "fa-wifi",
    Water: "fa-faucet-drip",
    Electricity: "fa-bolt",
    Kitchen: "fa-utensils",
    CR: "fa-toilet",
    CCTV: "fa-video",
  };
  return icons[name] || "fa-circle-check";
}

function starRating() {
  return "";
}

function getQueryParam(key) {
  return new URLSearchParams(window.location.search).get(key);
}

function buildListingCard(h) {
  const fav = isFavorite(h.id);
  const amenitiesPreview = h.amenities
    .slice(0, 4)
    .map(
      (a) =>
        `<span class="amenity-tag" title="${a}"><i class="fa-solid ${amenityIcon(a)}"></i><span>${a}</span></span>`,
    )
    .join("");
  const more =
    h.amenities.length > 4
      ? `<span class="amenity-tag more">+${h.amenities.length - 4}</span>`
      : "";
  return `
  <article class="listing-card" data-id="${h.id}">
    <a class="card-image" href="detail.html?id=${h.id}">
      <img src="${h.images[0]}" alt="${h.name}" loading="lazy">
      <span class="card-badge">${h.gender}</span>
      <span class="card-price">${formatPeso(h.price)}<small>/mo</small></span>
    </a>
    <button class="fav-btn ${fav ? "active" : ""}" data-fav-id="${h.id}" aria-label="Save to favorites">
      <i class="${fav ? "fa-solid" : "fa-regular"} fa-heart"></i>
    </button>
    <div class="card-body">
      <div class="card-meta">
        <span class="room-type-pill">${h.roomType}</span>
        <span class="slots ${h.slots <= 2 ? "low" : ""}"><i class="fa-solid fa-bed"></i> ${h.slots} slot${h.slots > 1 ? "s" : ""} left</span>
      </div>
      <h3 class="card-title"><a href="detail.html?id=${h.id}">${h.name}</a></h3>
      <p class="card-location"><i class="fa-solid fa-location-dot"></i> ${h.location}</p>
      <div class="card-amenities">${amenitiesPreview}${more}</div>
    </div>
  </article>`;
}

function bindFavoriteButtons(container = document) {
  container.querySelectorAll("[data-fav-id]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const id = btn.getAttribute("data-fav-id");
      const active = toggleFavorite(id);
      btn.classList.toggle("active", active);
      btn.querySelector("i").className =
        (active ? "fa-solid" : "fa-regular") + " fa-heart";
      // if on favorites page, remove card
      if (document.body.dataset.page === "favorites" && !active) {
        const card = btn.closest(".listing-card");
        if (card) card.remove();
        const remaining = document.querySelectorAll(".listing-card").length;
        const empty = document.getElementById("emptyFavorites");
        if (empty) empty.style.display = remaining === 0 ? "block" : "none";
      }
    });
  });
}

function initMobileNav() {
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("navLinks");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", () => {
    nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", nav.classList.contains("open"));
  });
}

function initHeaderScroll() {
  const header = document.querySelector(".site-header");
  if (!header) return;
  const onScroll = () =>
    header.classList.toggle("scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function showToast(msg) {
  let t = document.querySelector(".toast");
  if (!t) {
    t = document.createElement("div");
    t.className = "toast";
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2400);
}

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initHeaderScroll();
  updateFavCount();
});
