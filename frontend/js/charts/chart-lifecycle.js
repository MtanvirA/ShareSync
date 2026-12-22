/* ShareSync ECharts Lifecycle Manager — safe init, ResizeObserver, theme sync & disposal */
(function (global) {
  "use strict";

  const root = (global.ShareSyncCharts = global.ShareSyncCharts || {});
  const registry = new Map();
  let themeObserver = null;
  let themeListenerAttached = false;

  function ensureThemeSync() {
    if (!themeListenerAttached) {
      themeListenerAttached = true;
      global.addEventListener("sharesync:themechange", () => {
        refreshAllThemes();
      });
    }

    if (!themeObserver && typeof MutationObserver !== "undefined" && document.documentElement) {
      themeObserver = new MutationObserver(mutations => {
        for (const m of mutations) {
          if (m.attributeName === "data-theme") {
            refreshAllThemes();
            break;
          }
        }
      });
      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-theme"]
      });
    }
  }

  function refreshAllThemes() {
    Array.from(registry.entries()).forEach(([key, entry]) => {
      if (!entry || !entry.container || entry.container.isConnected === false) {
        disposeChart(key);
        return;
      }
      if (entry.instance && !entry.instance.isDisposed()) {
        try {
          const tokens = root.theme.getThemeTokens();
          const option = entry.buildOption(tokens, entry.container);
          entry.instance.setOption(option, { notMerge: true });
        } catch (err) {
          console.error("Failed to refresh ECharts theme:", err);
        }
      }
    });
  }

  function disposeChart(keyOrEl) {
    const key = typeof keyOrEl === "string" ? keyOrEl : keyOrEl && (keyOrEl.id || keyOrEl);
    const entry = registry.get(key);
    if (!entry) return;

    if (entry.rafId) {
      cancelAnimationFrame(entry.rafId);
      entry.rafId = 0;
    }
    if (entry.resizeObserver) {
      entry.resizeObserver.disconnect();
      entry.resizeObserver = null;
    }
    if (entry.instance && !entry.instance.isDisposed()) {
      entry.instance.dispose();
    }
    registry.delete(key);
  }

  function disposeAll() {
    Array.from(registry.keys()).forEach(disposeChart);
  }

  function mountChart(containerEl, buildOption, options) {
    if (!containerEl || typeof global.echarts === "undefined") {
      return null;
    }

    ensureThemeSync();

    const opts = options || {};
    const key = opts.key || containerEl.id || containerEl;
    const renderer = opts.renderer || "svg";

    disposeChart(key);

    const entry = {
      key,
      container: containerEl,
      buildOption,
      renderer,
      instance: null,
      resizeObserver: null,
      rafId: 0,
      lastWidth: 0,
      lastHeight: 0
    };

    function initializeOrResize() {
      const w = Math.floor(containerEl.clientWidth);
      const h = Math.floor(containerEl.clientHeight);
      if (w <= 0 || h <= 0) return;

      if (!entry.instance) {
        const existing = global.echarts.getInstanceByDom(containerEl);
        if (existing) existing.dispose();

        entry.instance = global.echarts.init(containerEl, null, { renderer });
        entry.lastWidth = w;
        entry.lastHeight = h;

        const tokens = root.theme.getThemeTokens();
        const option = entry.buildOption(tokens, containerEl);
        entry.instance.setOption(option, { notMerge: true });
        return;
      }

      if (w !== entry.lastWidth || h !== entry.lastHeight) {
        entry.lastWidth = w;
        entry.lastHeight = h;
        entry.instance.resize();
      }
    }

    registry.set(key, entry);
    initializeOrResize();

    if (typeof ResizeObserver !== "undefined") {
      entry.resizeObserver = new ResizeObserver(() => {
        if (entry.rafId) return;
        entry.rafId = requestAnimationFrame(() => {
          entry.rafId = 0;
          if (registry.get(key) === entry) {
            initializeOrResize();
          }
        });
      });
      entry.resizeObserver.observe(containerEl);
    }

    return entry.instance;
  }

  global.addEventListener("beforeunload", disposeAll);

  root.lifecycle = {
    mountChart,
    disposeChart,
    disposeAll,
    refreshAllThemes
  };
})(window);
