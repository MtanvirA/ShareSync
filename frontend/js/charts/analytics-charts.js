/* ShareSync Analytics & Investment Intelligence ECharts Module (Graphite & Atlantic) */
(function (global) {
  "use strict";

  const root = (global.ShareSyncCharts = global.ShareSyncCharts || {});

  function renderEmptyState(containerEl, message) {
    root.lifecycle.disposeChart(containerEl);
    containerEl.innerHTML = `<div class="ss-chart-empty">${root.formatters.escapeHtml(
      message || "No data available for this visualization."
    )}</div>`;
  }

  function clearEmptyState(containerEl) {
    if (containerEl.querySelector(".ss-chart-empty")) {
      containerEl.innerHTML = "";
    }
  }

  function getPriceFormatter(values) {
    if (root.market && typeof root.market.createPriceAxisFormatter === "function") {
      return root.market.createPriceAxisFormatter(values);
    }
    return val => root.formatters.formatCompactBDT(val);
  }

  /* 1. Company Asset Allocation — Sorted Horizontal Bars (SVG) */
  function renderCompanyAllocationBars(containerEl, companies) {
    if (!containerEl) return { mode: "none", count: 0 };
    if (!Array.isArray(companies) || companies.length === 0) {
      renderEmptyState(containerEl, "No active company allocations.");
      return { mode: "empty", count: 0 };
    }

    const items = companies
      .map(c => ({
        label: c.tickerSymbol || c.companyName || "Unknown",
        name: c.companyName || c.tickerSymbol || "Unknown",
        pct: Number(c.allocationPercentage || 0),
        marketValue: Number(c.currentMarketValue ?? c.marketValue ?? 0)
      }))
      .filter(i => i.pct > 0 || i.marketValue > 0)
      .sort((a, b) => b.pct - a.pct);

    if (items.length === 0) {
      renderEmptyState(containerEl, "No active company allocations.");
      return { mode: "empty", count: 0 };
    }

    const display = items.slice(0, 12).reverse();
    const reduceMotion = root.theme.prefersReducedMotion();
    clearEmptyState(containerEl);

    root.lifecycle.mountChart(
      containerEl,
      t => {
        const fmt = root.formatters;
        return {
          animation: !reduceMotion,
          animationDuration: reduceMotion ? 0 : 240,
          grid: { left: 8, right: 48, top: 6, bottom: 6, containLabel: true },
          tooltip: root.theme.getBaseTooltip(t, {
            trigger: "axis",
            axisPointer: { type: "none" },
            formatter: params => {
              const p = params && params[0];
              const item = p ? display[p.dataIndex] : null;
              if (!item) return "";
              const lines = [
                `<div style="font-weight:600;margin-bottom:4px;">${fmt.escapeHtml(item.label)} · ${fmt.escapeHtml(item.name)}</div>`,
                `<div>Weight: <strong>${fmt.formatPercent(item.pct, false)}</strong></div>`
              ];
              if (item.marketValue > 0) {
                lines.push(`<div>Market Value: <strong>${fmt.formatBDT(item.marketValue)}</strong></div>`);
              }
              return lines.join("");
            }
          }),
          xAxis: {
            type: "value",
            show: false,
            max: Math.max(10, Math.ceil(Math.max(...display.map(i => i.pct)) / 10) * 10)
          },
          yAxis: {
            type: "category",
            data: display.map(i => i.label),
            axisLine: { show: false },
            axisTick: { show: false },
            axisLabel: {
              color: t.textSecondary,
              fontFamily: t.fontFamily,
              fontSize: 11.5,
              fontWeight: 500
            }
          },
          series: [
            {
              name: "Weight",
              type: "bar",
              barMaxWidth: 16,
              data: display.map((item, idx) => ({
                value: item.pct,
                itemStyle: {
                  color: t.allocationPalette[(display.length - 1 - idx) % t.allocationPalette.length],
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
      },
      { key: containerEl.id || containerEl, renderer: "svg" }
    );

    return { mode: "bars", count: items.length };
  }

  /* 2. Per-Holding Unrealized P/L Contribution — Diverging Horizontal Bars (SVG) */
  function renderHoldingContributionChart(containerEl, holdings) {
    if (!containerEl) return { mode: "none", count: 0 };
    const items = (Array.isArray(holdings) ? holdings : [])
      .map(h => {
        const pl = Number(h.unrealizedProfitLoss);
        return {
          ticker: h.tickerSymbol || h.companyName || "Unknown",
          name: h.companyName || h.tickerSymbol || "Unknown",
          pl: Number.isFinite(pl) ? pl : null,
          returnPct: Number.isFinite(Number(h.profitLossPercentage ?? h.returnPercentage))
            ? Number(h.profitLossPercentage ?? h.returnPercentage)
            : null
        };
      })
      .filter(i => i.pl !== null && i.pl !== 0);

    if (items.length === 0) {
      renderEmptyState(containerEl, "No unrealized gain/loss contribution data available yet.");
      return { mode: "empty", count: 0 };
    }

    const sorted = items.sort((a, b) => a.pl - b.pl).slice(-12);
    const maxAbs = Math.max(...sorted.map(i => Math.abs(i.pl)), 1);
    const bound = maxAbs * 1.28;
    const reduceMotion = root.theme.prefersReducedMotion();
    clearEmptyState(containerEl);

    root.lifecycle.mountChart(
      containerEl,
      t => {
        const fmt = root.formatters;
        return {
          animation: !reduceMotion,
          animationDuration: reduceMotion ? 0 : 240,
          grid: { left: 10, right: 16, top: 8, bottom: 24, containLabel: true },
          tooltip: root.theme.getBaseTooltip(t, {
            trigger: "axis",
            axisPointer: { type: "shadow" },
            formatter: params => {
              const p = params && params[0];
              const item = p ? sorted[p.dataIndex] : null;
              if (!item) return "";
              const sign = item.pl >= 0 ? "+" : "";
              const color = item.pl >= 0 ? t.profit : t.loss;
              const lines = [
                `<div style="font-weight:600;margin-bottom:4px;">${fmt.escapeHtml(item.ticker)} · ${fmt.escapeHtml(item.name)}</div>`,
                `<div>Unrealized P/L: <strong style="color:${color};">${sign}${fmt.formatBDT(item.pl)}</strong></div>`
              ];
              if (item.returnPct !== null) {
                lines.push(`<div>Return: <strong>${fmt.formatPercent(item.returnPct, true)}</strong></div>`);
              }
              return lines.join("");
            }
          }),
          xAxis: {
            type: "value",
            min: -bound,
            max: bound,
            axisLine: { show: false },
            axisTick: { show: false },
            splitLine: { lineStyle: { color: t.gridLine } },
            axisLabel: {
              color: t.textMuted,
              fontFamily: t.fontFamily,
              fontSize: 10.5,
              formatter: val => (val === 0 ? "৳0" : fmt.formatCompactBDT(val))
            }
          },
          yAxis: {
            type: "category",
            data: sorted.map(i => i.ticker),
            axisLine: { lineStyle: { color: t.axisLine } },
            axisTick: { show: false },
            axisLabel: {
              color: t.textSecondary,
              fontFamily: t.fontFamily,
              fontSize: 11.5,
              fontWeight: 500
            }
          },
          series: [
            {
              name: "Unrealized P/L",
              type: "bar",
              barMaxWidth: 18,
              data: sorted.map(item => ({
                value: item.pl,
                itemStyle: {
                  color: item.pl >= 0 ? t.profit : t.loss,
                  borderRadius: item.pl >= 0 ? [0, 3, 3, 0] : [3, 0, 0, 3]
                },
                label: {
                  position: item.pl >= 0 ? "right" : "left",
                  color: item.pl >= 0 ? t.profit : t.loss
                }
              })),
              label: {
                show: true,
                fontFamily: t.fontFamily,
                fontSize: 10.5,
                fontWeight: 600,
                formatter: p => {
                  const v = Number(p.value || 0);
                  return `${v >= 0 ? "+" : ""}${fmt.formatCompactBDT(v)}`;
                }
              }
            }
          ]
        };
      },
      { key: containerEl.id || containerEl, renderer: "svg" }
    );

    return { mode: "diverging-bars", count: sorted.length };
  }

  /* 3. Investment Intelligence — Close Price History Line (Canvas) */
  function renderIntelPriceChart(containerEl, chartData) {
    if (!containerEl) return { mode: "none", count: 0 };
    if (!Array.isArray(chartData) || chartData.length === 0) {
      renderEmptyState(containerEl, "No price history observations available for this timeframe.");
      return { mode: "empty", count: 0 };
    }

    const labels = chartData.map(x => x.date);
    const close = chartData.map(x => (x.close != null && Number.isFinite(Number(x.close)) ? Number(x.close) : null));
    const validPrices = close.filter(v => v !== null && v > 0);
    if (validPrices.length === 0) {
      renderEmptyState(containerEl, "No valid close-price observations available.");
      return { mode: "empty", count: 0 };
    }

    const first = validPrices[0];
    const last = validPrices[validPrices.length - 1];
    const isUp = last >= first;
    const priceAxisFormatter = getPriceFormatter(validPrices);
    const reduceMotion = root.theme.prefersReducedMotion();
    clearEmptyState(containerEl);

    root.lifecycle.mountChart(
      containerEl,
      t => {
        const fmt = root.formatters;
        const stroke = isUp ? t.profit : t.loss;
        const fill = isUp ? t.profitSoft.replace("0.34", "0.08").replace("0.38", "0.10") : t.lossSoft.replace("0.34", "0.08").replace("0.38", "0.10");
        return {
          animation: !reduceMotion,
          animationDuration: reduceMotion ? 0 : 240,
          grid: { left: 64, right: 16, top: 18, bottom: 28 },
          tooltip: root.theme.getBaseTooltip(t, {
            trigger: "axis",
            axisPointer: { type: "line", lineStyle: { color: t.steel, type: "dashed" } },
            formatter: params => {
              const p = params && params[0];
              if (!p) return "";
              const val = p.value;
              return [
                `<div style="font-weight:600;margin-bottom:4px;">${fmt.escapeHtml(p.axisValue)}</div>`,
                `<div>Close: <strong>${val != null ? fmt.formatBDT(val) : "Not recorded"}</strong></div>`
              ].join("");
            }
          }),
          xAxis: {
            type: "category",
            data: labels,
            boundaryGap: false,
            axisLine: { lineStyle: { color: t.axisLine } },
            axisTick: { show: false },
            axisLabel: { color: t.textMuted, fontFamily: t.fontFamily, fontSize: 11, hideOverlap: true }
          },
          yAxis: {
            type: "value",
            scale: true,
            axisLine: { show: false },
            axisTick: { show: false },
            splitLine: { lineStyle: { color: t.gridLine } },
            axisLabel: { color: t.textMuted, fontFamily: t.fontFamily, fontSize: 11, formatter: priceAxisFormatter }
          },
          series: [
            {
              name: "Close Price",
              type: "line",
              data: close,
              connectNulls: false,
              smooth: false,
              showSymbol: chartData.length <= 28,
              symbolSize: 5,
              lineStyle: { color: stroke, width: 2 },
              itemStyle: { color: stroke },
              areaStyle: { color: fill }
            }
          ]
        };
      },
      { key: containerEl.id || containerEl, renderer: "canvas" }
    );

    return { mode: "line", count: validPrices.length };
  }

  /* 4. Investment Intelligence — Moving Averages SMA 50 / SMA 200 (Canvas) */
  function renderIntelMovingAverageChart(containerEl, chartData) {
    if (!containerEl) return { mode: "none", hasMa: false };
    if (!Array.isArray(chartData) || chartData.length === 0) {
      renderEmptyState(containerEl, "No historical observations available.");
      return { mode: "empty", hasMa: false };
    }

    const ma50 = chartData.map(x => (x.ma50 != null && Number.isFinite(Number(x.ma50)) ? Number(x.ma50) : null));
    const ma200 = chartData.map(x => (x.ma200 != null && Number.isFinite(Number(x.ma200)) ? Number(x.ma200) : null));
    const hasMa = ma50.some(v => v !== null) || ma200.some(v => v !== null);

    if (!hasMa) {
      root.lifecycle.disposeChart(containerEl);
      return { mode: "insufficient", hasMa: false };
    }

    const labels = chartData.map(x => x.date);
    const close = chartData.map(x => (x.close != null && Number.isFinite(Number(x.close)) ? Number(x.close) : null));
    const allVals = close.concat(ma50, ma200).filter(v => v !== null && v > 0);
    const priceAxisFormatter = getPriceFormatter(allVals);
    const reduceMotion = root.theme.prefersReducedMotion();
    clearEmptyState(containerEl);

    root.lifecycle.mountChart(
      containerEl,
      t => {
        const fmt = root.formatters;
        return {
          animation: !reduceMotion,
          animationDuration: reduceMotion ? 0 : 240,
          legend: {
            top: 0,
            right: 8,
            itemWidth: 14,
            itemHeight: 2,
            icon: "rect",
            textStyle: { color: t.textSecondary, fontFamily: t.fontFamily, fontSize: 11.5 }
          },
          grid: { left: 64, right: 16, top: 30, bottom: 28 },
          tooltip: root.theme.getBaseTooltip(t, {
            trigger: "axis",
            axisPointer: { type: "line", lineStyle: { color: t.steel, type: "dashed" } },
            formatter: params => {
              if (!params || params.length === 0) return "";
              const lines = [`<div style="font-weight:600;margin-bottom:4px;">${fmt.escapeHtml(params[0].axisValue)}</div>`];
              params.forEach(p => {
                if (p.value !== null && p.value !== undefined) {
                  lines.push(`<div>${p.marker}${fmt.escapeHtml(p.seriesName)}: <strong>${fmt.formatBDT(p.value)}</strong></div>`);
                }
              });
              return lines.join("");
            }
          }),
          xAxis: {
            type: "category",
            data: labels,
            boundaryGap: false,
            axisLine: { lineStyle: { color: t.axisLine } },
            axisTick: { show: false },
            axisLabel: { color: t.textMuted, fontFamily: t.fontFamily, fontSize: 11, hideOverlap: true }
          },
          yAxis: {
            type: "value",
            scale: true,
            axisLine: { show: false },
            axisTick: { show: false },
            splitLine: { lineStyle: { color: t.gridLine } },
            axisLabel: { color: t.textMuted, fontFamily: t.fontFamily, fontSize: 11, formatter: priceAxisFormatter }
          },
          series: [
            {
              name: "Close",
              type: "line",
              data: close,
              connectNulls: false,
              showSymbol: false,
              lineStyle: { color: t.steel, width: 1.5 }
            },
            {
              name: "SMA 50",
              type: "line",
              data: ma50,
              connectNulls: false,
              showSymbol: false,
              lineStyle: { color: t.primary, width: 2 }
            },
            {
              name: "SMA 200",
              type: "line",
              data: ma200,
              connectNulls: false,
              showSymbol: false,
              lineStyle: { color: t.copper, width: 2 }
            }
          ]
        };
      },
      { key: containerEl.id || containerEl, renderer: "canvas" }
    );

    return { mode: "ma", hasMa: true };
  }

  /* 5. Investment Intelligence — Underwater Drawdown Chart (Canvas) */
  function renderIntelDrawdownChart(containerEl, chartData) {
    if (!containerEl) return { mode: "none", count: 0 };
    if (!Array.isArray(chartData) || chartData.length === 0) {
      renderEmptyState(containerEl, "No drawdown observations available.");
      return { mode: "empty", count: 0 };
    }

    const labels = chartData.map(x => x.date);
    const draw = chartData.map(x => (x.drawdown != null && Number.isFinite(Number(x.drawdown)) ? Number(x.drawdown) : null));
    const valid = draw.filter(v => v !== null);
    if (valid.length === 0) {
      renderEmptyState(containerEl, "No valid drawdown series available.");
      return { mode: "empty", count: 0 };
    }

    const reduceMotion = root.theme.prefersReducedMotion();
    clearEmptyState(containerEl);

    root.lifecycle.mountChart(
      containerEl,
      t => {
        const fmt = root.formatters;
        const fill = t.isDark ? "rgba(225, 123, 128, 0.14)" : "rgba(178, 75, 80, 0.12)";
        return {
          animation: !reduceMotion,
          animationDuration: reduceMotion ? 0 : 240,
          grid: { left: 54, right: 16, top: 18, bottom: 28 },
          tooltip: root.theme.getBaseTooltip(t, {
            trigger: "axis",
            axisPointer: { type: "line", lineStyle: { color: t.steel, type: "dashed" } },
            formatter: params => {
              const p = params && params[0];
              if (!p) return "";
              return [
                `<div style="font-weight:600;margin-bottom:4px;">${fmt.escapeHtml(p.axisValue)}</div>`,
                `<div>Drawdown: <strong style="color:${t.loss};">${p.value != null ? fmt.formatPercent(p.value, false) : "Not recorded"}</strong></div>`
              ].join("");
            }
          }),
          xAxis: {
            type: "category",
            data: labels,
            boundaryGap: false,
            axisLine: { lineStyle: { color: t.axisLine } },
            axisTick: { show: false },
            axisLabel: { color: t.textMuted, fontFamily: t.fontFamily, fontSize: 11, hideOverlap: true }
          },
          yAxis: {
            type: "value",
            max: 0,
            axisLine: { show: false },
            axisTick: { show: false },
            splitLine: { lineStyle: { color: t.gridLine } },
            axisLabel: {
              color: t.textMuted,
              fontFamily: t.fontFamily,
              fontSize: 11,
              formatter: val => `${Number(val).toFixed(0)}%`
            }
          },
          series: [
            {
              name: "Drawdown",
              type: "line",
              data: draw,
              connectNulls: false,
              showSymbol: false,
              lineStyle: { color: t.loss, width: 1.75 },
              itemStyle: { color: t.loss },
              areaStyle: { color: fill }
            }
          ]
        };
      },
      { key: containerEl.id || containerEl, renderer: "canvas" }
    );

    return { mode: "drawdown", count: valid.length };
  }

  root.analytics = {
    renderCompanyAllocationBars,
    renderHoldingContributionChart,
    renderIntelPriceChart,
    renderIntelMovingAverageChart,
    renderIntelDrawdownChart
  };
})(window);
