/* 農業部「農產品交易行情」→ 時令選菜要的格式。fetch-market.mjs 用。
   來源 https://data.gov.tw/dataset/8066 （政府資料開放授權條款第 1 版，每天更新，單位 元/公斤）
   查詢參數（日期、作物、市場）第一次執行時要對照結果；拿到資料後會再篩一次，參數沒作用也不會混進別的市場。 */
export const SRC = 'https://data.moa.gov.tw/Service/OpenData/FromM/FarmTransData.aspx';
export const MARKET = '台北一';
/* 店裡的叫法 → 行情表的作物名稱 */
export const CROPS = {
  高麗菜: { q: '甘藍', ok: n => /^甘藍/.test(n) && !/紫|芽/.test(n) },
  大白菜: { q: '包心白', ok: n => /^包心白/.test(n) },
  金針菇: { q: '金', ok: n => /^金(針|絲)菇/.test(n) },
  玉米筍: { q: '玉米筍', ok: n => /玉米筍/.test(n) },
  茼蒿: { q: '茼蒿', ok: n => /茼蒿/.test(n) },
  白蘿蔔: { q: '蘿蔔', ok: n => /^蘿蔔/.test(n) && !/紅|櫻桃/.test(n) }
};
const DAY = 864e5;
export const roc = d => `${d.getUTCFullYear() - 1911}.${String(d.getUTCMonth() + 1).padStart(2, '0')}.${String(d.getUTCDate()).padStart(2, '0')}`;
export const unroc = s => { const m = String(s).match(/^(\d{2,3})[./](\d{1,2})[./](\d{1,2})$/); return m ? Date.UTC(+m[1] + 1911, m[2] - 1, +m[3]) : NaN; };
const num = v => { const n = Number(String(v ?? '').replace(/,/g, '')); return Number.isFinite(n) ? n : 0; };
/* 量多的那天、那個品種算得比較重 */
const avg = L => { const w = L.reduce((a, r) => a + r.v, 0); return w ? L.reduce((a, r) => a + r.p * r.v, 0) / w : null; };

/* rows：農業部原始資料。最近 7 天平均跟前 7 天比；其中一段沒有資料就不寫漲跌 */
export function summarize(rows, market = MARKET) {
  const L = rows.map(r => ({ t: unroc(r['交易日期']), n: String(r['作物名稱'] || '').trim(), m: String(r['市場名稱'] || '').trim(), p: num(r['平均價']), v: num(r['交易量']) }))
    .filter(r => r.m === market && r.p > 0 && r.v > 0 && !Number.isNaN(r.t));
  const out = {}; let last = 0;
  for (const [name, c] of Object.entries(CROPS)) L.forEach(r => { if (c.ok(r.n)) last = Math.max(last, r.t); });
  if (!last) return null;
  for (const [name, c] of Object.entries(CROPS)) {
    const x = L.filter(r => c.ok(r.n)), a = avg(x.filter(r => r.t > last - 7 * DAY)), b = avg(x.filter(r => r.t <= last - 7 * DAY && r.t > last - 14 * DAY));
    if (a) out[name] = { p: Math.round(a * 10) / 10, c: b ? Math.round((a / b - 1) * 100) : null };
  }
  const d = new Date(last);
  return { date: `${d.getUTCMonth() + 1}/${d.getUTCDate()}`, market, rows: out };
}

export async function getMarket(get = fetch, now = Date.now()) {
  const end = new Date(now + 8 * 36e5), start = new Date(end - 20 * DAY), all = [];
  for (const c of Object.values(CROPS)) {
    const u = new URL(SRC);
    for (const [k, v] of Object.entries({ IsTransData: '1', UnitId: '037', $top: '2000', $skip: '0', StartDate: roc(start), EndDate: roc(end), Market: MARKET, Crop: c.q })) u.searchParams.set(k, v);
    const r = await get(u.toString());
    if (!r.ok) throw new Error('農業部回應 ' + r.status);
    const j = await r.json();
    if (Array.isArray(j)) all.push(...j);
  }
  return summarize(all);
}
