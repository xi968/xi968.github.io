// Small client-side behaviour for the personal page.
(function () {
  // --- mobile navigation ---------------------------------------------------
  const navToggle = document.getElementById("nav-toggle");
  const nav = document.getElementById("site-nav");
  navToggle.addEventListener("click", function () {
    nav.classList.toggle("open");
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") nav.classList.remove("open");
  });

  // --- light / dark theme, remembered in localStorage ----------------------
  const themeToggle = document.getElementById("theme-toggle");
  const saved = localStorage.getItem("theme");
  if (saved) document.documentElement.setAttribute("data-theme", saved);
  themeToggle.addEventListener("click", function () {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  });

  // --- reveal sections while scrolling -------------------------------------
  const sections = document.querySelectorAll(".section, .hero");
  sections.forEach(function (s) { s.classList.add("reveal"); });
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    sections.forEach(function (s) { observer.observe(s); });
  } else {
    sections.forEach(function (s) { s.classList.add("visible"); });
  }

  // --- point the repository link to the repo that hosts this page ---------
  const repoLink = document.getElementById("repo-link");
  if (repoLink && location.hostname.endsWith("github.io")) {
    const parts = location.hostname.split(".");
    const owner = parts[0];
    const segments = location.pathname.split("/").filter(Boolean);
    const repo = segments.length ? segments[0] : owner + ".github.io";
    repoLink.href = "https://github.com/" + owner + "/" + repo;
  }
})();
