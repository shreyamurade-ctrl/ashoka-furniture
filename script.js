// Add shadow to navbar on scroll
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".custom-navbar");
  navbar.classList.toggle("shadow", window.scrollY > 50);
});

// Simple welcome message
console.log("Welcome to Ashoka Executive Furniture Website");
