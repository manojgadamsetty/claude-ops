(function () {
  "use strict";

  const root = document.documentElement;
  const topbar = document.querySelector(".topbar");
  const themeToggle = document.getElementById("themeToggle");
  const searchWrap = document.querySelector(".search-wrap");
  const search = document.getElementById("search");
  const searchStatus = document.getElementById("searchStatus");
  const sidebar = document.getElementById("sidebar");
  const menuButton = document.getElementById("menuButton");
  const backdrop = document.getElementById("backdrop");
  const nav = document.getElementById("courseNav");

  topbar.insertBefore(searchWrap, themeToggle);
  searchWrap.querySelector("label").classList.add("sr-only");
  searchStatus.classList.add("sr-only");

  const lessons = [
    ["setup.html", "Choose an account"],
    ["clients.html", "Choose your workspace"],
    ["architecture.html", "Explain your codebase"],
    ["memory.html", "Focus the conversation"],
    ["building-blocks.html", "Instructions & safeguards"],
    ["skills.html", "Reusable skills"],
    ["commands.html", "Slash commands"],
    ["mcp.html", "Connect tools"],
    ["modes.html", "Choose action level"],
    ["prompting.html", "Write a clear request"],
    ["verification.html", "Verify the answer"],
    ["context.html", "Save useful decisions"],
    ["automation.html", "Automate carefully"],
    ["production-apis.html", "Manage generative APIs"],
    ["models.html", "Choose a model"]
  ];

  function currentTheme() {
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

  setTheme(currentTheme());
  themeToggle.addEventListener("click", function () {
    setTheme(root.dataset.theme === "dark" ? "light" : "dark");
  });

  function buildNavigation() {
    const inModules = window.location.pathname.indexOf("/modules/") !== -1;
    const base = inModules ? "" : "modules/";
    const home = inModules ? "../index.html" : "index.html";
    const currentFile = window.location.pathname.split("/").pop() || "index.html";
    const list = document.createElement("ol");
    const entries = [["index.html", "Start here"], ...lessons];

    entries.forEach(function (entry, index) {
      const item = document.createElement("li");
      const link = document.createElement("a");
      const number = document.createElement("span");
      const label = document.createTextNode(entry[1]);
      link.href = entry[0] === "index.html" ? home : base + entry[0];
      number.textContent = index === 0 ? "⌂" : String(index).padStart(2, "0");
      link.append(number, label);
      if (entry[0] === currentFile) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      }
      link.addEventListener("click", closeMenu);
      item.appendChild(link);
      list.appendChild(item);
    });

    const title = document.createElement("p");
    title.className = "nav-label";
    title.textContent = "Course lessons";
    nav.replaceChildren(title, list);
  }

  buildNavigation();

  document.querySelectorAll("pre code").forEach(function (code) {
    const pre = code.closest("pre");
    if (pre.querySelector(".copy-button")) return;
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
        button.textContent = "Copy failed";
        button.setAttribute("aria-label", "Copy failed; select the code and copy it manually");
      }
    });
    pre.appendChild(button);
  });

  document.querySelectorAll(".tabs").forEach(function (tabs) {
    tabs.querySelectorAll('[role="tab"]').forEach(function (tab) {
      tab.addEventListener("click", function () {
        tabs.querySelectorAll('[role="tab"]').forEach(function (item) {
          item.setAttribute("aria-selected", String(item === tab));
        });
        tabs.querySelectorAll(".tab-panel").forEach(function (panel) {
          panel.hidden = panel.dataset.panel !== tab.dataset.tab;
        });
      });
    });
  });

  function filterItems() {
    const term = search.value.trim().toLowerCase();
    const items = Array.from(document.querySelectorAll(".searchable"));
    let visible = 0;
    items.forEach(function (item) {
      const searchableText = (item.textContent + " " + (item.dataset.search || "")).toLowerCase();
      const matches = !term || searchableText.includes(term);
      item.classList.toggle("search-hidden", !matches);
      if (matches) visible += 1;
    });
    const noun = document.querySelector(".project-flow") ? "steps" : "topics";
    searchStatus.textContent = visible === items.length
      ? visible + " " + noun
      : visible + " of " + items.length + " " + noun;
  }

  search.addEventListener("input", filterItems);
  filterItems();
  document.addEventListener("keydown", function (event) {
    if (event.key === "/" && document.activeElement !== search) {
      event.preventDefault();
      search.focus();
    }
    if (event.key === "Escape") {
      if (document.activeElement === search) {
        search.value = "";
        filterItems();
        search.blur();
      }
      if (sidebar.classList.contains("open")) closeMenu();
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
})();
