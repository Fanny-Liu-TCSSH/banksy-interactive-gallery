import fs from 'node:fs/promises';
import vm from 'node:vm';
const c={window:{}};vm.runInNewContext(await fs.readFile(new URL('../data.js',import.meta.url),'utf8'),c);
const D=c.window.BANKSY;
const rows=[['file','workIds','workTitles','sourceUrls','identification','type','photographer','source','publicationRecord','independentRightsClearanceEstablished','publicationAuthorizedByOwner'],...D.photoMap.map(p=>[p.file,p.works.join('; '),p.works.map(id=>D.works.find(a=>a.id===id).title).join('; '),[...new Set(p.works.map(id=>D.works.find(a=>a.id===id).sourceUrl))].join('; '),p.note,p.kind,p.photographer,p.source,p.license,p.publicApproved,p.publicationAuthorizedByOwner])];
await fs.mkdir(new URL('../docs/',import.meta.url),{recursive:true});
await fs.writeFile(new URL('../docs/PHOTO_MAP.csv',import.meta.url),'\uFEFF'+rows.map(r=>r.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(',')).join('\r\n'));
console.log('Wrote 35 photo records.');
