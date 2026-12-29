// Colour scheme: "system" stores nothing, "light" and "dark" are remembered.
(() => {
  const root = document.documentElement;
  const metas = [...document.querySelectorAll('meta[name="theme-color"]')];
  const originals = metas.map((meta) => meta.content);

  const read = () => {
    try {
      const saved = localStorage.getItem("theme");
      return saved === "light" || saved === "dark" ? saved : "system";
    } catch {
      return "system";
    }
  };

  const save = (theme) => {
    try {
      if (theme === "system") localStorage.removeItem("theme");
      else localStorage.setItem("theme", theme);
    } catch {
      // Storage is blocked: the choice lasts until the next page.
    }
  };

  const apply = (theme) => {
    if (theme === "system") delete root.dataset.theme;
    else root.dataset.theme = theme;
    metas.forEach((meta, i) => {
      meta.content = theme === "system" ? originals[i] : originals[theme === "light" ? 0 : 1];
    });
    document.querySelectorAll("[data-set-theme]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.setTheme === theme));
    });
  };

  apply(read());

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-set-theme]").forEach((button) => {
      button.addEventListener("click", () => {
        save(button.dataset.setTheme);
        apply(button.dataset.setTheme);
      });
    });
    document.querySelector(".themes").hidden = false;
    apply(read());
  });
})();
