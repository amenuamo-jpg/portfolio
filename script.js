document.addEventListener("DOMContentLoaded", () => {
  // === 1. LIVE ADDIS ABABA CLOCK ===
  const clockElement = document.getElementById("addis-time");

  function updateAddisTime() {
    if (!clockElement) return;
    const now = new Date();
    const options = {
      timeZone: "Africa/Addis_Ababa",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    };
    clockElement.textContent = new Intl.DateTimeFormat("en-GB", options).format(now);
  }

  updateAddisTime();
  setInterval(updateAddisTime, 1000);

  // === 2. DARK / LIGHT THEME TOGGLE ===
  const themeToggle = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("portfolio-theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    if (themeToggle) themeToggle.textContent = "☀";
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("dark-mode");
      const isDark = document.body.classList.contains("dark-mode");
      themeToggle.textContent = isDark ? "☀" : "☾";
      localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
    });
  }

  // === 3. BOTTOM FLOATING DOCK ACTIVE STATE ===
  const navItems = document.querySelectorAll(".nav-item");
  const sections = document.querySelectorAll("section[id]");

  // Highlight clicked tab immediately
  navItems.forEach((item) => {
    item.addEventListener("click", () => {
      navItems.forEach((nav) => nav.classList.remove("active"));
      item.classList.add("active");
    });
  });

  // Update active blue pill automatically on scroll
  window.addEventListener("scroll", () => {
    let currentSection = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 180;
      if (window.scrollY >= sectionTop) {
        currentSection = section.getAttribute("id");
      }
    });

    if (currentSection) {
      navItems.forEach((item) => {
        item.classList.remove("active");
        if (item.getAttribute("href") === `#${currentSection}`) {
          item.classList.add("active");
        }
      });
    }
  });

  // === 4. PROJECT CATEGORY FILTERING ===
  const filterPills = document.querySelectorAll(".filter-pill");
  const projectCards = document.querySelectorAll(".project-card");

  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      filterPills.forEach((btn) => btn.classList.remove("active"));
      pill.classList.add("active");

      const selectedCategory = pill.getAttribute("data-filter");

      projectCards.forEach((card) => {
        const cardCategory = card.getAttribute("data-category");
        if (selectedCategory === "all" || cardCategory.includes(selectedCategory)) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });
    });
  });
});
