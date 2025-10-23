// ===== MOBILE MENU TOGGLE =====
const menuIcon = document.getElementById("menu-icon");
const navLinks = document.getElementById("navLinks");

menuIcon.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// ===== DROPDOWN MENU TOGGLE =====
const servicesBtn = document.getElementById("servicesBtn");
const servicesDropdown = document.getElementById("servicesDropdown");

servicesBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  servicesDropdown.style.display =
    servicesDropdown.style.display === "block" ? "none" : "block";
});

// Hide dropdown when clicking elsewhere
document.addEventListener("click", () => {
  servicesDropdown.style.display = "none";
});
