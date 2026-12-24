import {chromium,expect} from '@playwright/test';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const repo='Fanny-Liu-TCSSH/banksy-interactive-gallery';
const gh=args=>JSON.parse(execFileSync('gh',args,{encoding:'utf8',windowsHide:true}));
const settings=gh(['api',`repos/${repo}/pages`]),base=settings.html_url;
const expected=execFileSync('git',['rev-parse','HEAD'],{cwd:path.join(root,'.publish'),encoding:'utf8',windowsHide:true}).trim();
const fresh=base+'?v='+expected;
let ready=false;
for(let i=0;i<24;i++){try{const r=await fetch(fresh,{signal:AbortSignal.timeout(12000)});if(r.ok&&(await r.text()).includes('photo-captions.js?v=photo-captions-2')){ready=true;break}console.log('Pages is building; HTTP '+r.status)}catch{console.log('Waiting for Pages response…')}await new Promise(r=>setTimeout(r,5000))}
if(!ready)throw Error('Pages did not become ready within this check.');
const manifest=await(await fetch(new URL('release-manifest.json?v='+expected,base))).json();expect(manifest.imageCount).toBe(52);expect(manifest.unauthorizedImages).toBe(0);expect(manifest.language).toBe('zh-Hant');
const files=gh(['api',`repos/${repo}/git/trees/main?recursive=1`]).tree.filter(x=>x.type==='blob').map(x=>x.path);
expect(files.filter(x=>/^images\/exhibition\/[a-z0-9-]+\.jpg$/.test(x)).length).toBe(52);expect(files.some(x=>/^(images\/local|review|Banksy|\.publish)\//.test(x))).toBe(false);
const assets=[];for(const file of ['styles.css','data.js','zh-Hant.js','photo-captions.js','app.js','public-assets.js','local-assets.js','docs/PHOTO_MAP.csv','docs/TEST_REPORT.md']){const r=await fetch(new URL(file+'?v='+expected,base));expect(r.status,file).toBe(200);const t=await r.text();if(file==='local-assets.js')expect(t).toMatch(/BANKSY_LOCAL = \{\}/);assets.push({file,status:r.status})}
const queue=Object.entries(manifest.imageHashes),photoResponses=[];async function checkPhoto(){while(queue.length){const [file,hash]=queue.shift(),r=await fetch(new URL(file,base));expect(r.status,file).toBe(200);const bytes=Buffer.from(await r.arrayBuffer());expect(createHash('sha256').update(bytes).digest('hex'),file).toBe(hash);photoResponses.push({file,status:r.status})}}await Promise.all([checkPhoto(),checkPhoto(),checkPhoto(),checkPhoto()]);
const browser=await chromium.launch({headless:true,channel:process.env.PLAYWRIGHT_CHANNEL||'msedge'});
const page=await browser.newPage({viewport:{width:1440,height:1000}}),errors=[],posts=[];
page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(r.method()==='POST')posts.push(r.url())});
try{await page.goto(fresh);await page.waitForSelector('main h1');await expect.poll(()=>page.locator('.hero-art img').evaluate(e=>e.naturalWidth)).toBeGreaterThan(1000);expect(await page.locator('main img').count()).toBeGreaterThan(20);await expect(page.locator('#import-photos')).not.toBeVisible();await page.screenshot({path:path.join(root,'review','public-live.png')});
  expect(await page.locator('html').getAttribute('lang')).toBe('zh-Hant');await expect(page.locator('main h1')).toHaveText('藝術，還是破壞？');await expect(page.locator('#nav')).toContainText('作品展示牆');await expect(page.locator('#nav')).toContainText('資料來源');expect(await page.evaluate(()=>window.BANKSY.language)).toBe('zh-Hant');await expect(page.locator('.hero-art img')).toHaveAttribute('src','images/exhibition/18-2.jpg');await expect(page.locator('.hero-art .photo-caption')).toContainText('花束取代武器');
  const counts=await page.evaluate(()=>({records:window.BANKSY.works.length,animals:window.BANKSY.works.filter(x=>x.animal).length,stories:window.BANKSY.stories.length,timeline:window.BANKSY.timeline.length}));expect(counts.animals).toBe(9);expect(counts.stories).toBe(5);
  await page.locator('#teacher').click();await page.locator('#fullscreen').click();await expect.poll(()=>page.evaluate(()=>!!document.fullscreenElement)).toBe(true);await page.evaluate(()=>document.exitFullscreen());await page.locator('[data-stage="2"]').first().click();await expect(page.locator('.stage-body')).toContainText('2003');await page.locator('#close-art').click();
  expect(await page.locator('.hero-art img').getAttribute('src')).toBe('images/exhibition/18-2.jpg');expect(posts).toEqual([]);
  const mobile=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});mobile.on('pageerror',e=>errors.push(e.message));await mobile.goto(fresh);await expect.poll(()=>mobile.locator('.hero-art img').evaluate(e=>e.naturalWidth)).toBeGreaterThan(1000);expect(await mobile.locator('.hero-art').evaluate(e=>e.getBoundingClientRect().top<innerHeight)).toBe(true);expect(await mobile.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);await mobile.screenshot({path:path.join(root,'review','public-live-mobile.png')});expect(errors).toEqual([]);
  const result={url:base,commit:expected,language:'zh-Hant',artworkNamesPreserved:true,repository:'https://github.com/'+repo,source:settings.source,counts,publicFiles:files.length,photosInRepository:52,photosVerified:photoResponses.length,assets,automaticPhotos:true,manualFileSelection:false,desktopAndMobile:true,fullscreen:true,errors};await fs.writeFile(path.join(root,'review','live-results.json'),JSON.stringify(result,null,2));console.log(JSON.stringify(result,null,2));
}finally{await browser.close()}
