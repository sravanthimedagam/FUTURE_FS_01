/* ===================================
   FreshCart — JavaScript
   =================================== */

// ========== Product Data ==========
const products = [
  { id: 1, name: "Organic Spinach", price: 3.49, category: "leafy", badge: "Organic", emoji: "🥬" },
  { id: 2, name: "Fresh Carrots", price: 2.29, category: "root", badge: "Fresh", emoji: "🥕" },
  { id: 3, name: "Roma Tomatoes", price: 4.99, category: "fruit", badge: "Popular", emoji: "🍅" },
  { id: 4, name: "Fresh Basil", price: 1.99, category: "herbs", badge: "Organic", emoji: "🌿" },
  { id: 5, name: "Red Bell Pepper", price: 3.79, category: "fruit", badge: "Fresh", emoji: "🌶️" },
  { id: 6, name: "Sweet Potatoes", price: 2.99, category: "root", badge: "Popular", emoji: "🍠" },
  { id: 7, name: "Broccoli Crown", price: 3.29, category: "leafy", badge: "Organic", emoji: "🥦" },
  { id: 8, name: "Cilantro Bunch", price: 1.49, category: "herbs", badge: "Fresh", emoji: "🌱" },
  { id: 9, name: "Cucumber", price: 1.89, category: "fruit", badge: "Fresh", emoji: "🥒" },
  { id: 10, name: "Red Onion", price: 1.69, category: "root", badge: "Popular", emoji: "🧅" },
  { id: 11, name: "Kale Bundle", price: 3.99, category: "leafy", badge: "Organic", emoji: "🥗" },
  { id: 12, name: "Rosemary", price: 2.49, category: "herbs", badge: "Organic", emoji: "🌾" },
];

// Today's prices data
const todayPrices = [
  { emoji: "🥬", name: "Spinach", price: "$3.49/lb" },
  { emoji: "🥕", name: "Carrots", price: "$2.29/lb" },
  { emoji: "🍅", name: "Tomatoes", price: "$4.99/lb" },
  { emoji: "🌿", name: "Basil", price: "$1.99/bunch" },
  { emoji: "🌶️", name: "Bell Pepper", price: "$3.79/each" },
  { emoji: "🍠", name: "Sweet Potato", price: "$2.99/lb" },
  { emoji: "🥦", name: "Broccoli", price: "$3.29/lb" },
  { emoji: "🧅", name: "Red Onion", price: "$1.69/lb" },
  { emoji: "🥒", name: "Cucumber", price: "$1.89/each" },
  { emoji: "🌱", name: "Cilantro", price: "$1.49/bunch" },
];

// ========== State ==========
let cartCount = 0;

// ========== DOM References ==========
const navbar = document.getElementById("navbar");
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const navLinks = document.getElementById("navLinks");
const cartCountEl = document.getElementById("cartCount");
const productGrid = document.getElementById("productGrid");
const filterCategory = document.getElementById("filterCategory");
const sortBy = document.getElementById("sortBy");
const heroSearch = document.getElementById("heroSearch");
const heroSearchBtn = document.getElementById("heroSearchBtn");
const pricesScroll = document.getElementById("pricesScroll");

// Modals
const loginModal = document.getElementById("loginModal");
const signupModal = document.getElementById("signupModal");
const loginBtn = document.getElementById("loginBtn");
const loginModalClose = document.getElementById("loginModalClose");
const signupModalClose = document.getElementById("signupModalClose");
const showSignup = document.getElementById("showSignup");
const showLogin = document.getElementById("showLogin");

// Forms
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const contactForm = document.getElementById("contactForm");

// ========== Navbar Scroll Shadow ==========
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 10);
});

// ========== Mobile Menu Toggle ==========
mobileMenuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// Close mobile menu on link click
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// ========== Render Products ==========
function renderProducts(list) {
  productGrid.innerHTML = list
    .map(
      (p) => `
    <div class="product-card">
      <div class="product-img">${p.emoji}</div>
      <div class="product-body">
        <span class="product-badge ${p.badge === "Organic" ? "organic" : ""}">${p.badge}</span>
        <h3 class="product-name">${p.name}</h3>
        <p class="product-price">$${p.price.toFixed(2)}</p>
        <button class="btn btn-primary btn-full btn-sm" onclick="addToCart()">Add to Cart</button>
      </div>
    </div>`
    )
    .join("");
}

// ========== Filter & Sort ==========
function getFilteredProducts() {
  let filtered = [...products];
  const cat = filterCategory.value;
  const sort = sortBy.value;
  const search = heroSearch.value.toLowerCase().trim();

  // Category filter
  if (cat !== "all") {
    filtered = filtered.filter((p) => p.category === cat);
  }

  // Search filter
  if (search) {
    filtered = filtered.filter((p) => p.name.toLowerCase().includes(search));
  }

  // Sort
  switch (sort) {
    case "price-low":
      filtered.sort((a, b) => a.price - b.price);
      break;
    case "price-high":
      filtered.sort((a, b) => b.price - a.price);
      break;
    case "name":
      filtered.sort((a, b) => a.name.localeCompare(b.name));
      break;
  }

  return filtered;
}

function applyFilters() {
  renderProducts(getFilteredProducts());
}

filterCategory.addEventListener("change", applyFilters);
sortBy.addEventListener("change", applyFilters);
heroSearchBtn.addEventListener("click", applyFilters);
heroSearch.addEventListener("keyup", (e) => {
  if (e.key === "Enter") applyFilters();
});

// Category card clicks
document.querySelectorAll(".category-card").forEach((card) => {
  card.addEventListener("click", () => {
    const cat = card.dataset.category;
    filterCategory.value = cat;
    applyFilters();
    document.getElementById("products").scrollIntoView({ behavior: "smooth" });
  });
});

// ========== Add to Cart ==========
function addToCart() {
  cartCount++;
  cartCountEl.textContent = cartCount;
  cartCountEl.style.transform = "scale(1.4)";
  setTimeout(() => (cartCountEl.style.transform = "scale(1)"), 200);
}

// ========== Today's Prices ==========
function renderPrices() {
  pricesScroll.innerHTML = todayPrices
    .map(
      (item) => `
    <div class="price-item">
      <div class="emoji">${item.emoji}</div>
      <div class="name">${item.name}</div>
      <div class="price">${item.price}</div>
    </div>`
    )
    .join("");
}

// ========== Modals ==========
function openModal(modal) {
  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}
function closeModal(modal) {
  modal.classList.remove("active");
  document.body.style.overflow = "";
}

loginBtn.addEventListener("click", () => openModal(loginModal));
loginModalClose.addEventListener("click", () => closeModal(loginModal));
signupModalClose.addEventListener("click", () => closeModal(signupModal));

showSignup.addEventListener("click", (e) => {
  e.preventDefault();
  closeModal(loginModal);
  setTimeout(() => openModal(signupModal), 200);
});
showLogin.addEventListener("click", (e) => {
  e.preventDefault();
  closeModal(signupModal);
  setTimeout(() => openModal(loginModal), 200);
});

// Close modal on overlay click
[loginModal, signupModal].forEach((modal) => {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal(modal);
  });
});

// ========== Form Validation ==========
function showError(id, msg) {
  document.getElementById(id).textContent = msg;
}
function clearErrors(...ids) {
  ids.forEach((id) => (document.getElementById(id).textContent = ""));
}

// Login form
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  clearErrors("loginEmailError", "loginPasswordError");
  const email = document.getElementById("loginEmail").value.trim();
  const pass = document.getElementById("loginPassword").value;
  let valid = true;

  if (!email || !/\S+@\S+\.\S+/.test(email)) {
    showError("loginEmailError", "Please enter a valid email");
    valid = false;
  }
  if (!pass || pass.length < 6) {
    showError("loginPasswordError", "Password must be at least 6 characters");
    valid = false;
  }
  if (valid) {
    alert("Login successful! (UI demo)");
    closeModal(loginModal);
    loginForm.reset();
  }
});

// Signup form
signupForm.addEventListener("submit", (e) => {
  e.preventDefault();
  clearErrors("signupNameError", "signupEmailError", "signupPasswordError", "signupConfirmError");
  const name = document.getElementById("signupName").value.trim();
  const email = document.getElementById("signupEmail").value.trim();
  const pass = document.getElementById("signupPassword").value;
  const confirm = document.getElementById("signupConfirm").value;
  let valid = true;

  if (!name) {
    showError("signupNameError", "Name is required");
    valid = false;
  }
  if (!email || !/\S+@\S+\.\S+/.test(email)) {
    showError("signupEmailError", "Please enter a valid email");
    valid = false;
  }
  if (!pass || pass.length < 6) {
    showError("signupPasswordError", "Password must be at least 6 characters");
    valid = false;
  }
  if (pass !== confirm) {
    showError("signupConfirmError", "Passwords do not match");
    valid = false;
  }
  if (valid) {
    alert("Account created! (UI demo)");
    closeModal(signupModal);
    signupForm.reset();
  }
});

// Contact form
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("contactName").value.trim();
  const email = document.getElementById("contactEmail").value.trim();
  const msg = document.getElementById("contactMsg").value.trim();

  if (!name || !email || !msg) {
    alert("Please fill in all fields.");
    return;
  }
  if (!/\S+@\S+\.\S+/.test(email)) {
    alert("Please enter a valid email.");
    return;
  }
  alert("Message sent! We'll get back to you soon.");
  contactForm.reset();
});

// ========== Init ==========
renderProducts(products);
renderPrices();
