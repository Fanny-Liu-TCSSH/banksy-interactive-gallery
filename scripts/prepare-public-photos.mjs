import fs from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const context={window:{}};vm.runInNewContext(await fs.readFile(path.join(root,'data.js'),'utf8'),context);
const D=context.window.BANKSY;
const authorization={date:'2026-12-23',scope:'Public display of the supplied exhibition photographs on the project GitHub repository and GitHub Pages teaching gallery',instruction:'我要 GitHub Pages 公開網站打開就能直接看到 Banksy 作品照片，不是只有本機版，也不要手動載入照片。請直接修改並重新部署。',authorizedBy:'Project owner / teacher',rightsNote:'Publication was explicitly requested by the project owner. This records the owner’s instruction; it is not a Creative Commons licence or independent verification of every underlying artwork or photographer right. Copyrights remain with their respective owners.'};
const records=[];
await fs.mkdir(path.join(root,'images','exhibition'),{recursive:true});
for(const photo of D.photoMap){if(photo.kind==='Duplicate')continue;const source=path.join(root,'images','local',photo.file),target='images/exhibition/'+photo.file;const data=await fs.readFile(source);if(data.length<10000)throw Error('Invalid photograph '+photo.file);await fs.copyFile(source,path.join(root,target));records.push({file:photo.file,path:target,sha256:createHash('sha256').update(data).digest('hex'),bytes:data.length,workIds:photo.works,workTitles:photo.works.map(id=>D.works.find(a=>a.id===id).title),source:'Teacher-supplied exhibition photograph: Banksy/'+photo.file,photographer:'Teacher supplied; photographer name not separately provided',publicationAuthorizedByOwner:true,independentRightsClearance:'Not independently established; no third-party licence is asserted',artworkStatus:photo.kind,transform:'Full frame, camera orientation corrected, proportional reduction to 2000px longest edge; no crop, filter or redraw'});}
if(records.length!==34)throw Error('Expected exactly 34 unique teacher photographs.');
const catalog={version:'2026-12-23-public-photos',authorization,records};
await fs.writeFile(path.join(root,'public-image-records.json'),JSON.stringify(catalog,null,2)+'\n');
const images=Object.fromEntries(records.map(p=>[p.file,p.path]));images['21.jpg']=images['19.jpg'];
const script=`/* Owner-authorised exhibition photographs. See public-image-records.json for source and rights records. */\nwindow.BANKSY_PUBLIC = ${JSON.stringify({version:catalog.version,images,authorization,records},null,2)};\nfor (const photo of window.BANKSY.photoMap) { const src = window.BANKSY_PUBLIC.images[photo.file]; if (src) { photo.publicImage = src; photo.publicationAuthorizedByOwner = true; photo.publicationScope = window.BANKSY_PUBLIC.authorization.scope; } }\nfor (const work of window.BANKSY.works) { const file = work.files.find(name => window.BANKSY_PUBLIC.images[name]); if (file) { work.image = window.BANKSY_PUBLIC.images[file]; work.publicationAuthorizedByOwner = true; work.imageCredit = 'Teacher-supplied exhibition photograph (' + file + '). Copyrights remain with their respective owners.'; work.license = 'Published for this independent teaching gallery on the project owner’s explicit instruction. No Creative Commons licence or official Banksy endorsement is claimed. See Sources for the publication record.'; } }\n`;
await fs.writeFile(path.join(root,'public-assets.js'),script);
console.log('Prepared 34 unique public exhibition photographs, with file hashes and explicit owner-publication records.');
