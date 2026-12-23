import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const source=path.join(root,'_site'),dest=path.join(root,'.publish');
const manifest=JSON.parse(await fs.readFile(path.join(source,'release-manifest.json'),'utf8'));
if(manifest.teacherImages||manifest.unapprovedImages||manifest.artworkImages)throw Error('Public export contains images.');
await fs.mkdir(dest,{recursive:true});
for(const file of manifest.files){if(/\.(jpg|png|jpeg|webp|svg)$/i.test(file))throw Error('Image file blocked');await fs.mkdir(path.dirname(path.join(dest,file)),{recursive:true});await fs.copyFile(path.join(source,file),path.join(dest,file))}
console.log('Staged '+manifest.files.length+' reviewed public files in .publish. No photographs copied.');
