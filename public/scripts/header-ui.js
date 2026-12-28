const SAVED_EVENT = "us-address-tool:saved-change";
const THEME_STORAGE_KEY = "us-address-tool:theme";

function getSystemPrefersDark() {
  return Boolean(
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
  );
}

function getStoredTheme() {
  const storage = getBrowserStorage();
  if (!storage) return null;
  try {
    const val = storage.getItem(THEME_STORAGE_KEY);
    return val === "dark" || val === "light" ? val : null;
  } catch {
    return null;
  }
}

function applyTheme(theme) {
  const resolved = theme === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = resolved;
  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    if (btn instanceof HTMLButtonElement) {
      btn.setAttribute("aria-pressed", String(resolved === "dark"));
    }
  });
}

function bindThemeToggle() {
  const initial = getStoredTheme() ?? (getSystemPrefersDark() ? "dark" : "light");
  applyTheme(initial);

  if (window.__usAddressToolThemeBound) {
    return;
  }
  window.__usAddressToolThemeBound = true;

  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    if (!(btn instanceof HTMLButtonElement)) return;
    btn.addEventListener("click", () => {
      const current = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
      const next = current === "dark" ? "light" : "dark";
      const storage = getBrowserStorage();
      if (storage) {
        try {
          storage.setItem(THEME_STORAGE_KEY, next);
        } catch {}
      }
      applyTheme(next);
    });
  });

  if (window.matchMedia) {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystemChange = (event) => {
      if (!getStoredTheme()) {
        applyTheme(event.matches ? "dark" : "light");
      }
    };
    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", onSystemChange);
    }
  }
}

function getBrowserStorage() {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function getSavedCount() {
  const storage = getBrowserStorage();

  if (!storage) {
    return 0;
  }

  return Object.keys(storage)
    .filter((key) => key.startsWith("us-address-tool:"))
    .reduce((sum, key) => {
      try {
        const raw = storage.getItem(key);
        const parsed = raw ? JSON.parse(raw) : [];
        return sum + (Array.isArray(parsed) ? parsed.length : 0);
      } catch {
        return sum;
      }
    }, 0);
}

function updateSavedAddressLinks() {
  const total = getSavedCount();

  document.querySelectorAll("[data-saved-address-link]").forEach((node) => {
    if (!(node instanceof HTMLElement)) {
      return;
    }

    const label = node.dataset.label || "";
    node.textContent = `${label} (${total})`;
  });

  document.querySelectorAll("[data-saved-address-count]").forEach((node) => {
    if (!(node instanceof HTMLElement)) {
      return;
    }

    node.textContent = String(total);
  });
}

function syncHeaderMenuTop() {
  const header = document.querySelector(".site-header");
  const top =
    header instanceof HTMLElement ? Math.round(header.getBoundingClientRect().bottom + 6) : 64;

  document.documentElement.style.setProperty("--site-header-menu-top", `${top}px`);
}

function setMenuOpen(menu, open) {
  if (!(menu instanceof HTMLElement)) {
    return;
  }

  menu.dataset.open = open ? "true" : "false";
  const toggle = menu.querySelector("[data-header-toggle]");

  if (toggle instanceof HTMLElement) {
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  }
}

function bindHeaderUi() {
  const getDesktopDropdowns = () =>
    [...document.querySelectorAll("[data-nav-more]")].filter(
      (node) => node instanceof HTMLDetailsElement
    );

  const getMobileMenus = () =>
    [...document.querySelectorAll("[data-header-menu]")].filter(
      (node) => node instanceof HTMLElement
    );

  const closeAllMenus = (exceptNode = null) => {
    getDesktopDropdowns().forEach((dropdown) => {
      if (dropdown !== exceptNode && dropdown.open) {
        dropdown.open = false;
      }
    });

    getMobileMenus().forEach((menu) => {
      if (menu !== exceptNode && menu.dataset.open === "true") {
        setMenuOpen(menu, false);
      }
    });
  };

  if (!window.__usAddressToolSavedLinksBound) {
    window.__usAddressToolSavedLinksBound = true;
    window.addEventListener("storage", updateSavedAddressLinks);
    window.addEventListener(SAVED_EVENT, updateSavedAddressLinks);
  }

  if (!window.__usAddressToolHeaderNavBound) {
    window.__usAddressToolHeaderNavBound = true;

    const handleOutsideInteraction = (event) => {
      if (!(event.target instanceof Node)) {
        return;
      }

      const target = event.target;

      getDesktopDropdowns().forEach((dropdown) => {
        if (dropdown.open && !dropdown.contains(target)) {
          dropdown.open = false;
        }
      });

      getMobileMenus().forEach((menu) => {
        if (menu.dataset.open === "true" && !menu.contains(target)) {
          setMenuOpen(menu, false);
        }
      });
    };

    document.addEventListener("pointerdown", handleOutsideInteraction);
    document.addEventListener("click", handleOutsideInteraction);

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") {
        return;
      }

      const activeMenu = getMobileMenus().find((menu) => menu.dataset.open === "true");
      closeAllMenus();

      if (activeMenu) {
        const trigger = activeMenu.querySelector("[data-header-toggle]");
        if (trigger instanceof HTMLElement) {
          trigger.focus();
        }
      }
    });

    window.addEventListener("resize", () => {
      syncHeaderMenuTop();

      if (window.innerWidth > 960) {
        closeAllMenus();
      }
    });

    window.addEventListener("scroll", syncHeaderMenuTop, { passive: true });

    getDesktopDropdowns().forEach((dropdown) => {
      dropdown.addEventListener("toggle", () => {
        if (dropdown.open) {
          closeAllMenus(dropdown);
        }
        syncHeaderMenuTop();
      });

      dropdown.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          dropdown.open = false;
        });
      });
    });

    getMobileMenus().forEach((menu) => {
      const toggle = menu.querySelector("[data-header-toggle]");

      if (toggle instanceof HTMLElement) {
        toggle.addEventListener("click", (event) => {
          event.stopPropagation();
          const willOpen = menu.dataset.open !== "true";
          closeAllMenus(willOpen ? menu : null);
          syncHeaderMenuTop();
          setMenuOpen(menu, willOpen);
        });
      }

      menu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          setMenuOpen(menu, false);
        });
      });
    });
  }

  syncHeaderMenuTop();
  updateSavedAddressLinks();
  bindThemeToggle();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bindHeaderUi, { once: true });
} else {
  bindHeaderUi();
}
