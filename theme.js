(function () {
  "use strict";

  const savedTheme = localStorage.getItem("claude-ops-theme");
  const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const theme = savedTheme === "light" || savedTheme === "dark"
    ? savedTheme
    : systemPrefersDark ? "dark" : "light";

  document.documentElement.dataset.theme = theme;
})();
