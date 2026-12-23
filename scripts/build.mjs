import fs from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const target=path.join(root,'_site');
await fs.mkdir(target,{recursive:true});
// Fail closed: only these reviewed text files are eligible for public export.
// This is intentionally not a recursive copy of the project or its images folder.
const allowed=['index.html','styles.css','data.js','app.js','README.md','package.json','.gitignore','scripts/build.mjs','scripts/serve.mjs','scripts/prepare-local.ps1','scripts/inventory.mjs','scripts/check-links.mjs','scripts/audit-local.mjs','scripts/stage-publish.mjs','tests/data.test.mjs','tests/browser.mjs','docs/PHOTO_MAP.csv','docs/IMAGE_RIGHTS.md','docs/RESEARCH.md','docs/DEPLOYMENT.md','docs/TEACHER_GUIDE.md','docs/TEST_REPORT.md'];
const context={window:{}};vm.runInNewContext(await fs.readFile(path.join(root,'data.js'),'utf8'),context);
const D=context.window.BANKSY;
if(D.photoMap.some(x=>x.publicApproved))throw Error('Public images require a separately reviewed asset pipeline; this release contains no cleared images.');
for(const name of allowed){await fs.mkdir(path.dirname(path.join(target,name)),{recursive:true});await fs.copyFile(path.join(root,name),path.join(target,name))}
await fs.writeFile(path.join(target,'local-assets.js'),'/* Public edition: teacher photographs are never bundled. */\nwindow.BANKSY_LOCAL = {};\n');
await fs.writeFile(path.join(target,'.nojekyll'),'');
const manifest={edition:'public',artworkImages:0,teacherImages:0,unapprovedImages:0,files:[...allowed,'local-assets.js','.nojekyll','release-manifest.json']};
await fs.writeFile(path.join(target,'release-manifest.json'),JSON.stringify(manifest,null,2)+'\n');
async function list(dir){const found=[];for(const e of await fs.readdir(dir,{withFileTypes:true})){const f=path.join(dir,e.name);if(e.isDirectory())found.push(...await list(f));else found.push(path.relative(target,f).replaceAll('\\','/'))}return found}
const actual=await list(target),unexpected=actual.filter(x=>!manifest.files.includes(x));
if(unexpected.length)throw Error('Unexpected files in public export: '+unexpected.join(', ')+'. Review them before publishing.');
console.log(`Public export ready: ${actual.length} allowlisted files; zero photographs. ${target}`);
