(() => {
  const themeToggle = document.getElementById("themeToggle");
  const root = document.documentElement;
  const storageKey = "shikshabhavan-theme";

  // Update active theme and toggle icon state.
  const setTheme = (theme) => {
    root.setAttribute("data-theme", theme);

    const icon = themeToggle?.querySelector("i");
    if (!icon) return;

    icon.classList.remove("bi-sun-fill", "bi-moon-stars-fill");
    icon.classList.add(theme === "dark" ? "bi-sun-fill" : "bi-moon-stars-fill");
  };

  const savedTheme = localStorage.getItem(storageKey);
  const preferredTheme = savedTheme || "light";
  setTheme(preferredTheme);

  // Persist user theme preference for future visits.
  themeToggle?.addEventListener("click", () => {
    const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem(storageKey, nextTheme);
  });

  // Initialize scroll animations if AOS is available.
  if (window.AOS) {
    AOS.init({
      duration: 700,
      offset: 60,
      once: true,
      easing: "ease-out-cubic"
    });
  }
})();

(function () {
  try {
    const encoded = "Y29uc29sZS5sb2coCiAgJyVjRGVzaWduICYgRGV2ZWxvcGVkIGJ5IEhhcnNoIFBhbmRleScsCiAgJ2NvbG9yOiMwMGU2NzY7IGZvbnQtc2l6ZToxNHB4OyBmb250LXdlaWdodDo2MDA7JwopOwpjb25zb2xlLmxvZygKICAnJWNXZWIgRGV2ZWxvcGVyXG5Qb3J0Zm9saW86IGh0dHBzOi8vbHVjaWZlcjAxNDMwLmdpdGh1Yi5pby9Qb3J0Zm9saW8nLAogICdjb2xvcjojOWU5ZTllOyBmb250LXNpemU6MTJweDsnCik7Cg==";

    eval(atob(encoded));
  } catch (e) {}
})();