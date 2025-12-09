// ===============================
// Search box toggle functionality
// ===============================

// Select the navbar container
let navbar = document.querySelector(".navbar");

// Select the search icon inside the search box
let searchBox = document.querySelector(".search-box .bx-search");

// Toggle search input visibility on icon click
searchBox.addEventListener("click", () => {
  // Add or remove the 'showInput' class on the navbar
  navbar.classList.toggle("showInput");

  // Change the search icon to close (X) when active
  if (navbar.classList.contains("showInput")) {
    searchBox.classList.replace("bx-search", "bx-x");
  } 
  // Revert back to search icon when closed
  else {
    searchBox.classList.replace("bx-x", "bx-search");
  }
});


// ===============================
// Sidebar open / close functionality


// Select the navigation links container
let navLinks = document.querySelector(".nav-links");

// Select menu open icon (hamburger)
let menuOpenBtn = document.querySelector(".navbar .bx-menu");

// Select menu close icon (X)
let menuCloseBtn = document.querySelector(".nav-links .bx-x");

// Open sidebar by bringing it into view
menuOpenBtn.onclick = function () {
  navLinks.style.left = "0";
};

// Close sidebar by moving it out of view
menuCloseBtn.onclick = function () {
  navLinks.style.left = "-100%";
};


// ==================================
// Sidebar submenu open / close logic
// ==================================

// Toggle HTML & CSS submenu
let htmlcssArrow = document.querySelector(".htmlcss-arrow");
htmlcssArrow.onclick = function () {
  navLinks.classList.toggle("show1");
};

// Toggle nested "More" submenu
let moreArrow = document.querySelector(".more-arrow");
moreArrow.onclick = function () {
  navLinks.classList.toggle("show2");
};

// Toggle JavaScript submenu
let jsArrow = document.querySelector(".js-arrow");
jsArrow.onclick = function () {
  navLinks.classList.toggle("show3");
};
