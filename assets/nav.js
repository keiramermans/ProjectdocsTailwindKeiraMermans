document.addEventListener("DOMContentLoaded", () => {
  const nav = document.querySelector(".top-nav");
  const toggle = document.querySelector(".nav-toggle");

  if (!nav || !toggle) return; // safety for pages without nav

  toggle.addEventListener("click", () => {
    nav.classList.toggle("nav-open");

    toggle.setAttribute(
      "aria-expanded",
      nav.classList.contains("nav-open")
    );
  });
});
