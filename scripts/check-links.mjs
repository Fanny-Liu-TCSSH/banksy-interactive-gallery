import fs from 'node:fs/promises';
import vm from 'node:vm';
const c={window:{}};vm.runInNewContext(await fs.readFile(new URL('../data.js',import.meta.url),'utf8'),c);
const queue=Object.entries(c.window.BANKSY.sources),result=[];
async function worker(){while(queue.length){const [id,s]=queue.shift();try{const r=await fetch(s.url,{method:'HEAD',redirect:'follow',signal:AbortSignal.timeout(12000)});result.push({id,url:s.url,status:r.status,finalUrl:r.url})}catch(e){result.push({id,url:s.url,status:'network / automated access unavailable',reason:e.cause?.code||e.name})}}}
await Promise.all([worker(),worker(),worker(),worker()]);
await fs.mkdir(new URL('../review/',import.meta.url),{recursive:true});
await fs.writeFile(new URL('../review/source-link-audit.json',import.meta.url),JSON.stringify(result,null,2));
console.log(JSON.stringify({total:result.length,ok:result.filter(x=>x.status>=200&&x.status<400).length,notFound:result.filter(x=>x.status===404),restrictedOrUnavailable:result.filter(x=>!(x.status>=200&&x.status<400)&&x.status!==404).map(x=>({id:x.id,status:x.status}))},null,2));
