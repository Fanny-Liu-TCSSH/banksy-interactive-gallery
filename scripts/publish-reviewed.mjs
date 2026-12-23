// Publish only the images listed in the owner-authorised photo manifest.
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync,spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const dir=path.join(root,'.publish');
const manifest=JSON.parse(await fs.readFile(path.join(dir,'release-manifest.json'),'utf8'));
if(manifest.unauthorizedImages!==0||manifest.imageCount!==34||!manifest.publicationAuthorization?.instruction)throw Error('Photo publication record missing.');
for(const [name,hash] of Object.entries(manifest.imageHashes)){const bytes=await fs.readFile(path.join(dir,name));if(createHash('sha256').update(bytes).digest('hex')!==hash)throw Error('Unreviewed photo change: '+name)}
const allowed=new Set(manifest.files);
async function scan(folder){for(const f of await fs.readdir(folder,{withFileTypes:true})){if(f.name==='.git')continue;const full=path.join(folder,f.name);if(f.isDirectory())await scan(full);else if(!allowed.has(path.relative(dir,full).replaceAll('\\','/')))throw Error('Unreviewed file in publication directory: '+full)}}await scan(dir);
if(!/BANKSY_LOCAL = \{\}/.test(await fs.readFile(path.join(dir,'local-assets.js'),'utf8')))throw Error('Private manifest blocked.');
const run=(cmd,args)=>execFileSync(cmd,args,{cwd:dir,encoding:'utf8',windowsHide:true,stdio:['ignore','pipe','pipe']}).trim();
const optional=(cmd,args)=>spawnSync(cmd,args,{cwd:dir,encoding:'utf8',windowsHide:true});
const account=JSON.parse(run('gh',['api','user']));
if(account.login!=='Fanny-Liu-TCSSH')throw Error('Unexpected account; review publication target.');
const repository=account.login+'/banksy-interactive-gallery';
let hasGit=true;try{await fs.stat(path.join(dir,'.git'))}catch{hasGit=false}
if(!hasGit){const existing=optional('gh',['repo','view',repository,'--json','name,url']);if(existing.status===0)throw Error('Repository already exists. Confirm ownership and project match before publishing.');run('git',['init','-b','main']);run('git',['config','user.name',account.name||account.login]);run('git',['config','user.email',`${account.id}+${account.login}@users.noreply.github.com`])}
run('git',['add','--','.']);run('git',['add','-f','--','local-assets.js']);
const staged=run('git',['diff','--cached','--name-only']);
for(const name of staged.split('\n').filter(Boolean))if(!allowed.has(name))throw Error('Unreviewed staged file: '+name);
if(staged)run('git',['commit','-m',hasGit?'Translate gallery interface and teaching content into Traditional Chinese':'Build Banksy learning gallery with owner-authorised photographs']);
if(!hasGit){run('gh',['repo','create',repository,'--public','--description','Independent B1-B2 Banksy teaching gallery with exhibition photographs.','--source','.','--remote','origin','--push'])}else run('git',['push','origin','main']);
let pages=optional('gh',['api',`repos/${repository}/pages`]);
if(pages.status!==0)pages={stdout:run('gh',['api','--method','POST',`repos/${repository}/pages`,'-f','source[branch]=main','-f','source[path]=/']),status:0};
const p=JSON.parse(pages.stdout);
console.log(JSON.stringify({repository:'https://github.com/'+repository,pages:p.html_url,status:p.status,source:p.source,commit:run('git',['rev-parse','HEAD']),reviewedFiles:manifest.files.length,photos:manifest.imageCount},null,2));
