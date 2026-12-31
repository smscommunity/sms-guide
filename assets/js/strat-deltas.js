const scriptTag = document.currentScript || document.querySelector("script[data-csv]");
const csvUrl = (scriptTag && scriptTag.dataset && scriptTag.dataset.csv || "").trim();
const cacheTtl = 5 * 60 * 1000;

let cachedData = null;
let fetchPromise = null;

function norm(s) {
  return String(s || "").trim().replace(/\s+/g, " ").toLowerCase();
}

function parseCsv(text) {
  const src = String(text || "").replace(/^\uFEFF/, "");
  const grid = [];
  let row = [];
  let field = "";
  let quoted = false;

  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (quoted) {
      if (ch === '"' && src[i + 1] === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        quoted = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      quoted = true;
    } else if (ch === ",") {
      row.push(field);
      field = "";
    } else if (ch === "\r" || ch === "\n") {
      row.push(field);
      grid.push(row);
      row = [];
      field = "";
      if (ch === "\r" && src[i + 1] === "\n") i++;
    } else {
      field += ch;
    }
  }
  if (field || row.length) {
    row.push(field);
    grid.push(row);
  }
  if (grid.length < 2) return { list: [], byId: new Map() };

  const header = grid[0].map(norm);
  const col = (name, fallback) => {
    const idx = header.indexOf(name);
    return idx === -1 ? fallback : idx;
  };
  const wi = col("world", 0);
  const si = col("segment", 1);
  const sti = col("strat", 2);
  const wri = col("wr", 3);
  const idi = header.indexOf("id");

  const list = [];
  const byId = new Map();
  for (let i = 1; i < grid.length; i++) {
    const r = grid[i];
    const world = (r[wi] || "").trim();
    const segment = (r[si] || "").trim();
    const strat = (r[sti] || "").trim();
    const wr = (r[wri] || "").trim();
    const id = idi !== -1 ? norm(r[idi]) : "";
    if (!world && !segment && !strat) continue;
    const item = { id, world, segment, strat, wr, sec: toSeconds(wr) };
    list.push(item);
    if (id) byId.set(id, item);
  }
  return { list, byId };
}

function toSeconds(raw) {
  const s = String(raw || "").trim();
  if (!s) return null;

  const typo = s.match(/^(\d+):(\d{2}):(\d+)$/);
  if (typo) return Number(typo[1]) * 60 + Number(typo[2]) + Number("0." + typo[3]);

  const mins = s.match(/^(\d+):(\d+(?:[.,]\d+)?)$/);
  if (mins) {
    const sec = Number(mins[2].replace(",", "."));
    return isFinite(sec) ? Number(mins[1]) * 60 + sec : null;
  }

  const num = Number(s.replace(",", "."));
  return isFinite(num) ? num : null;
}

function findBaseline(list, ref) {
  if (!ref) return null;
  const nw = norm(ref.world);
  const ns = norm(ref.segment);
  return list.find((r) => norm(r.world) === nw && norm(r.segment) === ns && r.sec !== null) || null;
}

function findFastest(list, ref) {
  if (!ref) return null;
  const nw = norm(ref.world);
  const ns = norm(ref.segment);
  const igt = /\(IGT\)/i.test(ref.segment);
  return list
    .filter((r) => norm(r.world) === nw && norm(r.segment) === ns && r.sec !== null)
    .reduce((best, r) => (!best || (igt ? r.sec > best.sec : r.sec < best.sec) ? r : best), null);
}

function formatDelta(a, b) {
  if (!a || !b) return { text: "?", cls: "", title: "" };
  if (a.sec === null || b.sec === null) return { text: "-", cls: "", title: "" };

  const igt = /\(IGT\)/i.test(a.segment);
  const diff = igt ? b.sec - a.sec : a.sec - b.sec;
  const title = `${a.strat} (${a.wr}) vs ${b.strat} (${b.wr})`;

  if (Math.abs(diff) < 0.0005) return { text: "0.000", cls: "", title };
  if (diff < 0) return { text: "-" + Math.abs(diff).toFixed(3), cls: "strat-delta-faster", title };
  return { text: "+" + Math.abs(diff).toFixed(3), cls: "strat-delta-slower", title };
}

function hydrate(root, data) {
  const scope = root && root.querySelectorAll ? root : document;
  for (const el of scope.querySelectorAll(".strat-delta[data-a]")) {
    const a = data.byId.get(norm(el.dataset.a));
    const bRaw = norm(el.dataset.b);
    const b = !bRaw
      ? findBaseline(data.list, a)
      : bRaw === "fastest"
        ? findFastest(data.list, a)
        : data.byId.get(bRaw);
    const res = formatDelta(a, b);
    el.textContent = res.text;
    el.classList.remove("strat-delta-faster", "strat-delta-slower");
    if (res.cls) el.classList.add(res.cls);
    if (res.title) el.title = res.title;
  }
}

async function loadData() {
  if (cachedData) return cachedData;

  const key = "strat-deltas:" + csvUrl;
  try {
    const saved = JSON.parse(sessionStorage.getItem(key) || "null");
    if (
      saved &&
      Array.isArray(saved.list) &&
      saved.list.length &&
      saved.list[0].id &&
      Date.now() - saved.ts < cacheTtl
    ) {
      const byId = new Map();
      for (const item of saved.list) {
        if (item.id) byId.set(item.id, item);
      }
      cachedData = { list: saved.list, byId };
      return cachedData;
    }
  } catch (_) {}

  if (!fetchPromise) {
    fetchPromise = fetch(csvUrl)
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status));
        return res.text();
      })
      .then((text) => {
        cachedData = parseCsv(text);
        try {
          sessionStorage.setItem(key, JSON.stringify({ ts: Date.now(), list: cachedData.list }));
        } catch (_) {}
        return cachedData;
      })
      .finally(() => {
        fetchPromise = null;
      });
  }

  return fetchPromise;
}

async function renderDeltas(root) {
  if (!csvUrl) return;
  const scope = root && root.querySelectorAll ? root : document;
  if (!scope.querySelectorAll(".strat-delta[data-a]").length) return;

  try {
    const data = cachedData || (await loadData());
    hydrate(scope, data);
  } catch (_) {}
}

window.renderStratDeltas = renderDeltas;
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => renderDeltas(document));
} else {
  renderDeltas(document);
}
