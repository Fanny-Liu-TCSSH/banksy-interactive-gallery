import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const source=path.join(root,'_site'),dest=path.join(root,'.publish');
const manifest=JSON.parse(await fs.readFile(path.join(source,'release-manifest.json'),'utf8'));
if(manifest.unauthorizedImages!==0||manifest.imageCount!==34||Object.keys(manifest.imageHashes).length!==34)throw Error('Public photo manifest failed verification.');
await fs.mkdir(dest,{recursive:true});
for(const file of manifest.files){if(/\.(jpg|png|jpeg|webp|svg)$/i.test(file)){if(!manifest.imageHashes[file])throw Error('Unlisted image blocked: '+file);const bytes=await fs.readFile(path.join(source,file));if(createHash('sha256').update(bytes).digest('hex')!==manifest.imageHashes[file])throw Error('Image hash mismatch: '+file)}await fs.mkdir(path.dirname(path.join(dest,file)),{recursive:true});await fs.copyFile(path.join(source,file),path.join(dest,file))}
console.log('Staged '+manifest.files.length+' reviewed files including '+manifest.imageCount+' exhibition photographs.');
