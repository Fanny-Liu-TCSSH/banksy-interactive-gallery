import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),repo='Fanny-Liu-TCSSH/banksy-interactive-gallery';
const expected=execFileSync('git',['rev-parse','HEAD'],{cwd:path.join(root,'.publish'),encoding:'utf8',windowsHide:true}).trim();
let result;
for(let i=0;i<24;i++){const build=JSON.parse(execFileSync('gh',['api',`repos/${repo}/pages/builds/latest`],{encoding:'utf8',windowsHide:true}));if(build.status==='errored')throw Error(build.error?.message||'Pages build failed');if(build.status==='built'&&build.commit===expected){const url='https://fanny-liu-tcssh.github.io/banksy-interactive-gallery/release-manifest.json?v='+expected;const r=await fetch(url);const manifest=await r.json();if(r.ok&&manifest.imageCount===52&&manifest.language==='zh-Hant'){result={status:'built',commit:expected,releaseStatus:r.status,language:manifest.language,publicPhotographs:52,latestReleasePublished:true};break}}console.log('Waiting for the Chinese gallery deployment…');await new Promise(r=>setTimeout(r,5000))}
if(!result)throw Error('Latest deployment not confirmed yet');await fs.writeFile(path.join(root,'review','deployment-status.json'),JSON.stringify(result,null,2));console.log(JSON.stringify(result,null,2));
