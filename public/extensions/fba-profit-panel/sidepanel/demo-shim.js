// Live web demo: stands in for chrome.* with sample product data.
(() => {
  const DEMOS = {"us":{"product":{"asin":"B0DEMO1234","url":"https://www.amazon.com/dp/B0DEMO1234","marketplace":"US","title":"Northfield Stackable Glass Storage Jars, Set of 6 with Bamboo Lids, 24 oz","imageUrl":null,"price":{"amount":34.99,"currency":"USD"},"salesRanks":[{"rank":2417,"category":"Home & Kitchen"},{"rank":14,"category":"Kitchen Canisters"},{"rank":31,"category":"Food Storage Jars"}],"category":"Home & Kitchen","dimensions":{"lengthIn":12.6,"widthIn":9.1,"heightIn":6.3},"weightLb":4.2,"rating":4.6,"reviewCount":3481},"url":"https://www.amazon.com/dp/B0DEMO1234"},"de":{"product":{"asin":"3DEMO00042","url":"https://www.amazon.de/gp/product/3DEMO00042","marketplace":"DE","title":"Das kleine Handbuch für Online-Händler: Taschenbuch","imageUrl":null,"price":{"amount":18.99,"currency":"EUR"},"salesRanks":[{"rank":5832,"category":"Bücher"},{"rank":12,"category":"E-Commerce"},{"rank":47,"category":"Unternehmensgründung"}],"category":"Bücher","dimensions":null,"weightLb":null,"rating":4.3,"reviewCount":1127},"url":"https://www.amazon.de/gp/product/3DEMO00042"}};
  const q = new URLSearchParams(location.search);
  const d = DEMOS[q.get('p')] || DEMOS.us;
  const ev = () => ({ addListener() {}, removeListener() {} });
  const mem = (store) => ({ get: async (k) => (k == null ? { ...store } : typeof k === 'string' ? (k in store ? { [k]: store[k] } : {}) : Object.fromEntries((Array.isArray(k) ? k : Object.keys(k)).filter((x) => x in store).map((x) => [x, store[x]]))), set: async (o) => { Object.assign(store, o); } });
  const local = {}, sync = { settings: q.get('p') === 'de' ? { vatRegistered: true } : {} };
  const tab = { id: 1, windowId: 1, url: d.url, status: 'complete' };
  window.chrome = {
    tabs: { query: async () => [tab], get: async () => tab, sendMessage: async () => d.product, onActivated: ev(), onUpdated: ev() },
    windows: { getCurrent: async () => ({ id: 1 }) },
    runtime: { onMessage: ev(), openOptionsPage() { alert('In the extension this opens the settings page (marketplace, default costs, ROI and profit targets, VAT).'); } },
    storage: { local: mem(local), sync: mem(sync), onChanged: ev() },
    scripting: { executeScript: async () => [] },
  };
})();
