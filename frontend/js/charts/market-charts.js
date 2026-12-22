/* ShareSync Market Charts — Prototype 2: OHLC Candlestick + Volume (with close-price line fallback) */
(function (global) {
  "use strict";

  const root = (global.ShareSyncCharts = global.ShareSyncCharts || {});

  function hasValidOhlc(history) {
    if (!Array.isArray(history) || history.length === 0) return false;
    const validCount = history.filter(h => {
      const o = Number(h.openPrice);
      const hi = Number(h.highPrice);
      const lo = Number(h.lowPrice);
      const c = Number(h.price);
      return (
        Number.isFinite(o) &&
        Number.isFinite(hi) &&
        Number.isFinite(lo) &&
        Number.isFinite(c) &&
        o > 0 &&
        hi > 0 &&
        lo > 0 &&
        c > 0 &&
        hi >= lo
      );
    }).length;
    return validCount >= Math.max(1, Math.floor(history.length * 0.8));
  }

  function hasValidVolume(history) {
    if (!Array.isArray(history) || history.length === 0) return false;
    return history.some(h => h.volume != null && Number(h.volume) > 0);
  }

  function buildCandlestickOption(t, history, period, showVolume, reduceMotion) {
    const fmt = root.formatters;
    const dates = history.map(h => fmt.formatShortDate(h.recordedAt, period));
    const ohlc = history.map(h => {
      const c = Number(h.price);
      const o = h.openPrice != null && Number(h.openPrice) > 0 ? Number(h.openPrice) : c;
      const hi = h.highPrice != null && Number(h.highPrice) > 0 ? Number(h.highPrice) : Math.max(o, c);
      const lo = h.lowPrice != null && Number(h.lowPrice) > 0 ? Number(h.lowPrice) : Math.min(o, c);
      // ECharts candlestick order: [open, close, lowest, highest]
      return [o, c, lo, hi];
    });
    const volumes = history.map((h, i) => {
      const v = Number(h.volume || 0);
      const [o, c] = ohlc[i];
      return {
        value: Number.isFinite(v) && v > 0 ? v : 0,
        itemStyle: {
          color: c >= o ? t.profitSoft : t.lossSoft
        }
      };
    });

    const enableZoom = history.length > 50;
    const grids = showVolume
      ? [
          { left: 56, right: 16, top: 14, height: "62%" },
          { left: 56, right: 16, top: "74%", height: enableZoom ? "14%" : "18%" }
        ]
      : [{ left: 56, right: 16, top: 14, bottom: enableZoom ? 44 : 26 }];

    const xAxes = showVolume
      ? [
          {
            type: "category",
            gridIndex: 0,
            data: dates,
            boundaryGap: true,
            axisLine: { lineStyle: { color: t.axisLine } },
            axisTick: { show: false },
            axisLabel: { show: false },
            splitLine: { show: false }
          },
          {
            type: "category",
            gridIndex: 1,
            data: dates,
            boundaryGap: true,
            axisLine: { lineStyle: { color: t.axisLine } },
            axisTick: { show: false },
            axisLabel: {
              color: t.textMuted,
              fontFamily: t.fontFamily,
              fontSize: 11,
              hideOverlap: true
            },
            splitLine: { show: false }
          }
        ]
      : [
          {
            type: "category",
            data: dates,
            boundaryGap: true,
            axisLine: { lineStyle: { color: t.axisLine } },
            axisTick: { show: false },
            axisLabel: {
              color: t.textMuted,
              fontFamily: t.fontFamily,
              fontSize: 11,
              hideOverlap: true
            },
            splitLine: { show: false }
          }
        ];

    const yAxes = showVolume
      ? [
          {
            type: "value",
            gridIndex: 0,
            scale: true,
            axisLine: { show: false },
            axisTick: { show: false },
            splitLine: { lineStyle: { color: t.gridLine } },
            axisLabel: {
              color: t.textMuted,
              fontFamily: t.fontFamily,
              fontSize: 11,
              formatter: val => fmt.formatCompactBDT(val)
            }
          },
          {
            type: "value",
            gridIndex: 1,
            splitNumber: 2,
            axisLine: { show: false },
            axisTick: { show: false },
            splitLine: { show: false },
            axisLabel: {
              color: t.textMuted,
              fontFamily: t.fontFamily,
              fontSize: 10,
              formatter: val => (val > 0 ? fmt.formatVolume(val) : "")
            }
          }
        ]
      : [
          {
            type: "value",
            scale: true,
            axisLine: { show: false },
            axisTick: { show: false },
            splitLine: { lineStyle: { color: t.gridLine } },
            axisLabel: {
              color: t.textMuted,
              fontFamily: t.fontFamily,
              fontSize: 11,
              formatter: val => fmt.formatCompactBDT(val)
            }
          }
        ];

    const series = [
      {
        name: "OHLC",
        type: "candlestick",
        xAxisIndex: 0,
        yAxisIndex: 0,
        data: ohlc,
        barMaxWidth: 14,
        itemStyle: {
          color: t.profit,
          color0: t.loss,
          borderColor: t.profit,
          borderColor0: t.loss,
          borderWidth: 1
        }
      }
    ];

    if (showVolume) {
      series.push({
        name: "Volume",
        type: "bar",
        xAxisIndex: 1,
        yAxisIndex: 1,
        data: volumes,
        barMaxWidth: 10
      });
    }

    const dataZoom = enableZoom
      ? [
          {
            type: "inside",
            xAxisIndex: showVolume ? [0, 1] : [0],
            start: Math.max(0, 100 - Math.round((90 / history.length) * 100)),
            end: 100
          }
        ]
      : [];

    return {
      animation: !reduceMotion,
      animationDuration: reduceMotion ? 0 : 280,
      axisPointer: {
        link: showVolume ? [{ xAxisIndex: "all" }] : [],
        lineStyle: { color: t.steel, width: 1, type: "dashed" }
      },
      tooltip: root.theme.getBaseTooltip(t, {
        trigger: "axis",
        axisPointer: { type: "cross" },
        formatter: params => {
          const item = params && params.find(p => p.seriesName === "OHLC");
          const idx = item ? item.dataIndex : params && params[0] ? params[0].dataIndex : -1;
          const r = idx >= 0 ? history[idx] : null;
          if (!r) return "";
          const [o, c, lo, hi] = ohlc[idx];
          const chg = c - o;
          const chgPct = o > 0 ? (chg / o) * 100 : 0;
          const chgColor = chg >= 0 ? t.profit : t.loss;
          const lines = [
            `<div style="font-weight:600;margin-bottom:4px;">${fmt.escapeHtml(fmt.formatFullDate(r.recordedAt))}</div>`,
            `<div>Open: <strong>${fmt.formatBDT(o)}</strong></div>`,
            `<div>High: <strong>${fmt.formatBDT(hi)}</strong></div>`,
            `<div>Low: <strong>${fmt.formatBDT(lo)}</strong></div>`,
            `<div>Close: <strong>${fmt.formatBDT(c)}</strong> <span style="color:${chgColor};">(${chg >= 0 ? "+" : ""}${chgPct.toFixed(2)}%)</span></div>`
          ];
          if (showVolume && r.volume != null && Number(r.volume) > 0) {
            lines.push(`<div>Volume: <strong>${fmt.formatVolume(r.volume)}</strong></div>`);
          }
          if (r.source) {
            lines.push(`<div style="opacity:0.75;margin-top:3px;font-size:11px;">Source: ${fmt.escapeHtml(r.source)}</div>`);
          }
          return lines.join("");
        }
      }),
      grid: grids,
      xAxis: xAxes,
      yAxis: yAxes,
      dataZoom,
      series
    };
  }

  function buildCloseLineOption(t, history, period, reduceMotion) {
    const fmt = root.formatters;
    const dates = history.map(h => fmt.formatShortDate(h.recordedAt, period));
    const prices = history.map(h => Number(h.price));

    return {
      animation: !reduceMotion,
      animationDuration: reduceMotion ? 0 : 260,
      grid: { left: 56, right: 16, top: 18, bottom: 28 },
      tooltip: root.theme.getBaseTooltip(t, {
        trigger: "axis",
        axisPointer: { type: "line", lineStyle: { color: t.steel, type: "dashed" } },
        formatter: params => {
          const p = params && params[0];
          const r = p ? history[p.dataIndex] : null;
          if (!r) return "";
          return [
            `<div style="font-weight:600;margin-bottom:4px;">${fmt.escapeHtml(fmt.formatFullDate(r.recordedAt))}</div>`,
            `<div>Close: <strong>${fmt.formatBDT(r.price)}</strong></div>`
          ].join("");
        }
      }),
      xAxis: {
        type: "category",
        data: dates,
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
        axisLabel: {
          color: t.textMuted,
          fontFamily: t.fontFamily,
          fontSize: 11,
          formatter: val => fmt.formatCompactBDT(val)
        }
      },
      series: [
        {
          name: "Close Price",
          type: "line",
          data: prices,
          smooth: false,
          showSymbol: history.length <= 24,
          symbolSize: 5,
          lineStyle: { color: t.primary, width: 2 },
          itemStyle: { color: t.primary },
          areaStyle: { color: t.primaryFill }
        }
      ]
    };
  }

  function renderCompanyMarketChart(containerEl, history, period) {
    if (!containerEl || !Array.isArray(history) || history.length === 0) {
      if (containerEl) root.lifecycle.disposeChart(containerEl);
      return { mode: "empty", lastRecordedAt: null };
    }

    const useOhlc = hasValidOhlc(history);
    const showVolume = useOhlc && hasValidVolume(history);
    const mode = useOhlc ? (showVolume ? "candlestick-volume" : "candlestick") : "line";
    const reduceMotion = root.theme.prefersReducedMotion();
    const lastRecordedAt = history[history.length - 1].recordedAt || null;

    root.lifecycle.mountChart(
      containerEl,
      t =>
        useOhlc
          ? buildCandlestickOption(t, history, period, showVolume, reduceMotion)
          : buildCloseLineOption(t, history, period, reduceMotion),
      { key: containerEl.id || containerEl, renderer: "canvas" }
    );

    return { mode, lastRecordedAt, count: history.length };
  }

  root.market = {
    renderCompanyMarketChart,
    hasValidOhlc,
    hasValidVolume
  };
})(window);
