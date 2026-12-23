import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
function dimensions(b){let i=2;while(i<b.length){if(b[i]!==255){i++;continue}const m=b[i+1];if([0xc0,0xc1,0xc2,0xc3,0xc5,0xc6,0xc7,0xc9,0xca,0xcb,0xcd,0xce,0xcf].includes(m))return {height:b.readUInt16BE(i+5),width:b.readUInt16BE(i+7)};if(m===0xd8||m===0xd9){i+=2;continue}i+=2+b.readUInt16BE(i+2)}throw Error('No JPEG dimensions')}
const folder=new URL('../images/local/',import.meta.url),files=(await fs.readdir(folder)).filter(f=>f.endsWith('.jpg')),result=[];
assert.equal(files.length,34);
for(const file of files){const b=await fs.readFile(new URL(file,folder)),d=dimensions(b),s=dimensions(await fs.readFile(new URL('../../Banksy/'+file,import.meta.url)));assert(Math.min(d.width,d.height)>500,file);assert.equal(Math.max(d.width,d.height),2000,file);const r=d.width/d.height,q=s.width/s.height;assert(Math.min(Math.abs(r-q),Math.abs(r-1/q))<.003,file+' proportions');result.push({file,...d,bytes:b.length})}
await fs.mkdir(new URL('../review/',import.meta.url),{recursive:true});await fs.writeFile(new URL('../review/local-image-audit.json',import.meta.url),JSON.stringify(result,null,2));
console.log('PASS 34 unique JPEG photographs: full-frame proportions preserved, longest edge 2000px; none are 1px or empty.');
