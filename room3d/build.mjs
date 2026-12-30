// 3Dのお部屋の部品を作り直す：このフォルダで npm ci → node build.mjs。できた app/room3d/room3d.js もいっしょにコミットする
// （アプリ全体の生成 scripts/build.mjs は、できあがったファイルを使うだけで、外の部品は取りに行かない）
import {build} from 'esbuild';import {copyFile} from 'node:fs/promises';import {fileURLToPath} from 'node:url';import path from 'node:path';
const here=path.dirname(fileURLToPath(import.meta.url)),out=path.join(here,'..','app','room3d');
await build({entryPoints:[path.join(here,'src','main.js')],bundle:true,minify:true,format:'iife',globalName:'Room3D',charset:'utf8',legalComments:'inline',target:['es2020','safari15'],outfile:path.join(out,'room3d.js')});
await copyFile(path.join(here,'node_modules','three','LICENSE'),path.join(out,'LICENSE-three.txt'));
