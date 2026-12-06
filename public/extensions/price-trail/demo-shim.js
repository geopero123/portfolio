"use strict";
(() => {
  // ../price-trail/src/shared/types.ts
  var DB_VERSION = 1;

  // ../price-trail/src/shared/snapshots.ts
  var HOUR = 60 * 60 * 1e3;
  var DAY = 24 * HOUR;

  // ../price-trail/src/shared/db.ts
  var productKey = (host, asin) => `${host}:${asin}`;

  // ../price-trail/src/shared/demo.ts
  function rng(seed) {
    return () => {
      seed = seed + 1831565813 | 0;
      let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  var thumb = (bg, fg, shape) => "data:image/svg+xml;utf8," + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="10" fill="${bg}"/><g fill="${fg}" stroke="${fg}" stroke-linecap="round" stroke-linejoin="round">${shape}</g></svg>`
  );
  var r99 = (n) => Math.max(0.99, Math.round(n) - 0.01);
  var r49 = (n) => Math.round(n * 2) / 2 - 0.01;
  var euro = (n) => Math.round(n) - 0.01;
  var SPECS = [
    {
      asin: "B0DEMO1001",
      host: "amazon.com",
      currency: "USD",
      category: "Sports & Outdoors",
      title: "Insulated Stainless Steel Water Bottle, 32 oz, Leak-Proof Flip Lid",
      base: 27.99,
      rank: 1450,
      days: 63,
      target: 22,
      events: [[9, 0.93], [24, 1], [31, 0.86], [36, 0.93], [52, 0.79], [57, 0.86]],
      round: r99,
      image: thumb("#dbe9e4", "#21695a", '<rect x="23" y="16" width="18" height="38" rx="6"/><rect x="26" y="9" width="12" height="7" rx="2"/>')
    },
    {
      asin: "B0DEMO1002",
      host: "amazon.com",
      currency: "USD",
      category: "Home & Kitchen",
      title: "Bamboo Cutting Board Set of 3 with Juice Groove and Side Handles",
      base: 34.99,
      rank: 3820,
      days: 58,
      target: null,
      events: [[12, 1.06], [30, 1.06], [44, 1.14]],
      round: r99,
      image: thumb("#f1e4cf", "#94632a", '<rect x="12" y="18" width="40" height="30" rx="6"/><circle cx="44" cy="25" r="3" fill="#f1e4cf" stroke="none"/>')
    },
    {
      asin: "B0DEMO1003",
      host: "amazon.co.uk",
      currency: "GBP",
      category: "Computers & Accessories",
      title: "Rechargeable Vertical Ergonomic Mouse, 6 Buttons, Silent Click",
      base: 21.99,
      rank: 2310,
      days: 49,
      target: 18,
      events: [[6, 0.91], [14, 1], [28, 0.82], [33, 1], [41, 0.86]],
      round: r99,
      image: thumb("#e2e4f2", "#3e4a8c", '<ellipse cx="32" cy="34" rx="14" ry="19"/><line x1="32" y1="16" x2="32" y2="28" stroke="#e2e4f2" stroke-width="2"/>')
    },
    {
      asin: "B0DEMO1004",
      host: "amazon.de",
      currency: "EUR",
      category: "K\xFCche, Haushalt & Wohnen",
      title: "Silikon-Backmatte 2er-Set, Halbes Blech, Wiederverwendbar",
      base: 14.99,
      rank: 890,
      days: 44,
      target: 11,
      events: [[10, 0.93], [20, 0.87], [27, 1], [38, 0.8]],
      round: euro,
      image: thumb("#f6dcd5", "#b04a2f", '<rect x="12" y="16" width="40" height="32" rx="4" fill="none" stroke-width="3"/><path d="M20 24h24M20 32h24M20 40h24" stroke-width="2"/>')
    },
    {
      asin: "B0DEMO1005",
      host: "amazon.ca",
      currency: "CAD",
      category: "Tools & Home Improvement",
      title: "LED Desk Lamp with USB-C Charging Port, 5 Colour Modes, Dimmable",
      base: 45.99,
      rank: 6120,
      days: 70,
      target: 39,
      events: [[18, 0.9], [26, 1], [47, 1.08], [60, 0.95]],
      stockout: [33, 38],
      round: r99,
      image: thumb("#efe9c9", "#6f6413", '<path d="M18 50h28M32 50V30l-8-12" fill="none" stroke-width="3"/><path d="M16 16l14-4 4 10z"/>')
    },
    {
      asin: "B0DEMO1006",
      host: "amazon.com",
      currency: "USD",
      category: "Sports & Outdoors",
      title: "Resistance Bands Set, 5 Levels with Door Anchor and Ankle Straps",
      base: 19.49,
      rank: 640,
      days: 35,
      target: 17,
      events: [[8, 1.03], [19, 0.92], [29, 0.85]],
      round: r49,
      image: thumb("#e7dcef", "#6b3c8a", '<path d="M14 40c6-20 30-20 36 0M18 44c6-14 22-14 28 0" fill="none" stroke-width="3"/>')
    },
    {
      asin: "B0DEMO1007",
      host: "amazon.com",
      currency: "USD",
      category: "Home & Kitchen",
      title: "Ceramic Pour-Over Coffee Dripper, Size 02, Matte White",
      base: 22,
      rank: 9900,
      days: 28,
      target: null,
      events: [[15, 1.09]],
      tracked: false,
      round: (n) => Math.round(n),
      image: thumb("#dde3e6", "#3d5560", '<path d="M18 22h28l-8 20H26z"/><rect x="22" y="44" width="20" height="4" rx="2"/>')
    }
  ];
  function buildDemoDB(now = Date.now()) {
    const products = {};
    SPECS.forEach((spec, i) => {
      const rand = rng(1e3 + i * 77);
      const start = now - spec.days * DAY;
      const snapshots = [];
      let rankDrift = 1;
      for (let d = 0; d <= spec.days; d++) {
        const visits = d === spec.days ? 1 : 1 + Math.floor(rand() * 2.2);
        for (let v = 0; v < visits; v++) {
          const t = d === spec.days ? now - (20 + i * 170) * 6e4 : start + d * DAY + (8 + rand() * 13) * HOUR;
          const mult = spec.events.filter(([day]) => day <= d).at(-1)?.[1] ?? 1;
          const out = !!spec.stockout && d >= spec.stockout[0] && d <= spec.stockout[1];
          rankDrift = Math.max(0.35, rankDrift * (1 + (rand() - 0.5) * 0.22) + (1 - rankDrift) * 0.18);
          const rank = Math.round(spec.rank * rankDrift * Math.pow(mult, 3.2) * (out ? 1.9 : 1));
          const avail = out ? "out_of_stock" : rand() < 0.06 ? "low_stock" : "in_stock";
          snapshots.push({ t: Math.round(t), price: out ? null : spec.round(spec.base * mult), bsr: rank, avail });
        }
      }
      snapshots.sort((a, b) => a.t - b.t);
      const key = productKey(spec.host, spec.asin);
      const last = snapshots[snapshots.length - 1];
      const under = spec.target !== null && last.price !== null && last.price <= spec.target;
      products[key] = {
        key,
        asin: spec.asin,
        host: spec.host,
        url: `https://www.${spec.host}/dp/${spec.asin}`,
        title: spec.title,
        image: spec.image,
        currency: spec.currency,
        bsrCategory: spec.category,
        tracked: spec.tracked !== false,
        targetPrice: spec.target,
        alertedAt: under ? last.t : null,
        firstSeen: snapshots[0].t,
        lastSeen: last.t,
        snapshots
      };
    });
    return { version: DB_VERSION, products };
  }

  // pt-mock.ts
  var KEY = "db";
  var db = buildDemoDB();
  var listeners = [];
  var fire = (oldV) => listeners.forEach((l) => l({ [KEY]: { oldValue: oldV, newValue: db } }, "local"));
  var ev = (arr) => ({ addListener: (f) => arr?.push(f), removeListener() {
  } });
  var session = {};
  window.chrome = {
    storage: {
      local: { get: async () => ({ [KEY]: structuredClone(db) }), set: async (o) => {
        const old = db;
        db = o[KEY];
        fire(old);
      } },
      session: { get: async (k) => k in session ? { [k]: session[k] } : {}, remove: async (k) => {
        delete session[k];
      }, set: async (o) => Object.assign(session, o) },
      onChanged: ev(listeners)
    },
    runtime: {
      openOptionsPage() {
        alert("Settings open in a separate extension page in the real extension.");
      },
      onMessage: ev(),
      sendMessage: async (msg) => {
        const old = db;
        db = structuredClone(db);
        const p = db.products?.[msg.key];
        let result = true;
        switch (msg.type) {
          case "getProduct":
            db = old;
            return { product: old.products?.[msg.key] ?? null };
          case "setTracked":
            if (p) p.tracked = msg.tracked;
            result = { product: p ?? null };
            break;
          case "setTarget":
            if (p) {
              p.targetPrice = msg.target;
              p.alertedAt = null;
            }
            result = { product: p ?? null };
            break;
          case "delete":
            delete db.products[msg.key];
            break;
          case "seedDemo":
            db = buildDemoDB();
            break;
          case "clearAll":
            db = { ...buildDemoDB(), products: {} };
            break;
          case "import":
            db = { ...db, products: { ...db.products, ...msg.db.products } };
            result = Object.keys(msg.db.products).length;
            break;
          default:
            db = old;
            return null;
        }
        fire(old);
        return result;
      }
    },
    tabs: { create: ({ url }) => window.open(url, "_blank", "noopener"), query: async () => [] },
    action: { setBadgeText() {
    }, setBadgeBackgroundColor() {
    } }
  };
})();
