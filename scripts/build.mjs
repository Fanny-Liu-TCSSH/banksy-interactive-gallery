import fs from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),target=path.join(root,'_site');
await fs.mkdir(target,{recursive:true});
const allowed=['index.html','styles.css','data.js','zh-Hant.js','photo-captions.js','app.js','public-assets.js','public-image-records.json','README.md','package.json','.gitignore','scripts/build.mjs','scripts/serve.mjs','scripts/prepare-local.ps1','scripts/prepare-public-photos.mjs','scripts/inventory.mjs','scripts/check-links.mjs','scripts/audit-local.mjs','scripts/stage-publish.mjs','scripts/publish-reviewed.mjs','tests/data.test.mjs','tests/browser.mjs','tests/live.mjs','tests/deployment-status.mjs','docs/PHOTO_MAP.csv','docs/IMAGE_RIGHTS.md','docs/RESEARCH.md','docs/DEPLOYMENT.md','docs/TEACHER_GUIDE.md','docs/TEST_REPORT.md'];
const context={window:{}};vm.runInNewContext(await fs.readFile(path.join(root,'data.js'),'utf8'),context);
const D=context.window.BANKSY,catalog=JSON.parse(await fs.readFile(path.join(root,'public-image-records.json'),'utf8'));
vm.runInNewContext(await fs.readFile(path.join(root,'zh-Hant.js'),'utf8'),context);
vm.runInNewContext(await fs.readFile(path.join(root,'photo-captions.js'),'utf8'),context);
if(catalog.records.length!==52||!catalog.authorization.instruction)throw Error('Missing publication instruction or expected photo inventory.');
const photos=[],imageHashes={};
for(const record of catalog.records){if(record.publicationAuthorizedByOwner!==true)throw Error('Photo has no owner publication instruction: '+record.file);if(!D.photoMap.some(p=>p.file===record.file&&p.kind!=='Duplicate'))throw Error('Unknown photo: '+record.file);if(!/^images\/exhibition\/[a-z0-9-]+\.jpg$/.test(record.path)||record.path.endsWith('/21.jpg'))throw Error('Unexpected photo path');const bytes=await fs.readFile(path.join(root,record.path));const hash=createHash('sha256').update(bytes).digest('hex');if(hash!==record.sha256||bytes.length!==record.bytes||bytes[0]!==255||bytes[1]!==216)throw Error('Photo verification failed: '+record.file);photos.push(record.path);imageHashes[record.path]=hash;}
if(new Set(photos).size!==52)throw Error('Duplicate publication paths.');
for(const name of [...allowed,...photos]){await fs.mkdir(path.dirname(path.join(target,name)),{recursive:true});await fs.copyFile(path.join(root,name),path.join(target,name))}
await fs.writeFile(path.join(target,'data.js'),'/* 繁體中文作品與教學資料；作品名稱保留原文。 */\nwindow.BANKSY = '+JSON.stringify(D,null,2)+';\n');
await fs.writeFile(path.join(target,'local-assets.js'),'/* Public photographs are in public-assets.js. No teacher computer paths are bundled. */\nwindow.BANKSY_LOCAL = {};\n');
await fs.writeFile(path.join(target,'.nojekyll'),'');
const manifest={edition:'public-with-photographs',version:'2026-12-24-photo-captions',language:'zh-Hant',imageCount:photos.length,teacherImages:photos.length,unauthorizedImages:0,originalCameraFilesPublished:false,publicationAuthorization:catalog.authorization,photoRecords:'public-image-records.json',imageHashes,files:[...allowed,...photos,'local-assets.js','.nojekyll','release-manifest.json']};
await fs.writeFile(path.join(target,'release-manifest.json'),JSON.stringify(manifest,null,2)+'\n');
async function list(dir){const found=[];for(const e of await fs.readdir(dir,{withFileTypes:true})){const f=path.join(dir,e.name);if(e.isDirectory())found.push(...await list(f));else found.push(path.relative(target,f).replaceAll('\\','/'))}return found}
const actual=await list(target),unexpected=actual.filter(x=>!manifest.files.includes(x));
if(unexpected.length)throw Error('Unexpected public files: '+unexpected.join(', '));
console.log(`Public export ready: ${photos.length} owner-authorised exhibition photographs, ${actual.length} files. No original camera files or local paths. ${target}`);
