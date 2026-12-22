/* ShareSync ECharts Formatters — Currency (BDT), Percentages, Volumes, Dates */
(function (global) {
  "use strict";

  const root = (global.ShareSyncCharts = global.ShareSyncCharts || {});

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatBDT(value, decimals) {
    const num = Number(value);
    if (!Number.isFinite(num)) return "৳0.00";
    const digits = typeof decimals === "number" ? decimals : 2;
    const sign = num < 0 ? "-" : "";
    const abs = Math.abs(num);
    return (
      sign +
      "৳" +
      abs.toLocaleString("en-US", {
        minimumFractionDigits: digits,
        maximumFractionDigits: digits
      })
    );
  }

  function formatCompactBDT(value) {
    const num = Number(value);
    if (!Number.isFinite(num)) return "৳0";
    const sign = num < 0 ? "-" : "";
    const abs = Math.abs(num);
    if (abs >= 1e7) return `${sign}৳${(abs / 1e7).toFixed(2)}Cr`;
    if (abs >= 1e5) return `${sign}৳${(abs / 1e5).toFixed(2)}L`;
    if (abs >= 1e3) return `${sign}৳${(abs / 1e3).toFixed(1)}k`;
    return `${sign}৳${abs.toFixed(abs >= 100 ? 0 : 2)}`;
  }

  function formatPercent(value, signed) {
    const num = Number(value);
    if (!Number.isFinite(num)) return "0.0%";
    const prefix = signed && num > 0 ? "+" : "";
    return `${prefix}${num.toFixed(1)}%`;
  }

  function formatVolume(value) {
    if (value === null || value === undefined || value === "") return "Not recorded";
    const num = Number(value);
    if (!Number.isFinite(num) || num < 0) return "Not recorded";
    if (num === 0) return "0";
    if (num >= 1e6) return `${(num / 1e6).toFixed(2)}M`;
    if (num >= 1e3) return `${(num / 1e3).toFixed(1)}k`;
    return num.toLocaleString("en-US", { maximumFractionDigits: 0 });
  }

  function formatShortDate(dateValue, period) {
    const d = dateValue instanceof Date ? dateValue : new Date(dateValue);
    if (Number.isNaN(d.getTime())) return String(dateValue || "");
    if (period === "1D") {
      return d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
    }
    if (period === "1W" || period === "1M" || period === "3M") {
      return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    }
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "2-digit" });
  }

  function formatFullDate(dateValue) {
    const d = dateValue instanceof Date ? dateValue : new Date(dateValue);
    if (Number.isNaN(d.getTime())) return String(dateValue || "");
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  }

  root.formatters = {
    escapeHtml,
    formatBDT,
    formatCompactBDT,
    formatPercent,
    formatVolume,
    formatShortDate,
    formatFullDate
  };
})(window);
