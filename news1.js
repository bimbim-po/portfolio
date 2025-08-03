document.addEventListener("DOMContentLoaded", () => {
  const isDark = localStorage.getItem("darkMode");

  if (isDark === "true") {
    document.body.classList.add("dark-mode");
    document.documentElement.classList.add("dark-mode");
  } else {
    document.body.classList.remove("dark-mode");
    document.documentElement.classList.remove("dark-mode");
  }
});

// navbar=========================

function toggleMenu() {
    const menu = document.getElementById('mobileMenu');
    menu.style.display = menu.style.display === 'flex' ? 'none' : 'flex';
  }