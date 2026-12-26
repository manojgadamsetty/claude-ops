(function () {
  "use strict";

  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const search = document.getElementById("search");
  const searchStatus = document.getElementById("searchStatus");
  const sidebar = document.getElementById("sidebar");
  const menuButton = document.getElementById("menuButton");
  const backdrop = document.getElementById("backdrop");

  function preferredTheme() {
    const saved = localStorage.getItem("claude-ops-theme");
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function setTheme(theme) {
    root.dataset.theme = theme;
    localStorage.setItem("claude-ops-theme", theme);
    themeToggle.textContent = theme === "dark" ? "Light" : "Dark";
    themeToggle.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
  }

  setTheme(preferredTheme());
  themeToggle.addEventListener("click", function () {
    setTheme(root.dataset.theme === "dark" ? "light" : "dark");
  });

  document.querySelectorAll("pre code").forEach(function (code) {
    const pre = code.closest("pre");
    if (!pre.querySelector(".copy-button")) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "copy-button";
      button.textContent = "Copy";
      button.setAttribute("aria-label", "Copy code");
      button.addEventListener("click", async function () {
        try {
          await navigator.clipboard.writeText(code.textContent);
          button.textContent = "Copied!";
          button.classList.add("copied");
          setTimeout(function () {
            button.textContent = "Copy";
            button.classList.remove("copied");
          }, 1600);
        } catch (error) {
          button.textContent = "Failed";
        }
      });
      pre.appendChild(button);
    }
  });

  document.querySelectorAll(".tabs").forEach(function (tabs) {
    tabs.querySelectorAll('[role="tab"]').forEach(function (tab) {
      tab.addEventListener("click", function () {
        const group = tab.closest(".tabs");
        group.querySelectorAll('[role="tab"]').forEach(function (item) {
          item.setAttribute("aria-selected", String(item === tab));
        });
        group.querySelectorAll(".tab-panel").forEach(function (panel) {
          panel.hidden = panel.dataset.panel !== tab.dataset.tab;
        });
      });
    });
  });

  function filterSections() {
    const term = search.value.trim().toLowerCase();
    const sections = Array.from(document.querySelectorAll(".section.searchable"));
    let visible = 0;
    sections.forEach(function (section) {
      const matches = !term || section.textContent.toLowerCase().includes(term);
      section.classList.toggle("search-hidden", !matches);
      if (matches) visible += 1;
    });
    searchStatus.textContent = visible === sections.length
      ? visible + " sections"
      : visible + " of " + sections.length + " sections";
  }

  search.addEventListener("input", filterSections);
  document.addEventListener("keydown", function (event) {
    if (event.key === "/" && document.activeElement !== search) {
      event.preventDefault();
      search.focus();
    }
    if (event.key === "Escape" && document.activeElement === search) {
      search.value = "";
      filterSections();
      search.blur();
    }
  });

  function closeMenu() {
    sidebar.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    backdrop.hidden = true;
  }
  menuButton.addEventListener("click", function () {
    const opening = !sidebar.classList.contains("open");
    sidebar.classList.toggle("open", opening);
    menuButton.setAttribute("aria-expanded", String(opening));
    backdrop.hidden = !opening;
  });
  backdrop.addEventListener("click", closeMenu);
  sidebar.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  const navLinks = Array.from(document.querySelectorAll(".sidebar a"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          navLinks.forEach(function (link) {
            link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
          });
        }
      });
    }, { rootMargin: "-20% 0px -70% 0px" });
    sections.forEach(function (section) { observer.observe(section); });
  }
})();
