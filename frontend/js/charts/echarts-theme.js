/* ShareSync ECharts Theme — Graphite & Atlantic */
(function (global) {
  "use strict";

  const root = (global.ShareSyncCharts = global.ShareSyncCharts || {});

  function isDarkTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark";
  }

  function prefersReducedMotion() {
    return Boolean(
      global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function getThemeTokens(forceDark) {
    const dark = typeof forceDark === "boolean" ? forceDark : isDarkTheme();

    if (dark) {
      return {
        isDark: true,
        fontFamily: 'Google Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        canvas: "#151C1F",
        surface: "#1D272B",
        surfaceMuted: "#263237",
        ink: "#E8EEF0",
        textSecondary: "#B7C4C9",
        textMuted: "#91A2A9",
        border: "#34464D",
        gridLine: "rgba(232, 238, 240, 0.08)",
        axisLine: "#34464D",
        primary: "#6FA5B7",
        primaryFill: "rgba(111, 165, 183, 0.14)",
        steel: "#7896A5",
        copper: "#D19A74",
        profit: "#54B99A",
        profitSoft: "rgba(84, 185, 154, 0.38)",
        loss: "#E17B80",
        lossSoft: "rgba(225, 123, 128, 0.38)",
        tooltipBg: "#1D272B",
        tooltipBorder: "#465D66",
        tooltipText: "#E8EEF0",
        /* Muted, non-rainbow categorical ladder anchored in Atlantic, Steel, Graphite & Copper */
        allocationPalette: [
          "#3B7D94",
          "#5C879A",
          "#2C5E70",
          "#B77A53",
          "#4E6E78",
          "#7FA3B3",
          "#8E6E58",
          "#3B5159",
          "#65828E"
        ],
        volumeNeutral: "#4D636D"
      };
    }

    return {
      isDark: false,
      fontFamily: 'Google Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      canvas: "#F4F5F3",
      surface: "#FFFFFF",
      surfaceMuted: "#ECEFED",
      ink: "#20292D",
      textSecondary: "#53636A",
      textMuted: "#5B6C73",
      border: "#DCE2E0",
      gridLine: "rgba(32, 41, 45, 0.08)",
      axisLine: "#CBD4D1",
      primary: "#285F73",
      primaryFill: "rgba(40, 95, 115, 0.10)",
      steel: "#7896A5",
      copper: "#B77A53",
      profit: "#147A63",
      profitSoft: "rgba(20, 122, 99, 0.34)",
      loss: "#B24B50",
      lossSoft: "rgba(178, 75, 80, 0.34)",
      tooltipBg: "#20292D",
      tooltipBorder: "#34464D",
      tooltipText: "#F4F5F3",
      /* Muted, non-rainbow categorical ladder anchored in Atlantic, Steel, Graphite & Copper */
      allocationPalette: [
        "#285F73",
        "#4B7C8F",
        "#20292D",
        "#7896A5",
        "#B77A53",
        "#3A6E82",
        "#61757D",
        "#8D6D58",
        "#527D8C"
      ],
      volumeNeutral: "#9AAFB8"
    };
  }

  function getBaseTooltip(t, extra) {
    return Object.assign(
      {
        confine: true,
        backgroundColor: t.tooltipBg,
        borderColor: t.tooltipBorder,
        borderWidth: 1,
        padding: [8, 12],
        textStyle: {
          color: t.tooltipText,
          fontFamily: t.fontFamily,
          fontSize: 12
        },
        extraCssText: "border-radius: 6px; box-shadow: 0 6px 20px rgba(0, 0, 0, 0.18);"
      },
      extra || {}
    );
  }

  root.theme = {
    isDarkTheme,
    prefersReducedMotion,
    getThemeTokens,
    getBaseTooltip
  };
})(window);
