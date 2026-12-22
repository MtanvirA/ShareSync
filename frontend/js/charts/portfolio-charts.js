/* ShareSync Portfolio Charts — Prototype 1: Allocation Treemap + Sorted Horizontal Bar fallback */
(function (global) {
  "use strict";

  const root = (global.ShareSyncCharts = global.ShareSyncCharts || {});

  function renderEmptyState(containerEl, message) {
    root.lifecycle.disposeChart(containerEl);
    containerEl.innerHTML = `<div class="ss-chart-empty">${root.formatters.escapeHtml(
      message || "No sector allocation data available yet."
    )}</div>`;
  }

  function buildTreemapOption(t, items, reduceMotion) {
    const fmt = root.formatters;
    const data = items.map((item, idx) => ({
      name: item.name,
      value: item.marketValue > 0 ? item.marketValue : item.pct,
      allocationPct: item.pct,
      marketValue: item.marketValue,
      holdingsCount: item.holdingsCount,
      itemStyle: {
        color: t.allocationPalette[idx % t.allocationPalette.length],
        borderColor: t.surface,
        borderWidth: 2,
        gapWidth: 2
      }
    }));

    return {
      animation: !reduceMotion,
      animationDuration: reduceMotion ? 0 : 260,
      tooltip: root.theme.getBaseTooltip(t, {
        trigger: "item",
        formatter: params => {
          const d = params.data || {};
          const lines = [
            `<div style="font-weight:600;margin-bottom:4px;">${fmt.escapeHtml(d.name)}</div>`,
            `<div>Weight: <strong>${fmt.formatPercent(d.allocationPct, false)}</strong></div>`
          ];
          if (Number(d.marketValue) > 0) {
            lines.push(`<div>Market Value: <strong>${fmt.formatBDT(d.marketValue)}</strong></div>`);
          }
          if (Number(d.holdingsCount) > 0) {
            lines.push(
              `<div>Positions: <strong>${d.holdingsCount} ${d.holdingsCount === 1 ? "holding" : "holdings"}</strong></div>`
            );
          }
          return lines.join("");
        }
      }),
      series: [
        {
          name: "Sector Allocation",
          type: "treemap",
          roam: false,
          nodeClick: false,
          breadcrumb: { show: false },
          left: 0,
          right: 0,
          top: 0,
          bottom: 0,
          label: {
            show: true,
            position: "insideTopLeft",
            padding: [6, 8],
            color: "#FFFFFF",
            fontFamily: t.fontFamily,
            fontSize: 11.5,
            lineHeight: 15,
            formatter: params => {
              const d = params.data || {};
              const shortName =
                String(d.name || "").length > 14 ? `${String(d.name).slice(0, 12)}…` : d.name;
              return `${shortName}\n${fmt.formatPercent(d.allocationPct, false)}`;
            }
          },
          upperLabel: { show: false },
          emphasis: {
            itemStyle: {
              borderColor: t.ink,
              borderWidth: 2
            }
          },
          data
        }
      ]
    };
  }

  function buildHorizontalBarOption(t, items, reduceMotion) {
    const fmt = root.formatters;
    const sorted = items.slice().sort((a, b) => a.pct - b.pct);

    return {
      animation: !reduceMotion,
      animationDuration: reduceMotion ? 0 : 240,
      grid: {
        left: 6,
        right: 46,
        top: 6,
        bottom: 6,
        containLabel: true
      },
      tooltip: root.theme.getBaseTooltip(t, {
        trigger: "axis",
        axisPointer: { type: "none" },
        formatter: params => {
          const p = params && params[0];
          const item = p ? sorted[p.dataIndex] : null;
          if (!item) return "";
          const lines = [
            `<div style="font-weight:600;margin-bottom:4px;">${fmt.escapeHtml(item.name)}</div>`,
            `<div>Weight: <strong>${fmt.formatPercent(item.pct, false)}</strong></div>`
          ];
          if (item.marketValue > 0) {
            lines.push(`<div>Market Value: <strong>${fmt.formatBDT(item.marketValue)}</strong></div>`);
          }
          if (item.holdingsCount > 0) {
            lines.push(
              `<div>Positions: <strong>${item.holdingsCount} ${item.holdingsCount === 1 ? "holding" : "holdings"}</strong></div>`
            );
          }
          return lines.join("");
        }
      }),
      xAxis: {
        type: "value",
        show: false,
        max: Math.max(100, Math.ceil(Math.max(...sorted.map(i => i.pct)) / 10) * 10)
      },
      yAxis: {
        type: "category",
        data: sorted.map(i =>
          String(i.name || "").length > 18 ? `${String(i.name).slice(0, 16)}…` : i.name
        ),
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: {
          color: t.textSecondary,
          fontFamily: t.fontFamily,
          fontSize: 11.5
        }
      },
      series: [
        {
          name: "Weight",
          type: "bar",
          barMaxWidth: 18,
          data: sorted.map((item, idx) => ({
            value: item.pct,
            itemStyle: {
              color: t.allocationPalette[(sorted.length - 1 - idx) % t.allocationPalette.length],
              borderRadius: [0, 3, 3, 0]
            }
          })),
          label: {
            show: true,
            position: "right",
            color: t.ink,
            fontFamily: t.fontFamily,
            fontSize: 11,
            fontWeight: 600,
            formatter: p => fmt.formatPercent(p.value, false)
          }
        }
      ]
    };
  }

  function renderPortfolioAllocation(containerEl, sectors, options) {
    if (!containerEl) return { mode: "none" };
    if (!Array.isArray(sectors) || sectors.length === 0) {
      renderEmptyState(containerEl, "No sector allocations yet.");
      return { mode: "empty" };
    }

    const opts = options || {};
    const requestedMode = opts.mode || "auto";
    const items = sectors
      .map(s => ({
        name: s.sectorName || "Unassigned",
        pct: Number(s.allocationPercentage || 0),
        marketValue: Number(s.marketValue || s.currentMarketValue || 0),
        holdingsCount: Number(s.holdingsCount || 0)
      }))
      .filter(i => i.pct > 0 || i.marketValue > 0)
      .sort((a, b) => b.pct - a.pct);

    if (items.length === 0) {
      renderEmptyState(containerEl, "No active sector allocations yet.");
      return { mode: "empty" };
    }

    const width = containerEl.clientWidth || 360;
    const useBars =
      requestedMode === "bars" ||
      (requestedMode === "auto" && (items.length < 3 || width < 260));
    const effectiveMode = useBars ? "bars" : "treemap";
    const reduceMotion = root.theme.prefersReducedMotion();

    // Clear any empty-state placeholder before mounting
    if (containerEl.querySelector(".ss-chart-empty")) {
      containerEl.innerHTML = "";
    }

    root.lifecycle.mountChart(
      containerEl,
      t =>
        effectiveMode === "bars"
          ? buildHorizontalBarOption(t, items, reduceMotion)
          : buildTreemapOption(t, items, reduceMotion),
      { key: containerEl.id || containerEl, renderer: "svg" }
    );

    return { mode: effectiveMode, count: items.length };
  }

  root.portfolio = {
    renderPortfolioAllocation
  };
})(window);
