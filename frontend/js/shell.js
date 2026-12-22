/* ShareSync SaaS Application Shell Interactions (Stage 1) */
(function () {
  "use strict";

  const SIDEBAR_STORAGE_KEY = "sharesync_sidebar_collapsed";

  function initDesktopSidebarCollapse() {
    const btn = document.getElementById("sidebarCollapseBtn");
    if (!btn) return;

    const syncLabel = () => {
      const collapsed = document.documentElement.classList.contains("ss-sidebar-collapsed");
      btn.setAttribute("aria-expanded", String(!collapsed));
      btn.setAttribute("title", collapsed ? "Expand sidebar" : "Collapse sidebar");
      const text = btn.querySelector(".ss-nav-text");
      if (text) text.textContent = collapsed ? "Expand" : "Collapse";
    };

    syncLabel();

    btn.addEventListener("click", () => {
      const isCollapsed = document.documentElement.classList.toggle("ss-sidebar-collapsed");
      try {
        localStorage.setItem(SIDEBAR_STORAGE_KEY, isCollapsed ? "1" : "0");
      } catch (_) {}
      syncLabel();
    });
  }

  function initMobileSidebar() {
    const openBtn = document.getElementById("mobileMenuBtn");
    const closeBtn = document.getElementById("sidebarCloseBtn");
    const backdrop = document.getElementById("sidebarBackdrop");
    const sidebar = document.getElementById("appSidebar");
    if (!openBtn || !sidebar) return;

    const setOpen = (open) => {
      document.documentElement.classList.toggle("ss-mobile-nav-open", open);
      openBtn.setAttribute("aria-expanded", String(open));
      if (open && closeBtn) {
        closeBtn.focus();
      } else if (!open && document.activeElement && sidebar.contains(document.activeElement)) {
        openBtn.focus();
      }
    };

    openBtn.addEventListener("click", () => setOpen(true));
    if (closeBtn) closeBtn.addEventListener("click", () => setOpen(false));
    if (backdrop) backdrop.addEventListener("click", () => setOpen(false));

    sidebar.querySelectorAll("a.ss-nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        if (window.innerWidth < 992) setOpen(false);
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && document.documentElement.classList.contains("ss-mobile-nav-open")) {
        setOpen(false);
      }
    });
  }

  function initPasswordToggles() {
    document.querySelectorAll("[data-password-toggle]").forEach((btn) => {
      const targetId = btn.getAttribute("data-password-toggle");
      const input = targetId ? document.getElementById(targetId) : null;
      if (!input) return;

      btn.addEventListener("click", () => {
        const isHidden = input.type === "password";
        input.type = isHidden ? "text" : "password";
        btn.setAttribute("aria-pressed", String(isHidden));
        btn.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
        const icon = btn.querySelector("i");
        if (icon) {
          icon.className = isHidden ? "bi bi-eye-slash" : "bi bi-eye";
        }
      });
    });
  }

  function initCurrentDate() {
    const dateEl = document.getElementById("dashboardCurrentDate");
    if (!dateEl) return;
    try {
      dateEl.textContent = new Intl.DateTimeFormat("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric"
      }).format(new Date());
    } catch (_) {
      dateEl.textContent = new Date().toDateString();
    }
  }

  function initEscapeCloseDropdowns() {
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      document.querySelectorAll(".header-dropdown.show").forEach((dd) => {
        dd.classList.remove("show");
      });
      const searchDropdown = document.getElementById("globalSearchDropdown");
      if (searchDropdown) searchDropdown.classList.add("d-none");
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      initDesktopSidebarCollapse();
      initMobileSidebar();
      initPasswordToggles();
      initCurrentDate();
      initEscapeCloseDropdowns();
    });
  } else {
    initDesktopSidebarCollapse();
    initMobileSidebar();
    initPasswordToggles();
    initCurrentDate();
    initEscapeCloseDropdowns();
  }
})();
