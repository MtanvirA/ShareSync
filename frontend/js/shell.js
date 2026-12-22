/* ShareSync SaaS Shell Interactions — Horizontal Navigation & Real Notifications API (Stage 1) */
(function () {
  "use strict";

  function escapeText(str) {
    const div = document.createElement("div");
    div.textContent = str == null ? "" : String(str);
    return div.innerHTML;
  }

  function formatRelativeTime(isoString) {
    if (!isoString) return "";
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) return "";
    const diffSec = Math.floor((Date.now() - date.getTime()) / 1000);
    if (diffSec < 60) return "Just now";
    const diffMin = Math.floor(diffSec / 60);
    if (diffMin < 60) return `${diffMin}m ago`;
    const diffHr = Math.floor(diffMin / 60);
    if (diffHr < 24) return `${diffHr}h ago`;
    const diffDay = Math.floor(diffHr / 24);
    if (diffDay < 7) return `${diffDay}d ago`;
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  }

  function getNotificationIconMeta(type) {
    const t = (type || "").toUpperCase();
    if (t.includes("DIVIDEND") || t.includes("PROFIT") || t.includes("TARGET")) {
      return { icon: "bi-cash-coin", cls: "is-profit" };
    }
    if (t.includes("ALERT") || t.includes("PRICE") || t.includes("WARN")) {
      return { icon: "bi-bell", cls: "is-alert" };
    }
    return { icon: "bi-info-circle", cls: "" };
  }

  async function initRealNotifications() {
    const listEl = document.getElementById("notificationList");
    const badgeEl = document.getElementById("notificationBadge");
    const countBadgeEl = document.getElementById("notificationCountBadge");
    const markAllBtn = document.getElementById("markAllNotificationsReadBtn");
    if (!listEl) return;

    const token = localStorage.getItem("sharesync_token");
    if (!token) return;

    const baseUrl = typeof API_BASE_URL === "string" ? API_BASE_URL : `${window.location.origin}/api`;
    const headers = {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json"
    };

    const setUnreadBadges = (count) => {
      const n = Math.max(0, Number(count) || 0);
      if (badgeEl) {
        badgeEl.classList.toggle("is-visible", n > 0);
        badgeEl.classList.toggle("d-none", n === 0);
      }
      if (countBadgeEl) {
        countBadgeEl.textContent = `${n} new`;
        countBadgeEl.className = n > 0 ? "ss-badge ss-badge-brand" : "ss-badge ss-badge-neutral";
      }
    };

    const renderEmpty = (text) => {
      listEl.innerHTML = `<div class="ss-empty-state py-4"><i class="bi bi-bell-slash" aria-hidden="true"></i>${escapeText(text)}</div>`;
    };

    try {
      const res = await fetch(`${baseUrl}/notifications/summary?limit=10`, { headers });
      if (!res.ok) {
        setUnreadBadges(0);
        renderEmpty("No notifications available.");
        return;
      }
      const payload = await res.json().catch(() => null);
      const summary = payload?.data || payload || {};
      const items = Array.isArray(summary.notifications) ? summary.notifications : [];
      const unreadCount = Number(summary.unreadCount) || 0;

      setUnreadBadges(unreadCount);

      if (items.length === 0) {
        renderEmpty("No notifications yet.");
        return;
      }

      listEl.innerHTML = items.map((n) => {
        const meta = getNotificationIconMeta(n.notificationType);
        const unreadClass = n.isRead ? "" : " unread";
        const dotHtml = n.isRead ? "" : '<span class="unread-dot" aria-label="Unread"></span>';
        return `
          <div class="notification-item${unreadClass} p-3 border-bottom d-flex gap-3 align-items-start" data-notif-id="${escapeText(n.notificationId)}">
            <div class="ss-notif-icon ${meta.cls}"><i class="bi ${meta.icon}" aria-hidden="true"></i></div>
            <div class="flex-grow-1" style="min-width: 0;">
              <div class="d-flex align-items-center justify-content-between gap-2 mb-1">
                <span class="fw-semibold text-truncate" style="font-size: 13px;">${escapeText(n.title || "Notification")}</span>
                <span class="text-muted flex-shrink-0" style="font-size: 11px;">${escapeText(formatRelativeTime(n.createdAt))}</span>
              </div>
              <p class="mb-0 text-muted" style="font-size: 12px; line-height: 1.4;">${escapeText(n.message || "")}</p>
            </div>
            ${dotHtml}
          </div>
        `;
      }).join("");

      listEl.querySelectorAll(".notification-item").forEach((itemEl) => {
        itemEl.addEventListener("click", async (e) => {
          e.stopPropagation();
          if (!itemEl.classList.contains("unread")) return;
          const id = itemEl.getAttribute("data-notif-id");
          itemEl.classList.remove("unread");
          const dot = itemEl.querySelector(".unread-dot");
          if (dot) dot.remove();
          const remaining = listEl.querySelectorAll(".notification-item.unread").length;
          setUnreadBadges(remaining);
          if (id) {
            try {
              await fetch(`${baseUrl}/notifications/${encodeURIComponent(id)}/read`, { method: "PATCH", headers });
            } catch (_) {}
          }
        });
      });

      if (markAllBtn) {
        markAllBtn.addEventListener("click", async (e) => {
          e.stopPropagation();
          try {
            await fetch(`${baseUrl}/notifications/read-all`, { method: "PATCH", headers });
          } catch (_) {}
          listEl.querySelectorAll(".notification-item.unread").forEach((el) => {
            el.classList.remove("unread");
            const dot = el.querySelector(".unread-dot");
            if (dot) dot.remove();
          });
          setUnreadBadges(0);
        });
      }
    } catch (_) {
      setUnreadBadges(0);
      renderEmpty("No notifications available.");
    }
  }

  function scrollActiveNavIntoView() {
    const active = document.querySelector(".ss-subnav-scroll .ss-nav-link.active");
    if (active && typeof active.scrollIntoView === "function") {
      try {
        active.scrollIntoView({ inline: "center", block: "nearest", behavior: "instant" });
      } catch (_) {}
    }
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

  function boot() {
    scrollActiveNavIntoView();
    initPasswordToggles();
    initCurrentDate();
    initEscapeCloseDropdowns();
    initRealNotifications();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
