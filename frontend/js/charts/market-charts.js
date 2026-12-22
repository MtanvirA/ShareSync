/* ShareSync Market Charts — Strict OHLC Candlestick + Volume (honest close-price fallback) */
(function (global) {
  "use strict";

  const root = (global.ShareSyncCharts = global.ShareSyncCharts || {});

  function parsePositiveFinite(value) {
    if (value === null || value === undefined || value === "") return null;
    const num = Number(value);
    return Number.isFinite(num) && num > 0 ? num : null;
  }

  function parseVolume(row) {
    if (!row || row.volume === null || row.volume === undefined || row.volume === "") {
      return null;
    }
    const num = Number(row.volume);
    return Number.isFinite(num) && num >= 0 ? num : null;
  }

  function isValidOhlcRow(row) {
    if (!row) return false;
    const o = parsePositiveFinite(row.openPrice);
    const hi = parsePositiveFinite(row.highPrice);
    const lo = parsePositiveFinite(row.lowPrice);
    const c = parsePositiveFinite(row.price);
    if (o === null || hi === null || lo === null || c === null) return false;
    if (hi < lo) return false;
    if (hi < Math.max(o, c)) return false;
    if (lo > Math.min(o, c)) return false;
    return true;
  }

  function analyzeOhlc(history) {
    if (!Array.isArray(history) || history.length === 0) {
      return { validCount: 0, totalCount: 0, allValid: false, anyPresent: false };
    }
    let validCount = 0;
    let anyPresent = false;
    for (let i = 0; i < history.length; i++) {
      const r = history[i];
      if (
        r &&
        (r.openPrice !== null && r.openPrice !== undefined ||
          r.highPrice !== null && r.highPrice !== undefined ||
          r.lowPrice !== null && r.lowPrice !== undefined)
      ) {
        anyPresent = true;
      }
      if (isValidOhlcRow(r)) validCount++;
    }
    return {
      validCount,
      totalCount: history.length,
      allValid: validCount === history.length,
      anyPresent
    };
  }

  function analyzeVolume(history) {
    if (!Array.isArray(history) || history.length === 0) {
      return { presentCount: 0, nonZeroCount: 0, totalCount: 0, coverageRatio: 0, enabled: false };
    }
    let presentCount = 0;
    let nonZeroCount = 0;
    for (let i = 0; i < history.length; i++) {
      const v = parseVolume(history[i]);
      if (v !== null) {
        presentCount++;
        if (v > 0) nonZeroCount++;
      }
    }
    const coverageRatio = presentCount / history.length;
    return {
      presentCount,
      nonZeroCount,
      totalCount: history.length,
      coverageRatio,
      enabled: nonZeroCount > 0 && coverageRatio >= 0.5
    };
  }

  function createPriceAxisFormatter(values) {
    const fmt = root.formatters;
    const nums = (values || []).map(Number).filter(v => Number.isFinite(v) && v > 0);
    if (nums.length === 0) {
      return val => fmt.formatCompactBDT(val);
    }
    const min = Math.min.apply(null, nums);
    const max = Math.max.apply(null, nums);
    const span = max - min;

    if (max >= 100000) {
      return val => fmt.formatCompactBDT(val);
    }
    if (max >= 10000 && span >= 500) {
      const kDecimals = span < 2000 ? 2 : 1;
      return val => {
        const n = Number(val);
        if (!Number.isFinite(n)) return "";
        return `৳${(n / 1000).toFixed(kDecimals)}k`;
      };
    }

    const decimals = span < 10 ? 2 : span < 50 ? 1 : 0;
    return val => {
      const n = Number(val);
      if (!Number.isFinite(n)) return "";
      const sign = n < 0 ? "-" : "";
      return (
        sign +
        "৳" +
        Math.abs(n).toLocaleString("en-US", {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals
        })
      );
    };
  }

  function buildCandlestickOption(t, history, period, showVolume, reduceMotion) {
    const fmt = root.formatters;
    const dates = history.map(h => fmt.formatShortDate(h.recordedAt, period));
    // All rows are guaranteed valid by analyzeOhlc().allValid; no synthetic fallbacks.
    const ohlc = history.map(h => [
      Number(h.openPrice),
      Number(h.price),
      Number(h.lowPrice),
      Number(h.highPrice)
    ]);
    const priceBounds = [];
    for (let i = 0; i < ohlc.length; i++) {
      priceBounds.push(ohlc[i][2], ohlc[i][3]);
    }
    const priceAxisFormatter = createPriceAxisFormatter(priceBounds);
    // Keep missing volume as null (gap) and distinguish genuine 0 volume.
    const volumes = history.map((h, i) => {
      const v = parseVolume(h);
      if (v === null) {
        return { value: null };
      }
      const [o, c] = ohlc[i];
      return {
        value: v,
        itemStyle: {
          color: c >= o ? t.profitSoft : t.lossSoft
        }
      };
    });

    const enableZoom = history.length > 50;
    const grids = showVolume
      ? [
          { left: 64, right: 16, top: 14, height: "62%" },
          { left: 64, right: 16, top: "74%", height: enableZoom ? "14%" : "18%" }
        ]
      : [{ left: 64, right: 16, top: 14, bottom: enableZoom ? 44 : 26 }];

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
              formatter: priceAxisFormatter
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
              formatter: priceAxisFormatter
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
          const rawVol = parseVolume(r);
          const lines = [
            `<div style="font-weight:600;margin-bottom:4px;">${fmt.escapeHtml(fmt.formatFullDate(r.recordedAt))}</div>`,
            `<div>Open: <strong>${fmt.formatBDT(o)}</strong></div>`,
            `<div>High: <strong>${fmt.formatBDT(hi)}</strong></div>`,
            `<div>Low: <strong>${fmt.formatBDT(lo)}</strong></div>`,
            `<div>Close: <strong>${fmt.formatBDT(c)}</strong> <span style="color:${chgColor};">(${chg >= 0 ? "+" : ""}${chgPct.toFixed(2)}%)</span></div>`,
            `<div>Volume: <strong>${fmt.formatVolume(rawVol)}</strong></div>`
          ];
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
    const prices = history.map(h => parsePositiveFinite(h.price));
    const priceAxisFormatter = createPriceAxisFormatter(prices);

    return {
      animation: !reduceMotion,
      animationDuration: reduceMotion ? 0 : 260,
      grid: { left: 64, right: 16, top: 18, bottom: 28 },
      tooltip: root.theme.getBaseTooltip(t, {
        trigger: "axis",
        axisPointer: { type: "line", lineStyle: { color: t.steel, type: "dashed" } },
        formatter: params => {
          const p = params && params[0];
          const r = p ? history[p.dataIndex] : null;
          if (!r) return "";
          const closeVal = parsePositiveFinite(r.price);
          const rawVol = parseVolume(r);
          return [
            `<div style="font-weight:600;margin-bottom:4px;">${fmt.escapeHtml(fmt.formatFullDate(r.recordedAt))}</div>`,
            `<div>Close: <strong>${closeVal !== null ? fmt.formatBDT(closeVal) : "Not recorded"}</strong></div>`,
            `<div>Volume: <strong>${fmt.formatVolume(rawVol)}</strong></div>`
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
          formatter: priceAxisFormatter
        }
      },
      series: [
        {
          name: "Close Price",
          type: "line",
          data: prices,
          connectNulls: false,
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
      return {
        mode: "empty",
        lastRecordedAt: null,
        count: 0,
        ohlcValidCount: 0,
        totalCount: 0,
        volumePresentCount: 0,
        volumeEnabled: false
      };
    }

    const ohlcInfo = analyzeOhlc(history);
    const volInfo = analyzeVolume(history);
    const useOhlc = ohlcInfo.allValid;
    const showVolume = useOhlc && volInfo.enabled;
    const mode = useOhlc
      ? showVolume
        ? "candlestick-volume"
        : "candlestick"
      : ohlcInfo.anyPresent
        ? "line-incomplete-ohlc"
        : "line";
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

    return {
      mode,
      lastRecordedAt,
      count: history.length,
      ohlcValidCount: ohlcInfo.validCount,
      totalCount: ohlcInfo.totalCount,
      volumePresentCount: volInfo.presentCount,
      volumeEnabled: showVolume
    };
  }

  root.market = {
    renderCompanyMarketChart,
    isValidOhlcRow,
    analyzeOhlc,
    analyzeVolume,
    parseVolume,
    createPriceAxisFormatter,
    buildCandlestickOption,
    buildCloseLineOption
  };
})(window);
