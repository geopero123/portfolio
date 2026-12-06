// src/shared/types.ts
var DB_VERSION = 1;

// src/shared/snapshots.ts
var HOUR = 60 * 60 * 1e3;
var DAY = 24 * HOUR;
function priceStats(list) {
  const priced = list.filter((s) => s.price !== null);
  const prices = priced.map((s) => s.price);
  const current = list.length ? list[list.length - 1].price : null;
  const first = prices.length ? prices[0] : null;
  let lastChange = null;
  for (let i = priced.length - 1; i > 0; i--) {
    if (priced[i].price !== priced[i - 1].price) {
      lastChange = { t: priced[i].t, from: priced[i - 1].price, to: priced[i].price };
      break;
    }
  }
  const ranked = list.filter((s) => s.bsr !== null);
  const bsrNow = ranked.length ? ranked[ranked.length - 1].bsr : null;
  let bsrTrend = null;
  if (ranked.length > 1) {
    const latest = ranked[ranked.length - 1];
    const weekAgo = ranked.find((s) => s.t >= latest.t - 7 * DAY) ?? ranked[0];
    bsrTrend = latest.bsr - weekAgo.bsr;
  }
  return {
    current,
    first,
    low: prices.length ? Math.min(...prices) : null,
    high: prices.length ? Math.max(...prices) : null,
    changePct: current !== null && first ? (current - first) / first : null,
    lastChange,
    bsrNow,
    bsrTrend
  };
}

// src/shared/db.ts
var STORAGE_KEY = "db";
var productKey = (host, asin) => `${host}:${asin}`;
function emptyDB() {
  return { version: DB_VERSION, products: {} };
}
function migrate(raw) {
  if (!raw || typeof raw !== "object") return emptyDB();
  const db = raw;
  switch (db.version) {
    case DB_VERSION:
      return { version: DB_VERSION, products: sanitizeProducts(db.products) };
    default:
      return emptyDB();
  }
}
function sanitizeProducts(raw) {
  const out = {};
  if (!raw || typeof raw !== "object") return out;
  for (const p of Object.values(raw)) {
    if (!p || typeof p.asin !== "string" || typeof p.host !== "string") continue;
    const snapshots = (Array.isArray(p.snapshots) ? p.snapshots : []).filter((s) => !!s && typeof s.t === "number").map((s) => ({
      t: s.t,
      price: typeof s.price === "number" ? s.price : null,
      bsr: typeof s.bsr === "number" ? s.bsr : null,
      avail: s.avail ?? "unknown"
    })).sort((a, b) => a.t - b.t);
    const key = productKey(p.host, p.asin);
    out[key] = {
      key,
      asin: p.asin,
      host: p.host,
      url: typeof p.url === "string" ? p.url : `https://www.${p.host}/dp/${p.asin}`,
      title: typeof p.title === "string" ? p.title : p.asin,
      image: typeof p.image === "string" ? p.image : null,
      currency: typeof p.currency === "string" ? p.currency : null,
      bsrCategory: typeof p.bsrCategory === "string" ? p.bsrCategory : null,
      tracked: p.tracked !== false,
      targetPrice: typeof p.targetPrice === "number" ? p.targetPrice : null,
      alertedAt: typeof p.alertedAt === "number" ? p.alertedAt : null,
      firstSeen: typeof p.firstSeen === "number" ? p.firstSeen : snapshots[0]?.t ?? Date.now(),
      lastSeen: typeof p.lastSeen === "number" ? p.lastSeen : snapshots.at(-1)?.t ?? Date.now(),
      snapshots
    };
  }
  return out;
}
function underTarget(p) {
  const last = p.snapshots[p.snapshots.length - 1];
  return p.targetPrice !== null && !!last && last.price !== null && last.price <= p.targetPrice;
}
async function loadDB() {
  const got = await chrome.storage.local.get(STORAGE_KEY);
  return migrate(got[STORAGE_KEY]);
}

// src/shared/exporters.ts
var CSV_HEADER = [
  "marketplace",
  "asin",
  "title",
  "timestamp",
  "price",
  "currency",
  "bsr",
  "bsr_category",
  "availability",
  "target_price"
];
function csvCell(value, isText = false) {
  if (value === null || value === void 0) return "";
  let s = String(value);
  if (isText && /^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}
function toCSV(products2) {
  const lines = [CSV_HEADER.join(",")];
  for (const p of products2) {
    for (const s of p.snapshots) {
      lines.push([
        csvCell(p.host),
        csvCell(p.asin),
        csvCell(p.title, true),
        csvCell(new Date(s.t).toISOString()),
        csvCell(s.price),
        csvCell(p.currency),
        csvCell(s.bsr),
        csvCell(p.bsrCategory, true),
        csvCell(s.avail),
        csvCell(p.targetPrice)
      ].join(","));
    }
  }
  return lines.join("\r\n") + "\r\n";
}
function toJSON(db, now = /* @__PURE__ */ new Date()) {
  const file = { app: "price-trail", exportVersion: 1, exportedAt: now.toISOString(), db };
  return JSON.stringify(file, null, 2);
}
function parseImport(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error("File is not valid JSON.");
  }
  const f = data;
  if (f?.app !== "price-trail" || !f.db) throw new Error("Not a Price Trail export file.");
  if (f.db.version > DB_VERSION) throw new Error("Export was made by a newer version of Price Trail.");
  return migrate(f.db);
}

// src/shared/marketplaces.ts
var MARKETPLACES = [
  { host: "amazon.com", code: "US", label: "United States", currency: "USD", locale: "en-US" },
  { host: "amazon.ca", code: "CA", label: "Canada", currency: "CAD", locale: "en-CA" },
  { host: "amazon.com.mx", code: "MX", label: "Mexico", currency: "MXN", locale: "es-MX" },
  { host: "amazon.co.uk", code: "UK", label: "United Kingdom", currency: "GBP", locale: "en-GB" },
  { host: "amazon.de", code: "DE", label: "Germany", currency: "EUR", locale: "de-DE" },
  { host: "amazon.fr", code: "FR", label: "France", currency: "EUR", locale: "fr-FR" },
  { host: "amazon.it", code: "IT", label: "Italy", currency: "EUR", locale: "it-IT" },
  { host: "amazon.es", code: "ES", label: "Spain", currency: "EUR", locale: "es-ES" },
  { host: "amazon.nl", code: "NL", label: "Netherlands", currency: "EUR", locale: "nl-NL" },
  { host: "amazon.co.jp", code: "JP", label: "Japan", currency: "JPY", locale: "ja-JP" },
  { host: "amazon.com.au", code: "AU", label: "Australia", currency: "AUD", locale: "en-AU" },
  { host: "amazon.in", code: "IN", label: "India", currency: "INR", locale: "en-IN" }
];
function marketplaceFor(hostname) {
  const h = hostname.toLowerCase().replace(/^(www|smile)\./, "");
  return MARKETPLACES.find((m) => m.host === h);
}

// src/shared/format.ts
var fmtCache = /* @__PURE__ */ new Map();
function formatPrice(amount, currency, host) {
  if (amount === null) return "\u2014";
  const locale = host && marketplaceFor(host)?.locale || "en-US";
  const key = `${locale}|${currency}`;
  let f = fmtCache.get(key);
  if (!f) {
    try {
      f = new Intl.NumberFormat(locale, currency ? { style: "currency", currency } : { minimumFractionDigits: 2 });
    } catch {
      f = new Intl.NumberFormat(locale, { minimumFractionDigits: 2 });
    }
    fmtCache.set(key, f);
  }
  return f.format(amount);
}
function formatRank(rank) {
  return rank === null ? "\u2014" : `#${rank.toLocaleString("en-US")}`;
}
function formatPct(p) {
  if (p === null || !Number.isFinite(p)) return "\u2014";
  const v = Math.abs(p * 100);
  return `${p > 0 ? "+" : p < 0 ? "\u2212" : ""}${v < 10 ? v.toFixed(1) : Math.round(v)}%`;
}
function timeAgo(t, now = Date.now()) {
  const s = Math.max(0, Math.round((now - t) / 1e3));
  if (s < 60) return "just now";
  const m = Math.round(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.round(m / 60);
  if (h < 36) return `${h}h ago`;
  const d = Math.round(h / 24);
  if (d < 60) return `${d}d ago`;
  return `${Math.round(d / 30)}mo ago`;
}
function formatDateTime(t) {
  return new Date(t).toLocaleString(void 0, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
}
var AVAIL_LABEL = {
  in_stock: "In stock",
  low_stock: "Low stock",
  out_of_stock: "Out of stock",
  unknown: "\u2014"
};
function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

// src/shared/messages.ts
function send(msg) {
  return chrome.runtime.sendMessage(msg);
}

// src/ui/chart.ts
var f1 = (n) => Math.round(n * 10) / 10;
function niceTicks(min, max, count = 4) {
  if (min === max) {
    const d = Math.abs(min) * 0.1 || 1;
    min -= d;
    max += d;
  }
  const raw = (max - min) / count;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw) ?? raw;
  const out = [];
  const end = Math.ceil(max / step - 1e-9) * step;
  for (let v = Math.floor(min / step + 1e-9) * step; v <= end + step * 1e-9; v += step) out.push(Math.round(v * 1e6) / 1e6);
  return out;
}
var shortRank = (r) => r >= 1e4 ? `${Math.round(r / 1e3)}k` : r >= 1e3 ? `${(r / 1e3).toFixed(1)}k` : String(r);
function layout(snaps, o) {
  const pad = { l: 46, r: 12, t: 14 };
  const showBsr = o.showBsr !== false && snaps.some((s) => s.bsr !== null);
  const axisH = 20;
  const inner = o.height - pad.t - axisH;
  const priceBottom = pad.t + (showBsr ? inner * 0.64 : inner);
  const rankTop = priceBottom + 18;
  const rankBottom = o.height - axisH;
  const t0 = snaps[0].t;
  const t1 = Math.max(snaps[snaps.length - 1].t, t0 + 1);
  const prices = snaps.flatMap((s) => s.price === null ? [] : [s.price]);
  if (o.target !== null) prices.push(o.target);
  const pTicks = niceTicks(Math.min(...prices) * 0.985, Math.max(...prices) * 1.015);
  const pMin = pTicks[0];
  const pMax = pTicks[pTicks.length - 1];
  const ranks = snaps.flatMap((s) => s.bsr === null ? [] : [s.bsr]);
  const rMin = Math.min(...ranks);
  const rMax = Math.max(...ranks);
  return {
    pad,
    priceBottom,
    rankTop,
    rankBottom: showBsr ? rankBottom : rankTop,
    t0,
    t1,
    x: (t) => pad.l + (t - t0) / (t1 - t0) * (o.width - pad.l - pad.r),
    yPrice: (p) => priceBottom - (p - pMin) / (pMax - pMin || 1) * (priceBottom - pad.t),
    // Rank axis is inverted: #1 at the top, because a lower rank is better.
    yRank: (r) => rankTop + (r - rMin) / (rMax - rMin || 1) * (rankBottom - rankTop)
  };
}
function pricePath(snaps, L) {
  let line = "";
  let area = "";
  let segStart = null;
  let prev = null;
  const closeArea = () => {
    if (prev && segStart !== null) area += `L${f1(prev.x)},${f1(L.priceBottom)}L${f1(segStart)},${f1(L.priceBottom)}Z`;
  };
  for (const s of snaps) {
    const x = L.x(s.t);
    if (s.price === null) {
      if (prev) {
        line += `H${f1(x)}`;
        area += `H${f1(x)}`;
        prev = { x, y: prev.y };
        closeArea();
      }
      prev = null;
      segStart = null;
      continue;
    }
    const y = L.yPrice(s.price);
    if (!prev) {
      line += `M${f1(x)},${f1(y)}`;
      area += `M${f1(x)},${f1(y)}`;
      segStart = x;
    } else {
      line += `H${f1(x)}V${f1(y)}`;
      area += `H${f1(x)}V${f1(y)}`;
    }
    prev = { x, y };
  }
  closeArea();
  return { line, area };
}
function dateTicks(t0, t1, n) {
  const out = [];
  for (let i = 0; i < n; i++) out.push(t0 + (t1 - t0) * i / (n - 1));
  return out;
}
function renderChart(snaps, o) {
  if (snaps.length === 0) return "";
  const hasPrice = snaps.some((s) => s.price !== null);
  if (!hasPrice) return `<div class="pt-chart-empty">No price recorded yet.</div>`;
  const L = layout(snaps, o);
  const showBsr = L.rankBottom > L.rankTop;
  const parts = [];
  const fmt = (p) => formatPrice(p, o.currency, o.host);
  const right = o.width - L.pad.r;
  parts.push(`<svg class="pt-chart" viewBox="0 0 ${o.width} ${o.height}" width="${o.width}" height="${o.height}" role="img" aria-label="Price and sales rank history">`);
  parts.push(`<defs><linearGradient id="ptFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--pt-price)" stop-opacity=".22"/><stop offset="1" stop-color="var(--pt-price)" stop-opacity="0"/></linearGradient>
  <pattern id="ptHatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="var(--pt-oos)" stroke-width="2"/></pattern></defs>`);
  for (let i = 0; i < snaps.length; i++) {
    if (snaps[i].avail !== "out_of_stock") continue;
    let j = i;
    while (j + 1 < snaps.length && snaps[j + 1].avail === "out_of_stock") j++;
    const xa = L.x(snaps[i].t);
    const xb = L.x(snaps[Math.min(j + 1, snaps.length - 1)].t);
    parts.push(`<rect x="${f1(xa)}" y="${L.pad.t}" width="${f1(Math.max(2, xb - xa))}" height="${f1(L.priceBottom - L.pad.t)}" fill="url(#ptHatch)" opacity=".5"><title>Out of stock</title></rect>`);
    i = j;
  }
  const prices = snaps.flatMap((s) => s.price === null ? [] : [s.price]);
  const all = o.target !== null ? [...prices, o.target] : prices;
  for (const v of niceTicks(Math.min(...all) * 0.985, Math.max(...all) * 1.015)) {
    const y = f1(L.yPrice(v));
    if (y < L.pad.t - 1 || y > L.priceBottom + 1) continue;
    parts.push(`<line class="pt-grid" x1="${L.pad.l}" x2="${right}" y1="${y}" y2="${y}"/>`);
    parts.push(`<text class="pt-axis" x="${L.pad.l - 6}" y="${y + 3.5}" text-anchor="end">${escapeHtml(fmt(v).replace(/[.,]00(?=\D*$)/, ""))}</text>`);
  }
  const { line, area } = pricePath(snaps, L);
  parts.push(`<path d="${area}" fill="url(#ptFill)"/>`);
  if (o.target !== null) {
    const y = f1(L.yPrice(o.target));
    parts.push(`<line class="pt-target" x1="${L.pad.l}" x2="${right}" y1="${y}" y2="${y}"/>`);
    parts.push(`<text class="pt-target-label" x="${right - 2}" y="${y - 4}" text-anchor="end">Target ${escapeHtml(fmt(o.target))}</text>`);
  }
  parts.push(`<path class="pt-price-line" d="${line}"/>`);
  const priced = snaps.filter((s) => s.price !== null);
  const lo = priced.reduce((a, b) => b.price < a.price ? b : a);
  const hi = priced.reduce((a, b) => b.price > a.price ? b : a);
  if (lo.price !== hi.price) {
    for (const [s, cls, dy] of [[lo, "low", 13], [hi, "high", -6]]) {
      const x = L.x(s.t);
      const y = L.yPrice(s.price);
      const anchor = x < L.pad.l + 40 ? "start" : x > right - 40 ? "end" : "middle";
      parts.push(`<circle class="pt-mark pt-mark-${cls}" cx="${f1(x)}" cy="${f1(y)}" r="3"/>`);
      parts.push(`<text class="pt-mark-label" x="${f1(x)}" y="${f1(Math.max(L.pad.t + 8, y + dy))}" text-anchor="${anchor}">${escapeHtml(fmt(s.price))}</text>`);
    }
  }
  const last = priced[priced.length - 1];
  parts.push(`<circle class="pt-last" cx="${f1(L.x(last.t))}" cy="${f1(L.yPrice(last.price))}" r="3.5"/>`);
  if (showBsr) {
    const ranked = snaps.filter((s) => s.bsr !== null);
    const rMin = Math.min(...ranked.map((s) => s.bsr));
    const rMax = Math.max(...ranked.map((s) => s.bsr));
    parts.push(`<text class="pt-panel-label" x="${L.pad.l}" y="${L.rankTop - 5}">Sales rank <tspan class="pt-muted">(lower is better)</tspan></text>`);
    for (const v of rMin === rMax ? [rMin] : [rMin, rMax]) {
      const y = f1(L.yRank(v));
      parts.push(`<line class="pt-grid" x1="${L.pad.l}" x2="${right}" y1="${y}" y2="${y}"/>`);
      parts.push(`<text class="pt-axis" x="${L.pad.l - 6}" y="${y + 3.5}" text-anchor="end">#${shortRank(v)}</text>`);
    }
    const d = ranked.map((s, i) => `${i ? "L" : "M"}${f1(L.x(s.t))},${f1(L.yRank(s.bsr))}`).join("");
    parts.push(`<path class="pt-bsr-line" d="${d}"/>`);
  }
  const span = L.t1 - L.t0;
  for (const t of dateTicks(L.t0, L.t1, o.width < 360 ? 3 : 5)) {
    const label = new Date(t).toLocaleDateString(void 0, span < 2 * 864e5 ? { hour: "numeric" } : { month: "short", day: "numeric" });
    const x = f1(L.x(t));
    const anchor = t === L.t0 ? "start" : t === L.t1 ? "end" : "middle";
    parts.push(`<text class="pt-axis" x="${x}" y="${o.height - 5}" text-anchor="${anchor}">${escapeHtml(label)}</text>`);
  }
  parts.push(`<g class="pt-hover" visibility="hidden"><line class="pt-cross" y1="${L.pad.t}" y2="${showBsr ? L.rankBottom : L.priceBottom}"/><circle class="pt-hover-dot" r="4"/>${showBsr ? '<circle class="pt-hover-dot pt-hover-bsr" r="3"/>' : ""}</g>`);
  parts.push(`<rect class="pt-capture" x="${L.pad.l}" y="0" width="${right - L.pad.l}" height="${o.height}" fill="transparent"/>`);
  parts.push("</svg>");
  return parts.join("");
}
function attachChartHover(root, snaps, o) {
  const svg = root.querySelector("svg.pt-chart");
  if (!svg || snaps.length === 0 || !snaps.some((s) => s.price !== null)) return;
  const L = layout(snaps, o);
  const g = svg.querySelector(".pt-hover");
  const cross = g.querySelector(".pt-cross");
  const [dot, dotBsr] = g.querySelectorAll(".pt-hover-dot");
  let tip = root.querySelector(".pt-tip");
  if (!tip) {
    tip = document.createElement("div");
    tip.className = "pt-tip";
    root.appendChild(tip);
  }
  const tipEl = tip;
  const show = (ev) => {
    const rect = svg.getBoundingClientRect();
    const sx = (ev.clientX - rect.left) / rect.width * o.width;
    let best = snaps[0];
    for (const s of snaps) if (Math.abs(L.x(s.t) - sx) < Math.abs(L.x(best.t) - sx)) best = s;
    const x = L.x(best.t);
    g.setAttribute("visibility", "visible");
    cross.setAttribute("x1", String(x));
    cross.setAttribute("x2", String(x));
    if (best.price !== null) {
      dot.setAttribute("cx", String(x));
      dot.setAttribute("cy", String(L.yPrice(best.price)));
      dot.setAttribute("visibility", "visible");
    } else dot.setAttribute("visibility", "hidden");
    if (dotBsr && best.bsr !== null) {
      dotBsr.setAttribute("cx", String(x));
      dotBsr.setAttribute("cy", String(L.yRank(best.bsr)));
    }
    tipEl.innerHTML = `<div class="pt-tip-date">${escapeHtml(formatDateTime(best.t))}</div><div><b>${escapeHtml(formatPrice(best.price, o.currency, o.host))}</b> \xB7 ${formatRank(best.bsr)}</div>` + (best.avail !== "in_stock" && best.avail !== "unknown" ? `<div class="pt-tip-avail">${AVAIL_LABEL[best.avail]}</div>` : "");
    tipEl.style.display = "block";
    const px = x / o.width * rect.width;
    const left = Math.min(Math.max(px - tipEl.offsetWidth / 2, 0), rect.width - tipEl.offsetWidth);
    tipEl.style.left = `${left}px`;
    tipEl.style.top = `${L.pad.t / o.height * rect.height + 2}px`;
  };
  const hide = () => {
    g.setAttribute("visibility", "hidden");
    tipEl.style.display = "none";
  };
  const capture = svg.querySelector(".pt-capture");
  capture.addEventListener("pointermove", show);
  capture.addEventListener("pointerleave", hide);
}
var CHART_CSS = `
.pt-chart{display:block;width:100%;height:auto;overflow:visible;font:10px/1 var(--pt-mono, ui-monospace, monospace)}
.pt-grid{stroke:var(--pt-grid);stroke-width:1}
.pt-axis{fill:var(--pt-muted);font-size:9.5px}
.pt-price-line{fill:none;stroke:var(--pt-price);stroke-width:2;stroke-linejoin:round}
.pt-bsr-line{fill:none;stroke:var(--pt-bsr);stroke-width:1.5;stroke-linejoin:round;opacity:.9}
.pt-target{stroke:var(--pt-target);stroke-width:1.2;stroke-dasharray:4 3}
.pt-target-label{fill:var(--pt-target);font-size:9.5px;font-weight:600;paint-order:stroke;stroke:var(--pt-bg);stroke-width:3px;stroke-linejoin:round}
.pt-mark{stroke:var(--pt-bg);stroke-width:1.5}
.pt-mark-low{fill:var(--pt-down)}.pt-mark-high{fill:var(--pt-up)}
.pt-mark-label{fill:var(--pt-text);font-size:9.5px;font-weight:600;paint-order:stroke;stroke:var(--pt-bg);stroke-width:3px;stroke-linejoin:round}
.pt-last{fill:var(--pt-price);stroke:var(--pt-bg);stroke-width:2}
.pt-panel-label{fill:var(--pt-text);font-size:9.5px;font-weight:600}
.pt-muted{fill:var(--pt-muted);font-weight:400}
.pt-cross{stroke:var(--pt-muted);stroke-width:1;stroke-dasharray:2 2}
.pt-hover-dot{fill:var(--pt-bg);stroke:var(--pt-price);stroke-width:2}
.pt-hover-bsr{stroke:var(--pt-bsr)}
.pt-capture{cursor:crosshair}
.pt-tip{position:absolute;display:none;pointer-events:none;background:var(--pt-tip-bg);color:var(--pt-tip-fg);padding:5px 8px;border-radius:6px;font:11px/1.35 var(--pt-sans, system-ui);white-space:nowrap;box-shadow:0 4px 14px rgba(0,0,0,.18);z-index:2}
.pt-tip-date{opacity:.7;font-size:10px}
.pt-tip-avail{color:var(--pt-oos-text)}
.pt-chart-empty{padding:24px;text-align:center;color:var(--pt-muted);font-size:12px}
.pt-spark{display:block}
.pt-spark-line{fill:none;stroke:var(--pt-price);stroke-width:1.5;stroke-linejoin:round}
.pt-spark-dot{fill:var(--pt-price)}
.pt-spark-flat{stroke:var(--pt-grid);stroke-width:1.5;stroke-dasharray:2 3}
`;
var LIGHT_VARS = `
  --pt-bg:#fbfaf7; --pt-surface:#ffffff; --pt-sunk:#f3f1ec; --pt-border:#e4e0d8; --pt-text:#1d2321; --pt-muted:#6d736f;
  --pt-price:#0d7c66; --pt-bsr:#6a5acd; --pt-target:#c77d0a; --pt-up:#c4452d; --pt-down:#0d7c66;
  --pt-grid:#ebe8e1; --pt-oos:#d9897a; --pt-oos-text:#ffb4a3; --pt-tip-bg:#1d2321; --pt-tip-fg:#f6f4ef;
  --pt-accent:#0d7c66; --pt-accent-fg:#ffffff; --pt-chip:#e7f2ee;
  --pt-sans: "Inter var", Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  --pt-mono: "JetBrains Mono", "SF Mono", ui-monospace, Menlo, Consolas, monospace;`;
var DARK_VARS = `
  --pt-bg:#141816; --pt-surface:#1b201e; --pt-sunk:#101311; --pt-border:#2a312e; --pt-text:#e8ece9; --pt-muted:#8e9792;
  --pt-price:#3ccfa6; --pt-bsr:#a99cff; --pt-target:#f0b14a; --pt-up:#ff7b63; --pt-down:#3ccfa6;
  --pt-grid:#252b28; --pt-oos:#7a3b30; --pt-tip-bg:#e8ece9; --pt-tip-fg:#141816; --pt-oos-text:#b0412b;
  --pt-accent:#3ccfa6; --pt-accent-fg:#06231b; --pt-chip:#173029;`;
var THEME_CSS = `
:host, :root{${LIGHT_VARS}}
@media (prefers-color-scheme: dark){ :host, :root{${DARK_VARS}} }
`;
var BADGE_THEME_CSS = `
:host{${LIGHT_VARS} color-scheme:light}
:host(.pt-dark){${DARK_VARS} color-scheme:dark}
`;

// src/ui/logo.ts
var LOGO_SVG = `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect width="24" height="24" rx="6" fill="var(--pt-logo-bg, #17201d)"/><path d="M5 16h4v-4h4v3h3V8" fill="none" stroke="#3ccfa6" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="16" cy="7.5" r="2.4" fill="#f0b14a"/></svg>`;

// src/popup/popup.ts
var style = document.createElement("style");
style.textContent = THEME_CSS + CHART_CSS;
document.head.prepend(style);
var state = { db: null, view: "list", q: "", filter: "all", sort: "recent", range: 0 };
var app = document.getElementById("app");
var ICON = {
  gear: '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="2.2" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M8 1.5v2M8 12.5v2M1.5 8h2M12.5 8h2M3.4 3.4l1.4 1.4M11.2 11.2l1.4 1.4M3.4 12.6l1.4-1.4M11.2 4.8l1.4-1.4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
  search: '<svg viewBox="0 0 16 16"><circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M10.5 10.5L14 14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  back: '<svg viewBox="0 0 16 16"><path d="M10 3L5 8l5 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  ext: '<svg viewBox="0 0 16 16"><path d="M9 3h4v4M13 3L7 9M11 9.5V13H3V5h3.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};
var products = () => Object.values(state.db?.products ?? {});
var money = (p, n) => escapeHtml(formatPrice(n, p.currency, p.host));
var code = (p) => marketplaceFor(p.host)?.code ?? p.host;
var img = (p, cls = "thumb") => p.image ? `<img class="${cls}" src="${escapeHtml(p.image)}" alt="" loading="lazy">` : `<span class="${cls}"></span>`;
function toast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.hidden = false;
  setTimeout(() => el.hidden = true, 2600);
}
function visible() {
  const q = state.q.toLowerCase();
  let list = products().filter((p) => !q || p.title.toLowerCase().includes(q) || p.asin.toLowerCase().includes(q));
  if (state.filter === "target") list = list.filter(underTarget);
  if (state.filter === "dropped") list = list.filter((p) => (priceStats(p.snapshots).changePct ?? 0) < 0);
  if (state.filter === "paused") list = list.filter((p) => !p.tracked);
  const pct = (p) => priceStats(p.snapshots).changePct ?? 0;
  const cmp = {
    recent: (a, b) => b.lastSeen - a.lastSeen,
    drop: (a, b) => pct(a) - pct(b),
    rise: (a, b) => pct(b) - pct(a),
    price: (a, b) => (priceStats(a.snapshots).current ?? Infinity) - (priceStats(b.snapshots).current ?? Infinity),
    title: (a, b) => a.title.localeCompare(b.title)
  };
  return list.sort(cmp[state.sort]);
}
function renderList() {
  const all = products();
  const under = all.filter(underTarget).length;
  const counts = {
    all: all.length,
    target: under,
    dropped: all.filter((p) => (priceStats(p.snapshots).changePct ?? 0) < 0).length,
    paused: all.filter((p) => !p.tracked).length
  };
  const chip = (f, label) => `<button class="chip" data-filter="${f}" aria-pressed="${state.filter === f}">${label}<b>${counts[f]}</b></button>`;
  const rows = visible().map((p) => {
    const st = priceStats(p.snapshots);
    const dir = st.changePct === null || Math.abs(st.changePct) < 5e-4 ? "flat" : st.changePct < 0 ? "down" : "up";
    const last = p.snapshots.at(-1);
    const bsrArrow = st.bsrTrend === null || st.bsrTrend === 0 ? "" : st.bsrTrend < 0 ? '<span class="down">\u2191</span>' : '<span class="up">\u2193</span>';
    return `<li class="row" tabindex="0" data-key="${escapeHtml(p.key)}">
      ${img(p)}
      <div><div class="t">${escapeHtml(p.title)}</div>
        <div class="meta"><span class="mk">${code(p)}</span><span class="mono">${p.asin}</span>
        ${underTarget(p) ? '<span class="flag target">Target hit</span>' : ""}
        ${!p.tracked ? '<span class="flag paused">Paused</span>' : ""}
        ${last?.avail === "out_of_stock" ? '<span class="flag oos">Out of stock</span>' : ""}</div></div>
      <div class="right"><span class="price">${money(p, st.current ?? st.low)}</span>
        <span class="delta ${dir}" title="Since first seen">${dir === "down" ? "\u25BC" : dir === "up" ? "\u25B2" : ""} ${formatPct(st.changePct)}</span>
        <span class="bsr" title="Best Sellers Rank, 7-day trend">${bsrArrow} ${formatRank(st.bsrNow)}</span></div>
    </li>`;
  }).join("");
  const body = all.length === 0 ? `<div class="empty">${LOGO_SVG.replace('width="18" height="18"', 'width="40" height="40"')}<h2>No products yet</h2><p>Open any Amazon product page and Price Trail starts recording its price and sales rank.</p><button class="btn" data-act="demo">Load demo data</button></div>` : `<div class="tools"><label class="search">${ICON.search}<input id="q" type="search" placeholder="Search title or ASIN" value="${escapeHtml(state.q)}"></label>
        <select id="sort" aria-label="Sort">${[["recent", "Recently seen"], ["drop", "Biggest drop"], ["rise", "Biggest rise"], ["price", "Price: low first"], ["title", "Title A\u2013Z"]].map(([v, l]) => `<option value="${v}" ${state.sort === v ? "selected" : ""}>${l}</option>`).join("")}</select></div>
      <div class="chips">${chip("all", "All")}${chip("target", "Target hit")}${chip("dropped", "Dropped")}${chip("paused", "Paused")}</div>
      <ul class="list">${rows || '<li class="empty">Nothing matches.</li>'}</ul>`;
  app.innerHTML = `<header class="hdr">${LOGO_SVG}<div class="brand"><b>Price Trail</b><span>${all.length} tracked \xB7 ${under} at target</span></div>
    <button class="icon-btn" data-act="options" title="Settings">${ICON.gear}</button></header>
    ${body}
    <footer class="foot"><button class="btn ghost" data-act="csv">Export CSV</button><button class="btn ghost" data-act="json">Export JSON</button><button class="btn ghost" data-act="import">Import</button><span class="sp"></span></footer>`;
}
function renderDetail(key) {
  const p = state.db?.products[key];
  if (!p) return go("list");
  const st = priceStats(p.snapshots);
  const snaps = state.range ? p.snapshots.filter((s) => s.t >= Date.now() - state.range * DAY) : p.snapshots;
  const opts = { width: 388, height: 220, currency: p.currency, host: p.host, target: p.targetPrice };
  const rows = [...p.snapshots].reverse().slice(0, 200).map((s, i, arr) => {
    const prev = arr[i + 1];
    const cls = prev && s.price !== null && prev.price !== null && s.price !== prev.price ? s.price < prev.price ? "down" : "up" : "";
    return `<tr><td>${escapeHtml(formatDateTime(s.t))}</td><td class="mono ${cls}">${money(p, s.price)}</td><td class="mono">${formatRank(s.bsr)}</td><td>${AVAIL_LABEL[s.avail]}</td></tr>`;
  }).join("");
  const seg = [[7, "7D"], [30, "30D"], [90, "90D"], [0, "All"]].map(([d, l]) => `<button data-range="${d}" aria-pressed="${state.range === d}">${l}</button>`).join("");
  app.innerHTML = `<div class="dtop"><button class="btn ghost" data-act="back">${ICON.back} Back</button><span class="sp"></span>
      <span class="mk">${code(p)}</span><a class="btn ghost" href="${escapeHtml(p.url)}" target="_blank" rel="noopener">Amazon ${ICON.ext}</a></div>
    <div class="dhead">${img(p, "thumb lg")}<div><div class="t">${escapeHtml(p.title)}</div>
      <div class="meta"><span class="mono">${p.asin}</span>\xB7<span>${escapeHtml(p.bsrCategory ?? "")}</span></div></div></div>
    <div class="tiles">
      <div class="tile"><div class="k">Now</div><div class="v">${money(p, st.current)}</div><div class="s ${(st.changePct ?? 0) < 0 ? "down" : (st.changePct ?? 0) > 0 ? "up" : ""}">${formatPct(st.changePct)}</div></div>
      <div class="tile"><div class="k">Lowest</div><div class="v down">${money(p, st.low)}</div><div class="s">seen</div></div>
      <div class="tile"><div class="k">Highest</div><div class="v up">${money(p, st.high)}</div><div class="s">seen</div></div>
      <div class="tile"><div class="k">BSR</div><div class="v">${formatRank(st.bsrNow)}</div><div class="s ${(st.bsrTrend ?? 0) < 0 ? "down" : (st.bsrTrend ?? 0) > 0 ? "up" : ""}">${st.bsrTrend === null ? "\u2014" : (st.bsrTrend < 0 ? "\u2191 " : "\u2193 ") + Math.abs(st.bsrTrend).toLocaleString("en-US") + " 7d"}</div></div>
    </div>
    <div class="chartbar"><span class="legend"><span><i style="background:var(--pt-price)"></i>Price</span><span><i style="background:var(--pt-bsr)"></i>Sales rank</span>${p.targetPrice !== null ? '<span><i style="background:var(--pt-target)"></i>Target</span>' : ""}</span><span class="seg">${seg}</span></div>
    <div class="chartbox">${renderChart(snaps.length ? snaps : p.snapshots.slice(-1), opts)}</div>
    <form class="target" id="target-form"><label>Alert at or below<small>${underTarget(p) ? "Current price meets your target" : `Last seen ${timeAgo(p.lastSeen)}`}</small></label>
      <input id="target" inputmode="decimal" placeholder="\u2014" value="${p.targetPrice ?? ""}" aria-label="Target price"><button class="btn primary">Save</button></form>
    <div class="sect"><span>Snapshots</span><span class="mono">${p.snapshots.length}</span></div>
    <div class="tbl"><table><thead><tr><th>When</th><th>Price</th><th>BSR</th><th>Stock</th></tr></thead><tbody>${rows}</tbody></table></div>
    <div class="actions"><button class="btn" data-act="toggle-track">${p.tracked ? "Pause tracking" : "Resume tracking"}</button><span style="flex:1"></span><button class="btn danger" data-act="delete">Delete</button></div>`;
  const box = app.querySelector(".chartbox");
  if (box) attachChartHover(box, snaps.length ? snaps : p.snapshots.slice(-1), opts);
}
function render() {
  if (state.view === "list") renderList();
  else renderDetail(state.view);
}
function go(view) {
  state.view = view;
  render();
  document.body.scrollTo(0, 0);
}
function download(name, text, type) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1e3);
}
app.addEventListener("click", async (e) => {
  const t = e.target;
  const row = t.closest(".row");
  if (row?.dataset.key) return go(row.dataset.key);
  const f = t.closest("[data-filter]")?.dataset.filter;
  if (f) {
    state.filter = f;
    return render();
  }
  const r = t.closest("[data-range]")?.dataset.range;
  if (r !== void 0) {
    state.range = Number(r);
    return render();
  }
  const act = t.closest("[data-act]")?.dataset.act;
  const stamp = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  switch (act) {
    case "back":
      return go("list");
    case "options":
      return void chrome.runtime.openOptionsPage();
    case "demo":
      await send({ type: "seedDemo" });
      return toast("Demo data loaded");
    case "csv":
      return download(`price-trail-${stamp}.csv`, toCSV(products()), "text/csv");
    case "json":
      return download(`price-trail-${stamp}.json`, toJSON(state.db), "application/json");
    case "import":
      return document.getElementById("import-file").click();
    case "toggle-track": {
      const p = state.db.products[state.view];
      return void send({ type: "setTracked", key: p.key, tracked: !p.tracked });
    }
    case "delete":
      if (confirm("Delete this product and its history?")) {
        await send({ type: "delete", key: state.view });
        go("list");
      }
      return;
  }
});
app.addEventListener("keydown", (e) => {
  const row = e.target.closest(".row");
  if (row && e.key === "Enter") go(row.dataset.key);
});
app.addEventListener("input", (e) => {
  const t = e.target;
  if (t.id === "q") {
    state.q = t.value;
    const pos = t.selectionStart;
    render();
    const q = document.getElementById("q");
    q.focus();
    q.setSelectionRange(pos, pos);
  }
});
app.addEventListener("change", (e) => {
  const t = e.target;
  if (t.id === "sort") {
    state.sort = t.value;
    render();
  }
});
app.addEventListener("submit", async (e) => {
  e.preventDefault();
  const raw = document.getElementById("target").value.trim().replace(",", ".");
  const target = raw === "" ? null : Number(raw);
  if (target !== null && !(target > 0)) return toast("Enter a positive number, or leave empty to clear.");
  await send({ type: "setTarget", key: state.view, target });
  toast(target === null ? "Target cleared" : "Target saved");
});
document.getElementById("import-file").addEventListener("change", async (e) => {
  const input = e.target;
  const file = input.files?.[0];
  input.value = "";
  if (!file) return;
  try {
    const n = await send({ type: "import", db: parseImport(await file.text()) });
    toast(`Imported ${n} product${n === 1 ? "" : "s"}`);
  } catch (err) {
    toast(err.message);
  }
});
chrome.storage.onChanged.addListener(async (changes, area) => {
  if (area === "local" && changes.db) {
    state.db = await loadDB();
    render();
  }
});
(async () => {
  state.db = await loadDB();
  const { focusKey } = await chrome.storage.session.get("focusKey");
  if (typeof focusKey === "string" && state.db.products[focusKey]) {
    await chrome.storage.session.remove("focusKey");
    state.view = focusKey;
  }
  render();
})();
