// 3Dのお部屋の部品を作り直す：このフォルダで npm ci → node build.mjs。できた app/room3d/room3d.js もいっしょにコミットする
// いまは NEXT_TEST の間なので、新しい版は next.js / own-next.js に出す（room3d.js / own.js は、ほかの人が使う今までの版。全員に出す時は1つに戻す）
// （アプリ全体の生成 scripts/build.mjs は、できあがったファイルを使うだけで、外の部品は取りに行かない）
import {build} from 'esbuild';import {copyFile} from 'node:fs/promises';import {fileURLToPath} from 'node:url';import path from 'node:path';
const here=path.dirname(fileURLToPath(import.meta.url)),out=path.join(here,'..','app','room3d');
await build({entryPoints:[path.join(here,'src','main.js')],bundle:true,minify:true,format:'iife',globalName:'Room3D',charset:'utf8',legalComments:'inline',target:['es2020','safari15'],outfile:path.join(out,'next.js')});
// 自分で作った3Dを読む部品（src/own.js）。その画面をひらいた時だけ読みこむ
await build({entryPoints:[path.join(here,'src','own.js')],bundle:true,minify:true,format:'iife',globalName:'Own3D',charset:'utf8',target:['es2020','safari15'],outfile:path.join(out,'own-next.js')});
await copyFile(path.join(here,'node_modules','meshoptimizer','LICENSE.md'),path.join(out,'LICENSE-meshoptimizer.txt'));
await copyFile(path.join(here,'node_modules','three','LICENSE'),path.join(out,'LICENSE-three.txt'));
