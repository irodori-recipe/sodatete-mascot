// キッチンの材料とレシピ。絵はぜんぶ、ここに書いた図形だけで描く（64×64の中。線の色と太さは kitchen.js でつける）
// 味は [甘い, すっぱい, しょっぱい, からい, ほろ苦い]
window.KT_KIND=[['drink','ドリンク'],['sweet','スイーツ'],['meal','ごはん']];
// 土台 {番号:[種類, 名前, 料理の名前のおわり, 器, 色, 味]}
window.KT_BASE={
 soda:['drink','ソーダ','ソーダ','glass','#8fdcc0',[1,0,0,0,0]],milk:['drink','ミルク','ミルク','glass','#fdf6ea',[1,0,0,0,0]],tea:['drink','紅茶','ティー','cup','#c9763a',[0,0,0,0,2]],matcha:['drink','抹茶ラテ','抹茶ラテ','cup','#a9c77c',[1,0,0,0,3]],cocoa:['drink','ココア','ココア','cup','#8a5a40',[1,0,0,0,2]],
 pancake:['sweet','ホットケーキ','ホットケーキ','stack','#e9b063',[2,0,0,0,0]],sponge:['sweet','ケーキ','ケーキ','cake','#fff3df',[2,0,0,0,0]],pudding:['sweet','プリン','プリン','pudding','#ffd877',[2,0,0,0,1]],parfait:['sweet','パフェ','パフェ','parfait','#fff0dc',[2,0,0,0,0]],mochi:['sweet','おもち','おもち','mochi','#fffaf0',[1,0,0,0,0]],
 rice:['meal','ごはん','ごはん','bowl','#ffffff',[0,0,0,0,0]],bread:['meal','食パン','トースト','toast','#f3cf96',[1,0,0,0,0]],udon:['meal','うどん','うどん','noodle','#fff6e2',[0,0,1,0,0]],pasta:['meal','スパゲッティ','スパゲッティ','pasta','#ffe08a',[0,0,1,0,0]],pizza:['meal','ピザ','ピザ','pizza','#f2c27a',[0,0,1,0,0]]};
// 材料 {番号:[棚, 名前, 色, [ドリンク,スイーツ,ごはん との相性], 味, ことば, 絵]}
window.KT_ING={
 ichigo:['a','いちご','#f0525f',[2,3,-1],[2,1,0,0,0],'いちごの甘ずっぱさ','<path d="M32 58C14 48 9 32 16 22q16-8 32 0c7 10 2 26-16 36Z" fill="#f0525f"/><path d="M17 22q6-9 15-4 9-5 15 4-8 4-15 1-7 3-15-1Z" fill="#7dbb74"/><path d="M25 33v3M39 33v3M32 42v3" stroke="#ffe3a6"/>'],
 banana:['a','バナナ','#ffd95e',[2,3,-1],[3,0,0,0,0],'バナナのとろける甘さ','<path d="M13 15q4 27 36 29 7 1 6 6-26 13-42-9Q6 29 7 17Z" fill="#ffd95e"/><path d="m7 17 6-2-2-7-5 1Z" fill="#a9743f"/>'],
 mikan:['a','みかん','#ffa63d',[2,2,-1],[2,2,0,0,0],'みかんのさわやかさ','<circle cx="32" cy="36" r="21" fill="#ffa63d"/><path d="M32 16q5-9 15-7-3 9-15 7Z" fill="#7dbb74"/><path d="M19 32q2-6 7-8" stroke="#ffe0a8"/>'],
 ringo:['a','りんご','#e8594f',[2,2,0],[2,1,0,0,0],'りんごのシャリシャリ感','<path d="M32 20q-8-6-16 0-9 8-4 23 5 14 14 14 4 0 6-2 2 2 6 2 9 0 14-14 5-15-4-23-8-6-16 0Z" fill="#e8594f"/><path d="M32 20q0-8 5-12" fill="none"/><path d="M35 13q6-7 13-3-4 7-13 3Z" fill="#7dbb74"/>'],
 budou:['a','ぶどう','#8d6bd0',[2,2,-1],[2,1,0,0,0],'ぶどうのみずみずしさ','<path d="M32 18V8" fill="none"/><path d="M33 13q9-8 17-1-8 8-17 1Z" fill="#7dbb74"/><g fill="#8d6bd0"><circle cx="20" cy="25" r="9"/><circle cx="44" cy="25" r="9"/><circle cx="32" cy="24" r="9"/><circle cx="26" cy="38" r="9"/><circle cx="39" cy="38" r="9"/><circle cx="32" cy="50" r="9"/></g>'],
 lemon:['a','レモン','#ffe45e',[3,1,1],[0,3,0,0,0],'レモンのきゅんとする酸っぱさ','<path d="M7 34q3-3 6-4 6-15 20-15t19 15q3 1 6 4-3 3-6 4-5 15-19 15T13 38q-3-1-6-4Z" fill="#ffe45e"/><path d="M21 30q3-6 9-8" stroke="#fff8cf"/>'],
 cream:['a','生クリーム','#ffffff',[2,3,0],[2,0,0,0,0],'生クリームのふわふわ','<path d="M10 51q-5-11 7-14-4-11 9-12-2-9 9-17-2 9 5 12 9 4 5 13 13 3 9 18-22 8-44 0Z" fill="#fff"/><path d="M19 38q12 6 25-3M27 26q7 3 12-1" fill="none"/>'],
 choco:['a','チョコ','#7a4a34',[2,3,-2],[1,0,0,0,3],'チョコのほろ苦い甘さ','<rect x="13" y="8" width="38" height="48" rx="5" fill="#7a4a34"/><path d="M32 9v46M14 24h36M14 40h36" stroke="#a87456" stroke-width="2.5"/><path d="M13 36h38v15q0 5-5 5H18q-5 0-5-5Z" fill="#f2a5b5"/>'],
 anko:['a','あんこ','#6b3a4a',[1,3,-1],[3,0,0,0,0],'あんこのほっくりした甘さ','<path d="M8 48q-2-14 10-17 2-13 14-13t14 13q12 3 10 17-24 10-48 0Z" fill="#6b3a4a"/><g fill="#8b5263" stroke-width="2"><ellipse cx="23" cy="38" rx="5" ry="4"/><ellipse cx="36" cy="30" rx="5" ry="4"/><ellipse cx="42" cy="42" rx="5" ry="4"/></g>'],
 honey:['a','はちみつ','#f5b53d',[3,3,1],[3,0,0,0,0],'はちみつのとろ〜り','<path d="M14 22h36q7 16 0 34H14q-7-18 0-34Z" fill="#f5b53d"/><rect x="11" y="13" width="42" height="10" rx="5" fill="#ffe3a6"/><path d="M18 23q2 12 7 11t4-11M36 23q1 7 5 7t4-7" fill="#ffd877"/>'],
 mash:['a','マシュマロ','#ffd9e2',[2,3,-2],[3,0,0,0,0],'マシュマロのふかふか','<rect x="8" y="26" width="27" height="28" rx="9" fill="#fff"/><rect x="28" y="12" width="28" height="29" rx="9" fill="#ffc4d2"/><path d="M14 33q7 3 14 0M35 20q7 3 14 0" fill="none" stroke-width="2"/>'],
 ice:['a','アイス','#fff0cf',[3,3,-2],[3,0,0,0,0],'バニラアイスのひんやり','<path d="M15 36h34L33 61Z" fill="#e0a869"/><path d="M24 37l14 15M40 37 27 51" stroke-width="2"/><path d="M11 36a21 21 0 1 1 42 0q-5 6-10 1-5 6-11 0-6 6-11 0-5 5-10-1Z" fill="#fff0cf"/>'],
 cheese:['b','チーズ','#ffd257',[-1,1,3],[0,0,2,0,0],'チーズのとろけるコク','<path d="M6 38 42 14q14 3 16 22v2Z" fill="#ffe38a"/><path d="M6 38h52v15H6Z" fill="#ffd257"/><g fill="#f0b13e" stroke-width="2"><circle cx="20" cy="45" r="4"/><circle cx="42" cy="47" r="3"/><circle cx="41" cy="29" r="4"/></g>'],
 egg:['b','たまご','#ffe9a8',[-1,1,3],[0,0,1,0,0],'たまごのまろやかさ','<path d="M12 27q-3-14 11-14 7-8 16-1 12-2 13 10 9 8 1 17-2 13-15 10-10 8-18 0-14 0-11-13-4-5 3-9Z" fill="#fff"/><circle cx="33" cy="32" r="10" fill="#ffc23d"/>'],
 tomato:['b','トマト','#ee5a45',[0,-2,3],[1,2,0,0,0],'トマトのじゅわっと感','<path d="M32 18c22-6 28 12 22 25-6 14-38 14-44 0C4 30 10 12 32 18Z" fill="#ee5a45"/><path d="m32 19-11-5 8-1 2-7 4 6 9-1-8 5 2 7Z" fill="#7dbb74"/>'],
 lettuce:['b','レタス','#9bd36d',[-2,-3,2],[0,0,0,0,1],'レタスのしゃきしゃき','<path d="M10 42q-7-9 3-16-1-12 11-11 7-9 16-1 12-1 12 10 9 7 2 17-1 11-12 10-9 7-18 0-12 2-14-9Z" fill="#9bd36d"/><path d="M32 50V25M32 38l-9-8M32 34l9-9" fill="none" stroke="#6fae48"/>'],
 carrot:['b','にんじん','#ff9340',[0,0,2],[1,0,0,0,0],'にんじんのほんのり甘さ','<path d="M43 12q-8-3-6-9 9 0 10 7 7-3 11 4-5 5-12 1Z" fill="#7dbb74"/><path d="M33 16q12 2 16 15Q34 52 9 58q5-26 24-42Z" fill="#ff9340"/><path d="m27 28 7 4M21 38l7 4" stroke="#d96f22"/>'],
 corn:['b','コーン','#ffd447',[-1,0,3],[2,0,0,0,0],'コーンのつぶつぶ','<path d="M32 5q14 12 11 37-11 14-22 0Q18 17 32 5Z" fill="#ffd447"/><path d="M24 20h16M22 30h20M32 8v36" stroke="#e5a91f" stroke-width="2"/><path d="M12 28q11 8 20 31-19 0-20-31ZM52 28q-11 8-20 31 19 0 20-31Z" fill="#8cc868"/>'],
 kinoko:['b','きのこ','#d59a68',[-3,-3,3],[0,0,1,0,0],'きのこのいい香り','<path d="M24 34h16l3 19q-11 7-22 0Z" fill="#fff3df"/><path d="M6 36q0-25 26-25t26 25q-26 8-52 0Z" fill="#c9804f"/><g fill="#f5d9b8" stroke="none"><circle cx="22" cy="24" r="4"/><circle cx="37" cy="19" r="3"/><circle cx="44" cy="29" r="4"/></g>'],
 wiener:['b','ソーセージ','#d9674a',[-3,-3,3],[0,0,2,0,0],'ソーセージのぱりっと感','<path d="M10 40q-5 11 6 13 27 1 38-27 0-11-10-9-7 22-34 23Z" fill="#d9674a"/><path d="m23 40 6 7M33 34l6 7M41 25l7 5" stroke="#a9432c"/>'],
 chicken:['b','チキン','#d9974f',[-3,-3,3],[0,0,2,0,0],'チキンのジューシーさ','<path d="m39 39 10 9q6-3 8 2 1 4-4 5 0 6-5 5-4-2-2-7l-10-9Z" fill="#fff3df"/><path d="M10 25Q9 9 26 8t20 17q1 15-10 19Q12 45 10 25Z" fill="#d9974f"/><path d="M17 24q1-8 9-9" stroke="#f4cf94"/>'],
 sake:['b','さけ','#ff9b7d',[-3,-3,3],[0,0,2,0,0],'さけの香ばしさ','<path d="M7 41Q12 18 41 11q14 1 16 13-3 20-32 30Q9 54 7 41Z" fill="#ff9b7d"/><path d="M19 30q7 8 6 21M31 21q8 9 7 26M44 14q7 8 6 22" fill="none" stroke="#ffe0d2"/>'],
 ebi:['b','えび','#ff8f70',[-3,-3,3],[0,0,2,0,0],'えびのぷりぷり','<path d="M14 20Q32 2 49 18q11 15-2 29-10 9-20 4l3-9q9 0 9-9-2-9-13-4-6 3-12-1Z" fill="#ff8f70"/><path d="m27 51-13 7 2-8-8-3 20-5Z" fill="#f2694a"/><path d="m37 17-4 9M49 27l-9 4M46 42l-7-6" stroke="#ffd6c8"/><circle cx="21" cy="21" r="1.5" fill="#5b2b3a"/>'],
 nori:['b','のり','#33463f',[-3,-2,3],[0,0,2,0,0],'のりの磯の香り','<path d="M11 13 50 9l4 42-39 5Z" fill="#33463f"/><path d="m20 22 8-1M35 30l9-1M22 42l8-1" stroke="#5c776c"/>'],
 natto:['b','なっとう','#b98543',[-3,-3,2],[0,0,2,0,1],'なっとうのねばねば','<path d="M7 31h50q-2 24-25 25Q9 55 7 31Z" fill="#fff"/><g fill="#c48f4c" stroke-width="2.5"><ellipse cx="18" cy="29" rx="7" ry="6"/><ellipse cx="32" cy="26" rx="7" ry="6"/><ellipse cx="46" cy="29" rx="7" ry="6"/></g><path d="M25 18q-3-5 1-9M35 16q4-5 0-9M43 19q3-3 2-7" fill="none" stroke-width="2"/>'],
 ume:['b','うめぼし','#c8405a',[0,-1,3],[0,3,1,0,0],'うめぼしのすっぱ〜い','<path d="M32 13q21-2 23 19 0 23-24 23T9 32q2-20 23-19Z" fill="#c8405a"/><path d="M21 25q6 5 3 12M35 20q-2 8 4 12M43 36q-7 2-8 9" fill="none" stroke="#8f2440" stroke-width="2.5"/>'],
 wasabi:['b','わさび','#9ccf6c',[-3,-3,1],[0,0,0,3,0],'わさびのつーん','<path d="M11 53q-3-12 9-15 0-14 14-16-1-8 5-14 1 8 6 12 8 5 3 15 11 5 7 18-22 7-44 0Z" fill="#9ccf6c"/><path d="M22 41q9 5 18-1M33 26q5 3 9 0" fill="none" stroke="#6fa344"/>'],
 kimchi:['b','キムチ','#e2533a',[-3,-3,2],[0,1,1,3,0],'キムチのぴりり','<path d="M9 47q-3-10 6-13-1-14 12-14 6-11 16-3 12 1 10 13 7 9-2 18-20 11-42-1Z" fill="#f6d9a5"/><path d="M15 42q0-14 14-15 5-10 13-4 9 4 6 13 2 9-8 9-10 7-25-3Z" fill="#e2533a"/><path d="M27 41q3-7 10-9" stroke="#ffc0a6"/>'],
 curry:['b','カレー','#b86f2e',[-3,-3,3],[0,0,1,3,0],'カレーのスパイスの香り','<path d="M6 30h41q10-11 12-3 0 10-13 12-4 14-19 14T6 30Z" fill="#fff"/><path d="M10 30q17-9 34 0-17 9-34 0Z" fill="#b86f2e"/><path d="M22 18q-4-5 0-10M33 18q-4-5 0-10" fill="none" stroke-width="2.5"/>']};
// しあげ {番号:[名前, 相性, 味, ことば, かけ方（icon:のせる／dots:ふる／zig:かける）, 色, 絵, のせる物の底の高さ]}
window.KT_FIN={
 mint:['ミント',[2,2,1],[0,0,0,0,2],'ミントをちょこん','icon','#6cc08a','<path d="M13 47q-4-11 5-17-1-11 11-12 4-10 15-7 8-4 14-2 1 8-4 15 3 11-7 15-2 12-14 9-10 7-20-1Z" fill="#6cc08a"/><path d="M8 52Q24 40 46 21M27 38l-1-10M35 32l11 1" fill="none" stroke="#3f9660" stroke-width="2.5"/>',50],
 cherry:['さくらんぼ',[3,3,-2],[2,1,0,0,0],'さくらんぼをのせて','icon','#e03f55','<path d="M32 30q1-15 14-22" fill="none"/><circle cx="32" cy="42" r="16" fill="#e03f55"/><path d="M27 28q5 4 10 0" fill="none"/><path d="M22 40q1-7 7-9" fill="none" stroke="#ff9aa8" stroke-width="3.5"/>',58],
 sugar:['こなざとう',[1,3,-2],[2,0,0,0,0],'こなざとうの雪をふらせて','dots','#ffffff','<path d="M18 24h28l5 32H13Z" fill="#fff"/><path d="M17 24q0-15 15-15t15 15Z" fill="#cfd8e6"/><g stroke="none" fill="#5b2b3a"><circle cx="26" cy="17" r="2"/><circle cx="33" cy="15" r="2"/><circle cx="39" cy="18" r="2"/></g>'],
 konpei:['金平糖',[2,3,-2],[3,0,0,0,0],'こんぺいとうをきらきら散らして','dots','#ff9fb8 #8fd0f0 #ffe27a','<path d="m22 9 4 6 7-2 0 7 7 3-4 6 3 6-7 1-2 7-6-4-6 4-2-7-7-1 3-6-4-6 7-3 0-7Z" fill="#ff9fb8" transform="translate(-3 -1)"/><path d="m45 32 3 4 5-1 0 5 5 2-3 4 2 5-5 1-2 5-4-3-5 2-1-5-5-2 3-4-3-4 5-2 1-5Z" fill="#8fd0f0"/>'],
 butter:['バター',[-1,2,3],[0,0,1,0,0],'バターをひとかけ','icon','#ffe27a','<path d="m9 33 21-12 26 9v14L35 56 9 46Z" fill="#ffe27a"/><path d="m9 33 26 10 21-13M35 43v13" fill="none"/>',55],
 goma:['ごま',[0,1,2],[0,0,0,0,2],'ごまをぱらり','dots','#4a3a36','<g fill="#4a3a36"><path d="M18 20q9-8 11 2-4 9-11-2ZM38 16q10 0 7 9-9 4-7-9ZM14 42q5-9 12-1-1 9-12 1ZM35 44q9-7 12 2-5 8-12-2Z"/></g>'],
 ketchup:['ケチャップ',[-3,-3,2],[1,1,1,0,0],'ケチャップでくるくる','zig','#e2413a','<path d="M27 17h10l2 8q8 3 8 11v22H17V36q0-8 8-11Z" fill="#e2413a"/><path d="m29 17 3-11 3 11Z" fill="#fff"/><rect x="23" y="38" width="18" height="11" rx="3" fill="#fff"/>'],
 mayo:['マヨネーズ',[-3,-3,2],[0,1,2,0,0],'マヨネーズをしゅるる','zig','#fff3c4','<path d="M23 20h18q11 20 4 38H19q-7-18 4-38Z" fill="#fff3c4"/><path d="M25 10h14v10H25Z" fill="#e2413a"/><path d="M25 38h14" stroke="#e2413a"/>'],
 shoyu:['しょうゆ',[-3,0,3],[0,0,3,0,0],'しょうゆをたらり','zig','#6b3526','<path d="M22 22h20q9 15 7 36H15q-2-21 7-36Z" fill="#6b3526"/><path d="M21 22V12h24l6 5" fill="#e2413a"/><rect x="22" y="35" width="20" height="14" rx="3" fill="#fff"/>'],
 shichimi:['七味',[-2,-3,2],[0,0,0,3,0],'七味をぴりっと','dots','#e2533a #e59a2f #5c8a4a','<path d="M20 22h24l3 35H17Z" fill="#e59a2f"/><path d="M24 22v-9q8-6 16 0v9Z" fill="#a9432c"/><circle cx="32" cy="39" r="7" fill="#e2533a"/>']};
// ルセコロの性格の、好きな味（0甘い 1すっぱい 2しょっぱい 3からい 4ほろ苦い）。ほかの性格は、相棒ごとに決まる
window.KT_FAV={himari:0,minato:4,meru:0,ramu:1,rui:4,akito:2,shion:3,noa:3};
// 仲のいい組み合わせと、けんかする組み合わせ
window.KT_GOOD='ichigo-cream ichigo-choco banana-choco lemon-honey cream-anko cream-choco cheese-tomato egg-wiener corn-cheese sake-nori ume-nori nori-natto egg-natto cheese-kimchi cheese-curry egg-curry honey-cheese kinoko-chicken lemon-ebi lemon-sake ringo-honey choco-mash carrot-curry chicken-curry cream-kinoko corn-egg ichigo-anko'.split(' ');
window.KT_BAD='cream-natto choco-natto anko-wasabi ichigo-kimchi choco-sake mash-ebi cream-ume ice-wasabi anko-ebi banana-kimchi budou-natto ice-kimchi choco-wasabi honey-ume mash-nori mikan-curry'.split(' ');
// ひらめきレシピ [番号, 名前, 土台, 材料, しあげ（空ならなんでも）, ヒント, ことば]
window.KT_RECIPES=[
 ['creamsoda','クリームソーダ','soda','ice','cherry','ソーダに、つめたくて白いものと、赤い実をひとつ','しゅわしゅわの海に、バニラの島がぷかり。'],
 ['lemonade','はちみつレモンソーダ','soda','honey lemon','','ソーダに、とろりとした甘さと、きゅっとすっぱいもの','のどの奥まで、晴れわたる味です。'],
 ['punch','フルーツパンチ','soda','ichigo mikan budou','','ソーダに、赤・オレンジ・むらさきのくだもの','泡のなかで、くだものたちがパーティー中。'],
 ['ichigomilk','いちごミルク','milk','ichigo','','ミルクに、赤いくだものをひとつだけ','ほっぺまで、いちご色になりそう。'],
 ['bananaau','はちみつバナナミルク','milk','banana honey','','ミルクに、黄色いくだものと、くまさんの大好物','元気がでる、あさの味です。'],
 ['lemontea','レモンティー','tea','lemon','','紅茶に、すっぱいくだものをひとつだけ','ゆらゆら浮かぶ、ちいさなお月さま。'],
 ['appletea','アップルティー','tea','ringo honey','','紅茶に、まっかなくだものと、とろりとした甘さ','湯気まで、あまずっぱい香り。'],
 ['wacafe','あんこクリームの抹茶ラテ','matcha','anko cream','','抹茶ラテに、和と洋のふわふわほっくり','和と洋が、なかよくお茶会をしています。'],
 ['mashcocoa','マシュマロココア','cocoa','mash','','ココアに、ふかふかのものをひとつだけ','とけていくのを見ているだけで、しあわせ。'],
 ['hotcake','はちみつバターのホットケーキ','pancake','honey','butter','ホットケーキに、とろりとした甘さ。しあげは四角い黄色','休みの日のあさの、いちばんいい匂い。'],
 ['ichigopan','いちごクリームのホットケーキ','pancake','ichigo cream','sugar','ホットケーキに、赤いくだものとふわふわ。しあげに雪をふらせて','ナイフを入れるのが、もったいない。'],
 ['alamode','プリン・ア・ラ・モード','pudding','cream banana mikan','cherry','プリンに、ふわふわと、黄色とオレンジのくだもの。てっぺんに赤い実','ガラスのお皿の上の、ちいさな遊園地。'],
 ['shortcake','いちごのショートケーキ','sponge','ichigo cream','','ケーキに、赤いくだものとふわふわ','お祝いの日も、なんでもない日も。'],
 ['chococake','チョコレートケーキ','sponge','choco cream','','ケーキに、ほろ苦くて甘いものとふわふわ','ひとくちで、目がとろん。'],
 ['chocobanana','チョコバナナパフェ','parfait','choco banana cream','','パフェに、お祭りで人気のあの組み合わせとふわふわ','長いスプーンで、底までたからさがし。'],
 ['fruitparfait','フルーツパフェ','parfait','ichigo budou ice','','パフェに、赤とむらさきのくだものと、つめたいもの','てっぺんから順番に、しあわせ。'],
 ['ohagi','あんころもち','mochi','anko','','おもちに、ほっくり甘いものをひとつだけ','まるくて、やさしくて、なつかしい。'],
 ['isobe','いそべやき','mochi','nori','shoyu','おもちに、黒くてぱりぱりのもの。しあげは香ばしく','こんがり、じゅわっ。手がとまりません。'],
 ['onigiri','さけおにぎり','rice','sake nori','','ごはんに、ピンクの魚と、黒くてぱりぱりのもの','ぎゅっとにぎった、おでかけの味。'],
 ['omurice','オムライス','rice','egg chicken','ketchup','ごはんに、まるい黄身とお肉。しあげに赤いソースで絵をかいて','ふわふわのおふとんを、かけてあげました。'],
 ['curryrice','チキンカレー','rice','curry chicken carrot','','ごはんに、スパイスの香りと、お肉と、オレンジの野菜','おかわりの声が、もう聞こえてきます。'],
 ['tkg','たまごかけごはん','rice','egg','shoyu','ごはんに、まるい黄身をひとつだけ。しあげは香ばしく','シンプルなのに、どうしてこんなに。'],
 ['sand','ミックスサンド','bread','lettuce tomato cheese','','食パンに、緑・赤・黄色の信号カラー','しゃきっ、じゅわっ、とろり。'],
 ['eggsand','たまごサンド','bread','egg','mayo','食パンに、まるい黄身をひとつだけ。しあげはまろやかに','ぽってり黄色の、やさしいサンド。'],
 ['anbutter','あんバタートースト','bread','anko','butter','食パンに、ほっくり甘いもの。しあげは四角い黄色','あまじょっぱいって、ずるい。'],
 ['curryudon','カレーうどん','udon','curry','','うどんに、スパイスの香りをひとつだけ','白い服の日は、ちゅういしてね。'],
 ['tsukimi','月見うどん','udon','egg nori','','うどんに、お月さまみたいな黄身と、夜みたいに黒いもの','どんぶりの中に、お月さまがのぼりました。'],
 ['napolitan','ナポリタン','pasta','wiener tomato','ketchup','スパゲッティに、ぱりっとしたお肉と赤い野菜。しあげも赤','口のまわりまで、ごちそう色。'],
 ['nattopasta','なっとうパスタ','pasta','natto nori','shoyu','スパゲッティに、ねばねばと、黒くてぱりぱり。しあげは香ばしく','まさか、こんなに合うなんて。'],
 ['margherita','マルゲリータ','pizza','tomato cheese','mint','ピザに、赤い野菜と、とろけるもの。しあげに緑をちょこん','赤、白、緑。焼きたての旗があがりました。'],
 ['honeypizza','はちみつチーズピザ','pizza','cheese honey','','ピザに、とろけるものと、とろりとした甘さ','あまい？しょっぱい？どっちも！'],
 ['bigjiken','伝説のだいじけん','parfait','natto wasabi choco','','パフェに、ぜったい混ぜちゃいけない、ねばねば・つーん・ほろ苦','この日のことは、みんなで語りつぐでしょう。']];
// 相棒のひとこと {性格:{b:とてもおいしい, g:おいしい, o:ふしぎな味, x:だいじけん, f:好きな味}}。{u}は呼び名
window.KT_SAY={
 genki:{b:['おいしーーい！ほっぺどこいった！？','なにこれ天才！？おかわりっ！'],g:['もぐもぐ……うんっ、おいしい！','えへへ、ぜーんぶ食べちゃう！'],o:['ん？んん？あたらしい世界だ！','もう1口たべたら、わかるかも！'],x:['ひゃーっ！舌がびっくりしてる！','……ぜんぶ食べた！ぼうけんだった！'],f:['この味、だーいすき！！']},
 ottori:{b:['はぁ……しあわせの味だねぇ','とけちゃいそう……おいしいねぇ'],g:['うん、ほっとするねぇ','ゆっくり味わって食べるね'],o:['おや……？ふしぎだねぇ','うーん、考えごとをしたくなる味だねぇ'],x:['……おみず、もらえるかなぁ','思い出に残る味だねぇ……'],f:['この味、すきなんだぁ']},
 cool:{b:['……うまい。まいったな','店、出せるよ。本気で'],g:['うん、いい味','悪くない。むしろ好き'],o:['……攻めたね','これは……評価がむずかしい'],x:['……水','ふ、逆に記憶に残った'],f:['……これ、好きなやつ']},
 himari:{b:['おいしーっ！うちの心、満開だよ！','これ、毎日たべたいっ！'],g:['ぽかぽかする味だね！','えへへ、おいしい！ハイタッチ！'],o:['わわ、はじめましての味だ！','んん〜？うち、もう1口いってみる！'],x:['ひゃあ〜！目がぱっちりした！','だいじょうぶ、うち、ぜんぶ食べるよ！'],f:['やったぁ、うちの好きな味！']},
 meru:{b:['きゃーっ、おいしい！はなまるあげちゃう！','{m}のために作ってくれたの？さいこう！'],g:['んふふ、おいしいねぇ','もっとあーんしてほしいなぁ'],o:['んん？これは、なぁに？','ふしぎ〜。お口の中がなぞなぞなの'],x:['ふえぇ、お口の中がじけんなの〜！','{u}がつくったから、たべるもん……！'],f:['これ、{m}のだいすきな味！']},
 shion:{b:['ああ……月も、うらやむ味です','見事です、{u}さん。言葉をなくしました'],g:['やさしい余韻ですね','ふふ、もうひとくちだけ'],o:['おや……なぞめいた味わいですね','これは……秘密の香りがします'],x:['……忘れられない夜になりそうです','ふふ、これもまた一興です'],f:['この味、とても好みです']},
 noa:{b:['……完璧だ。撮り直しはいらない','うまい。いい仕事だね、{u}'],g:['うん、いい味だ。落ち着く','自分は好きだよ、これ'],o:['……なるほど。実験作だね','ふむ。もう1テイク、いこうか'],x:['ふっ……いや、笑ってない。辛い','これは……NG集に入れておこう'],f:['この味、好きなんだ']},
 minato:{b:['これは……お店に出したいです','おいしいです、{u}さん。メニューに書いておきますね'],g:['ほっとする味ですね','はい、とてもおいしいです'],o:['おや、変わった配合ですね','ええと……お茶、いれてきますね'],x:['……おかわりのお水、お願いします','大丈夫です。ぜんぶ、いただきます'],f:['この味、好きなんです']},
 ramu:{b:['うまーーい！お宝みっけ！','しゅわっとさいこう！おかわりだ、隊員！'],g:['うん、うまいぞ！元気100倍！','これで次の島まで行けるぞ！'],o:['む？なぞの島の味がするぞ！','ふしぎな味、はっけんだ！'],x:['ぐわーっ！あらしがきたー！','へいきだ！船長は、のこさない！'],f:['これだ！おれの好きな味！']},
 rui:{b:['……おいしい。なんだか、泣きそう','すごいよ、{u}。ずっと食べていたいな'],g:['うん、やさしい味だね','おいしいよ。ありがとう'],o:['ふふ、ふしぎな味だね','どうやって思いついたの？'],x:['……ん。大丈夫、うれしいから','ちょっと、透けちゃいそう……'],f:['僕、この味すきなんだ']},
 akito:{b:['うまい！日本一！','こいつは祭りだ！おかわり！'],g:['おう、いい味だ！','腹にしみるぜ、ありがとな'],o:['ははっ、おもしろい味だな！','こいつは……なぞだ！'],x:['ぐっ……効いたぜ……！','男気で完食！これにて一件落着！'],f:['これこれ！この味が好きなんだ！']}};
// ひらめきレシピのうち、材料をのせるだけでは分かりにくい物の絵（220×190）。[絵, しあげの場所, しあげの広さ]。広さがない物は、しあげも絵の中にかいてある
window.KT_ART=(()=>{const pl='<ellipse cx="110" cy="158" rx="96" ry="18" fill="#fff"/><ellipse cx="110" cy="155" rx="68" ry="10" fill="#f3ebe0" stroke="none"/>';return{
 onigiri:[pl+'<path d="M142 62q9-10 18 0l32 62q8 24-16 26h-50q-22-2-16-26Z" fill="#fff"/><path d="M134 116h36v33h-36Z" fill="#33463f"/><path d="M76 48q12-13 24 0l38 74q9 29-20 31H58q-29-2-20-31Z" fill="#fff"/><path d="M68 112h40v41H68Z" fill="#33463f"/><path d="M76 70q12-8 24 0 7 13-2 19-10 5-20 0-9-6-2-19Z" fill="#ff9b7d"/><path d="M83 72q4 7 1 15M94 71q4 8 1 15" fill="none" stroke="#ffe0d2"/><path d="M58 96q4-4 7 0M112 92q4-4 7 0M120 118q4-4 7 0M50 126q4-4 7 0" fill="none" stroke="#d9c9bb" stroke-width="2"/>',[88,47],[60,60,126,104]],
 omurice:[pl+'<path d="M28 138q4-66 82-68 78 2 82 68-82 30-164 0Z" fill="#ffd257"/><path d="M48 122q10-30 42-36" fill="none" stroke="#fff3c0" stroke-width="5"/><path d="M68 112q9-20 18 0t18 0 18 0 18 0 16-4" fill="none" stroke-width="13"/><path d="M68 112q9-20 18 0t18 0 18 0 18 0 16-4" fill="none" stroke="#e2413a" stroke-width="7.5"/><path d="M160 146q-4-12 8-13 2-10 12-6 11-4 13 6 9 5 2 13-18 7-35 0Z" fill="#9bd36d"/>'],
 curryrice:['<ellipse cx="110" cy="132" rx="98" ry="38" fill="#fff"/><ellipse cx="110" cy="128" rx="80" ry="27" fill="#f3ebe0" stroke-width="2"/><path d="M92 112q46-22 92 8 10 22-28 30-44 8-72-6Z" fill="#b86f2e"/><path d="M30 130q0-48 42-48t44 44q-6 24-40 24-40 0-46-20Z" fill="#fff"/><path d="M52 104q4-4 8 0M74 96q4-4 8 0M64 122q4-4 8 0M90 116q4-4 8 0M44 126q4-4 8 0" fill="none" stroke="#d9c9bb" stroke-width="2"/><path d="M126 118q12-10 22 0 2 12-10 13-12 0-12-13Z" fill="#d9974f"/><path d="m150 132 13-9 7 12-13 7ZM122 139l13-5 5 9-14 4Z" fill="#ff9340"/><path d="M104 62q-7-8 0-16M132 78q-7-8 0-16M156 84q-7-8 0-16" fill="none" stroke="#c9b3a6"/>',[72,88],[44,86,168,140]],
 sand:[pl+'<path d="M24 142 70 62l46 80Z" fill="#f3cf96"/><path d="M32 138 70 72l38 66Z" fill="#fff6e0" stroke-width="2"/><path d="M104 148 152 60l48 88Z" fill="#f3cf96"/><path d="M96 126h112v14H96Z" fill="#fff6e0"/><path d="M94 126q7 10 14 2 7 9 14 0 7 9 14 0 7 9 14 0 7 9 14 0 7 9 14 0 7 9 14 0 7 8 14-2l-4-10H98Z" fill="#9bd36d"/><path d="M98 106h108v13H98Z" fill="#ee5a45"/><path d="M96 96h112l-16 14-12-10-16 12-14-12-12 10-12-10Z" fill="#ffd257"/><path d="M98 82h108q6 8 0 15H98q-6-7 0-15Z" fill="#f3cf96"/>',[152,86],[104,78,200,94]],
 eggsand:[pl+'<path d="M26 146V94q0-10 10-10h60q10 0 10 10v52Z" fill="#f3cf96"/><path d="M32 104h68v30H32Z" fill="#ffe27a"/><path d="M114 148V96q0-10 10-10h60q10 0 10 10v52Z" fill="#f3cf96"/><path d="M116 104q38-13 76 0v30q-38 9-76 0Z" fill="#ffe27a"/><path d="M26 104q40-13 80 0v30q-40 9-80 0Z" fill="#ffe27a"/><g fill="#fff" stroke-width="2"><path d="M40 112h10v8H40ZM62 120h11v8H62ZM82 109h10v9H82ZM130 119h11v8h-11ZM150 108h10v9h-10ZM170 118h11v9h-11Z"/></g><path d="M26 134q40 9 80 0v14q-40 8-80 0ZM114 134q40 9 80 0v14q-40 8-80 0Z" fill="#fff6e0"/>'],
 isobe:[pl+'<path d="M30 102q0-10 12-12h40q14 0 14 14v32q0 12-12 12H42q-12 0-12-12Z" fill="#fff6e2"/><path d="M34 98q28-12 58 0" fill="none" stroke="#d9974f" stroke-width="6"/><path d="M28 110h70v26H28Z" fill="#33463f"/><path d="M114 108q0-12 14-14h44q16 0 16 14v32q0 12-14 12h-46q-14 0-14-12Z" fill="#fff6e2"/><path d="M118 104q34-12 66 0" fill="none" stroke="#d9974f" stroke-width="6"/><path d="M112 116h78v24h-78Z" fill="#33463f"/><path d="m40 118 8-1M70 126l9-1M128 124l8-1M160 132l9-1" stroke="#5c776c"/><path d="M70 74q-7-8 0-16M140 78q-7-8 0-16" fill="none" stroke="#c9b3a6"/>'],
 chococake:['<ellipse cx="110" cy="158" rx="92" ry="17" fill="#fff"/><path d="M46 92v50q64 26 128 0V92Z" fill="#8a5a40"/><path d="M46 112q64 22 128 0v12q-64 22-128 0Z" fill="#fffaf0"/><path d="M46 92q0 14 10 12t12 8 14 0 14 7 14-1 14 1 14-7 13 0 13-8 10-12Z" fill="#6b3f2c"/><ellipse cx="110" cy="90" rx="64" ry="18" fill="#6b3f2c"/><g fill="#fffaf0"><path d="M66 90q-2-11 9-15 10 4 9 15-9 5-18 0ZM136 90q-2-11 9-15 10 4 9 15-9 5-18 0ZM101 84q-2-12 9-17 11 5 10 17-9 5-19 0Z"/></g>',[110,73],[66,80,154,102]]}})();
// 料理に入れた時の姿（材料えらびの絵とは別）。{番号:[p=切ってちらす / m=こんもりのせる / s=とろりとかける, 絵かソースの色, ちらす数の上限]}
// こんもりした物の上に飾りをのせる時の高さ（絵の中の高さ）
window.KT_SEAT={cream:19,ice:16,anko:23,egg:28,natto:20,wasabi:18};
window.KT_CUT={
 ichigo:['p','<path d="M32 56C12 42 8 24 18 15q8-6 14 2 6-8 14-2c10 9 6 27-14 41Z" fill="#f0525f"/><path d="M32 45c-9-8-12-17-6-21q6-2 6 4 0-6 6-4c6 4 3 13-6 21Z" fill="#ffc7cd" stroke="none"/><path d="M32 28v12" stroke="#fff" stroke-width="2.5"/>'],
 banana:['p','<ellipse cx="32" cy="32" rx="23" ry="22" fill="#fff0b8"/><ellipse cx="32" cy="32" rx="17" ry="16" fill="none" stroke="#f3d774" stroke-width="3"/><g stroke="none" fill="#a9743f"><circle cx="32" cy="27" r="2.6"/><circle cx="27" cy="36" r="2.6"/><circle cx="37" cy="36" r="2.6"/></g>'],
 mikan:['p','<path d="M8 24q24-16 48 0 2 26-24 30Q6 50 8 24Z" fill="#ffa63d"/><path d="M15 27q17-9 34 0M32 26v20M22 29l5 17M42 29l-5 17" fill="none" stroke="#ffd08a" stroke-width="2.5"/>'],
 ringo:['p','<path d="M6 24q26 44 52 0-26-12-52 0Z" fill="#fff3c9"/><path d="M6 24q26 44 52 0" fill="none" stroke="#e8594f" stroke-width="8"/><path d="M6 24q26 44 52 0" fill="none"/><ellipse cx="32" cy="31" rx="3" ry="4" fill="#a9743f" stroke="none"/>'],
 budou:['p','<ellipse cx="32" cy="32" rx="21" ry="23" fill="#8d6bd0"/><ellipse cx="32" cy="33" rx="13" ry="15" fill="#d9c8f5" stroke="none"/><ellipse cx="32" cy="35" rx="3" ry="5" fill="#a9743f" stroke="none"/><path d="M19 22q4-7 11-8" fill="none" stroke="#fff"/>'],
 lemon:['p','<circle cx="32" cy="32" r="24" fill="#ffe45e"/><circle cx="32" cy="32" r="18" fill="#fff6b8" stroke="none"/><path d="M32 14v36M14 32h36M19 19l26 26M45 19 19 45" stroke="#fff" stroke-width="3"/><circle cx="32" cy="32" r="3" fill="#fff" stroke="none"/>'],
 mash:['p','<rect x="16" y="18" width="32" height="30" rx="12" fill="#fff"/><path d="M17 27q15 7 30 0" fill="none" stroke="#ffc4d2" stroke-width="5"/>'],
 cheese:['p','<path d="M9 31q1-15 17-14 9-9 19 0 13 2 10 15 6 14-11 16-6 11-19 5-14 3-13-10-8-5-3-12Z" fill="#fff0a6"/><circle cx="24" cy="30" r="4.5" fill="#ffd257" stroke="none"/><circle cx="39" cy="37" r="3.5" fill="#ffd257" stroke="none"/><circle cx="40" cy="24" r="2.5" fill="#ffd257" stroke="none"/>'],
 tomato:['p','<circle cx="32" cy="32" r="24" fill="#ee5a45"/><path d="M32 32 18 22q6-9 15-9t13 9ZM32 32l17-2q2 10-6 16ZM32 32l-17-2q-2 10 7 17Z" fill="#ff9b7d" stroke="none"/><g stroke="none" fill="#ffe3a6"><circle cx="27" cy="19" r="2"/><circle cx="37" cy="20" r="2"/><circle cx="43" cy="38" r="2"/><circle cx="21" cy="38" r="2"/></g>'],
 lettuce:['p','<path d="M9 40q-6-10 6-14-2-12 11-11 6-9 15 0 13-2 11 10 10 7 1 14 0 10-12 8-9 9-17 1-13 3-15-8Z" fill="#9bd36d"/><path d="M19 40q12-2 24-16M28 36l-3-10M36 31l9 4" fill="none" stroke="#d3f0b5" stroke-width="3"/>'],
 carrot:['p','<path d="M32 9q9 0 9 9 12-4 14 7 1 8-8 10 10 8 2 15-7 5-12-3-3 11-11 8-8-2-6-11-10 5-13-3-2-8 9-11-10-6-4-13 6-6 13 1-1-9 7-9Z" fill="#ff9340"/><circle cx="32" cy="31" r="6" fill="#ffc27a" stroke="none"/>'],
 corn:['p','<g fill="#ffd447"><rect x="8" y="24" width="17" height="19" rx="7"/><rect x="39" y="22" width="17" height="19" rx="7"/><rect x="23" y="12" width="17" height="19" rx="7"/><rect x="24" y="35" width="17" height="19" rx="7"/></g>'],
 kinoko:['p','<path d="M7 30q2-20 25-20t25 20q2 8-8 8h-7l2 14q-12 8-24 0l2-14h-7q-10 0-8-8Z" fill="#e8c49a"/><path d="M9 28q4-16 23-16t23 16" fill="none" stroke="#b9764a" stroke-width="6"/><path d="M27 38v10M37 38v10" stroke="#c9986a" stroke-width="2"/>'],
 wiener:['p','<ellipse cx="32" cy="32" rx="23" ry="21" fill="#d9674a"/><ellipse cx="32" cy="32" rx="16" ry="14" fill="#f4a78c" stroke="none"/><g stroke="none" fill="#d9674a"><circle cx="27" cy="27" r="2.5"/><circle cx="39" cy="34" r="3"/><circle cx="28" cy="39" r="2"/></g>'],
 chicken:['p','<path d="M9 36q-4-14 9-17 3-12 16-8 14-3 17 10 11 8 2 18-2 13-17 11-12 8-19-3-9-2-8-11Z" fill="#d9974f"/><path d="M19 25q4-6 10-6M36 24q6 0 8 5M21 40q5 5 11 3" fill="none" stroke="#f4cf94" stroke-width="3.5"/>'],
 sake:['p','<path d="M8 40q2-22 28-27 20-1 20 14-4 22-30 26Q8 54 8 40Z" fill="#ff9b7d"/><path d="M20 30q8 6 7 19M31 20q9 9 8 27M43 16q8 7 6 20" fill="none" stroke="#ffe0d2" stroke-width="3"/>'],
 ebi:['p','<path d="M44 13q16 10 10 29-9 17-30 10l4-11q12 5 14-6 0-9-11-10Z" fill="#ff8f70"/><path d="M44 13q-22-8-31 10-5 14 6 22l9-4q-8-7-4-13 5-8 7 0Z" fill="#ff8f70"/><path d="m24 52-15 5 3-11-7-7 18-1Z" fill="#f2694a"/><path d="m21 20 7 7M40 16l-3 10M52 30l-11 2M46 47l-7-7" stroke="#ffd6c8" stroke-width="3"/>'],
 nori:['p','<path d="M17 9 52 14 46 56 11 49Z" fill="#33463f"/><path d="m22 22 9 1M33 40l9 1M19 38l7 1" stroke="#5c776c"/>',3],
 ume:['p','<path d="M32 16q18-2 19 16 0 19-20 19T13 33q1-16 19-17Z" fill="#c8405a"/><path d="M23 28q6 4 4 11M37 25q-1 7 5 10" fill="none" stroke="#8f2440" stroke-width="2.5"/><path d="M22 24q3-4 8-4" fill="none" stroke="#f2a0ae"/>'],
 kimchi:['p','<path d="M9 44q-5-12 8-15-1-15 13-14 7-10 16-2 13 2 10 14 7 11-6 16-4 13-18 9-18 6-23-8Z" fill="#e2533a"/><path d="M18 42q3-14 16-16M30 47q2-10 16-16" fill="none" stroke="#ffd9a8" stroke-width="5"/>'],
 cream:['m','<path d="M8 50q-5-11 8-14-4-12 10-13-2-9 8-19-2 10 6 13 10 4 5 14 14 3 11 18-23 8-48 1Z" fill="#fff"/><path d="M17 38q14 7 30-3M27 24q7 3 13-1" fill="none"/>'],
 ice:['m','<path d="M11 44q-2-34 21-34t21 34q2 8-6 7-3 8-10 3-5 6-11 0-7 5-10-3-7 1-5-7Z" fill="#fff0cf"/><path d="M19 27q3-9 11-11" fill="none" stroke="#fff" stroke-width="4"/><g stroke="none" fill="#c9986a"><circle cx="40" cy="26" r="1.8"/><circle cx="24" cy="36" r="1.8"/><circle cx="37" cy="38" r="1.8"/></g>'],
 anko:['m','<path d="M8 48q-3-14 10-17 2-16 14-16t14 16q13 3 10 17-24 10-48 0Z" fill="#6b3a4a"/><g fill="#8b5263" stroke="none"><ellipse cx="23" cy="39" rx="6" ry="4.5"/><ellipse cx="35" cy="27" rx="6" ry="4.5"/><ellipse cx="43" cy="42" rx="6" ry="4.5"/></g>'],
 egg:['m','<path d="M8 34q-6-13 9-17 5-11 17-6 14-5 17 7 13 5 7 17 4 13-11 14-8 10-19 3-14 5-16-7-8-3-4-11Z" fill="#fff"/><circle cx="32" cy="31" r="12" fill="#ffc23d"/><path d="M26 27q2-4 6-4" fill="none" stroke="#fff3c0" stroke-width="3"/>'],
 natto:['m','<g fill="#c48f4c" stroke-width="2.5"><ellipse cx="17" cy="42" rx="9" ry="8"/><ellipse cx="47" cy="42" rx="9" ry="8"/><ellipse cx="32" cy="45" rx="9" ry="8"/><ellipse cx="24" cy="31" rx="9" ry="8"/><ellipse cx="41" cy="31" rx="9" ry="8"/><ellipse cx="32" cy="21" rx="9" ry="8"/></g><path d="M12 30q8-14 20-4t22-6M18 50q14-8 28 2" fill="none" stroke="#fff3df" stroke-width="2"/>'],
 wasabi:['m','<path d="M13 49q-3-10 9-13 0-12 12-14-1-7 4-12 1 7 5 10 7 4 3 13 10 5 6 16-19 7-39 0Z" fill="#9ccf6c"/><path d="M23 39q9 5 18-1M33 24q5 3 9 0" fill="none" stroke="#6fa344"/>'],
 choco:['s','#6b3f2c'],honey:['s','#f5a623'],curry:['s','#b5691f']};
