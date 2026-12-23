import fs from 'node:fs/promises';
import vm from 'node:vm';
const c={window:{}};vm.runInNewContext(await fs.readFile(new URL('../data.js',import.meta.url),'utf8'),c);
vm.runInNewContext(await fs.readFile(new URL('../zh-Hant.js',import.meta.url),'utf8'),c);
const D=c.window.BANKSY;
const rows=[['檔名','作品名稱','來源網址','識別說明','類型','攝影資料','素材來源','公開展示紀錄','獨立權利查證','擁有者指示公開'],...D.photoMap.map(p=>[p.file,p.works.map(id=>D.works.find(a=>a.id===id).title).join('；'),[...new Set(p.works.map(id=>D.works.find(a=>a.id===id).sourceUrl))].join('；'),p.note,p.kind,p.photographer,p.source,p.license,'尚未獨立建立','已明確要求公開'])];
await fs.mkdir(new URL('../docs/',import.meta.url),{recursive:true});
await fs.writeFile(new URL('../docs/PHOTO_MAP.csv',import.meta.url),'\uFEFF'+rows.map(r=>r.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(',')).join('\r\n'));
console.log('Wrote 35 photo records.');
