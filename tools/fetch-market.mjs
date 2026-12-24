/* 抓農業部批發行情，寫成 app/market.json。用法：node tools/fetch-market.mjs 輸出檔 */
import { writeFileSync } from 'node:fs';
import { getMarket } from './market-core.mjs';
const out = process.argv[2] || 'app/market.json';
/* 對方忙線或連線逾時就等一下再試，最多 4 次 */
const get = async u => {
  for (let i = 1; ; i++) {
    try { return await fetch(u, { signal: AbortSignal.timeout(30000) }); }
    catch (e) { console.error(`第 ${i} 次連不上：${e.cause?.code || e.name}`); if (i === 4) throw e; await new Promise(r => setTimeout(r, i * 15000)); }
  }
};
const x = await getMarket(get);
if (!x || !Object.keys(x.rows).length) { console.error('沒有抓到這幾樣菜，不寫檔'); process.exit(1); }
writeFileSync(out, JSON.stringify({ mode: 'live', fetched: new Date().toISOString(), ...x }, null, 1));
console.log(JSON.stringify(x, null, 1));
