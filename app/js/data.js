// 中身のデータ。アイテム・セリフ・テーマを増やすときはここを編集する
window.SPECIES=[['jolly','めめ',[['green','みどり']]],['iromaru','いろまる',[['rainbow','にじ色']]],['cat','猫',[['orange','オレンジ茶'],['white','白'],['black','黒']]],['dog','犬',[['brown','茶'],['cream','クリーム'],['black','黒']]],['rabbit','うさぎ',[['pink','ピンク白'],['gray','グレー'],['brown','茶']]],['bear','クマ',[['darkbrown','こげ茶'],['white','白'],['honey','はちみつ色']]],['sheep','ひつじ',[['white','白'],['pink','ピンク'],['gray','グレー']]],['hamster','ハムスター',[['tan','薄茶'],['white','白'],['gray','グレー']]],['penguin','ペンギン',[['navy','紺'],['sky','水色'],['pink','ピンク']]]];
window.COMPANIONS=SPECIES.flatMap(([s,n,c])=>c.map(([k,l])=>({id:s+'-'+k,name:n,color:l})));

// パック＝アイテムのまとまり。追加ガチャや購入特典は、同じ形のパックを足すだけで増やせる
// how: base / level / season(月) / gacha　 tag: cute / cool / any
const o=(id,name,tag,how,n)=>({id:'outfit-'+id,geo:id,slot:'outfit',name,tag,how,n});
const h=(id,name,tag,how,n,pos)=>({id:'head-'+id,slot:'head',name,tag,how,n,pos});
const a=(id,name,tag,how,n,pos)=>({id:'acc-'+id,slot:'acc',name,tag,how,n,pos});
window.PACKS=[{id:'base',name:'はじめてのクローゼット',items:[
o('salopette','デニムサロペット','any','base'),o('hoodie','星空パーカー','any','level',30),o('idol','ゆめかわアイドル衣装','cute','level',30),o('magical','魔法少女ドレス','cute','level',30),o('wafoo','着物風ドレス','cute','level',30),
o('spring','桜ポンチョ','cute','season',[3,4,5]),o('rain','レインコート','any','season',[6]),o('summer','夏の甚平','cool','season',[7,8]),o('halloween','ハロウィンドレス','cute','season',[10]),o('christmas','サンタ衣装','any','season',[12]),o('newyear','晴れ着ドレス','cute','season',[1]),
h('ribbon','おおきなリボン','cute','level',10,'side'),h('glasses','まるメガネ','any','level',20,'eyes'),h('crown','ハートの王冠','any','level',100,'top'),h('headphone','ヘッドホン','any','level',7,'phones'),h('sakura','桜の髪飾り','cute','season',[3,4,5],'pin'),h('ajisai','あじさいの髪飾り','cute','season',[6],'pin'),
a('mic','星かざりのマイク','any','level',5,'hand'),a('penlight','ペンライト','any','level',15,'hand'),a('bouquet','花束','any','level',35,'hand'),a('choker','ハートチョーカー','any','level',10,'neck'),a('starpin','星のヘアピン','any','level',10,'pin'),a('bowtie','蝶ネクタイ','any','level',20,'tie'),a('muffler','チェックマフラー','any','level',20,'muffler'),a('gold','金のトロフィー','any','level',55,'hand'),a('dango','お花見団子','any','season',[3,4,5],'hand')]},
{id:'closet-1',name:'相棒の配信クローゼット 第一弾',gacha:true,items:[
o('stadium','オンエア・スタジャン','cool','gacha'),o('radio','夜更かしラジオベスト','cool','gacha'),o('stage','星夜のステージスーツ','cool','gacha'),o('roomwear','おやすみルームウェア','any','gacha'),h('casquette','チェックのキャスケット','any','gacha',0,'hat'),a('staffpass','放送部のスタッフパス','any','gacha',0,'pass')]},
{id:'closet-2',name:'相棒の配信クローゼット 第二弾',gacha:true,items:[
o('detective','探偵のインバネスコート','cool','gacha'),o('knight','騎士団の礼装','cool','gacha'),o('astronaut','宇宙飛行士スーツ','any','gacha'),o('gamer','ゲーマーセットアップ','any','gacha'),o('wizard','魔法学院のローブ','any','gacha'),a('magnifier','探偵の虫めがね','any','gacha',0,'hand')]}];
// ガチャのレア度。RAREにないガチャの服は★1。[星, 出る確率(%), かぶったときのかけら, 交換に使うかけら]
window.RARITY=[[1,55,1,5],[2,35,2,10],[3,10,5,20]];
const RARE={'outfit-stadium':2,'outfit-radio':2,'outfit-roomwear':2,'outfit-stage':3,'outfit-detective':2,'outfit-astronaut':2,'outfit-wizard':2,'outfit-knight':3};
window.ITEMS=PACKS.flatMap(p=>p.items.map(i=>({...i,pack:p.id,...(i.how==='gacha'?{r:RARE[i.id]||1}:{})})));
window.TAGS={cute:'かわいい',cool:'かっこいい',any:'どっちでも'};

window.STAGES=[[1,'まっさらな相棒'],[5,'マイクデビュー'],[10,'おめかし解禁'],[15,'お部屋らしく'],[20,'相棒の貫禄'],[30,'ステージ衣装'],[40,'窓の外に星空'],[55,'トロフィーの棚'],[75,'特別なオーラ'],[100,'伝説の相棒']];
window.ROOM=[[2,'小さな机'],[3,'スタンドライト'],[8,'ポスター'],[12,'観葉植物'],[15,'ラグとクッション'],[18,'本棚'],[20,'キラキラエフェクト'],[27,'ソファ'],[40,'星空の見える窓'],[48,'おやつセット'],[55,'トロフィーの棚'],[75,'特別なオーラ'],[85,'流れ星のモビール']];

// 番号 名前 背景 カード 本文 差し色 グラデ4色 強調文字 ボタン文字
const T=(m,s)=>s.trim().split('\n').map(l=>{const [id,name,bg,card,ink,ac,g,st,bt]=l.split('|');return{id,name,mode:m,bg,card,ink,ac,g:g.split('/'),st,bt}});
window.THEMES=[...T('light',`
00|いつもの色|#FAF5EC|#FFFDFC|#382E37|#FFC451|#F7E8D5/#F7E8D5/#F7E8D5/#ECD9BD|#9A6A00|#4A3205
01|Porcelain|#F6F8FA|#FFFFFF|#16222E|#2E6FB7|#FFFFFF/#EAF0F6/#C9D8E8/#7FA8D9|#2E6DB4|#FFFFFF
04|Sakura|#FFF8FA|#FFFFFF|#4A2A38|#F8A9C1|#FFFCFB/#FFE9EF/#FCC9D8/#DE9BB0|#B2486C|#4A1F33
03|Matcha|#F4F6EA|#FFFFFF|#22331E|#5C7A49|#E9ECCB/#A9BC7C/#5C7A49/#22331E|#577446|#FFFFFF
06|Golden Hour|#FFF6E8|#FFFFFF|#4A2410|#E86A2C|#FFF8DC/#F2C14E/#E85D3D/#A83250|#AF5122|#000000
07|Lavender Haze|#F5F2FB|#FFFFFF|#342452|#7E5FB0|#EDE8F7/#C0AEE6/#7E5FB0/#342452|#7B5DAC|#FFFFFF
09|Coral Pop|#FFF8F2|#FFFFFF|#3D1A12|#FF6B4A|#FFF1E6/#FFC4A3/#FF7E5F/#C73E54|#B54C35|#3D1A12
10|Silver Mist|#F4F6F7|#FFFFFF|#2E383D|#5B7A8C|#F4F6F7/#C9D2D6/#7E8C94/#2E383D|#547080|#FFFFFF
12|Forest|#EDF7F2|#FFFFFF|#123C3C|#2F8F78|#DFF2EA/#8FD0B8/#2F8F78/#123C3C|#277968|#000000
14|Desert Sand|#FBF3E2|#FFFFFF|#4A2E0E|#D98A2B|#FBEED3/#F6C86B/#D98A2B/#6B3410|#9A621E|#4A2E0E
15|Arctic|#EFFAFA|#FFFFFF|#1B3350|#2E9CC4|#E6F7F7/#9ADFE3/#3E9CC4/#1B4470|#277599|#000000
17|Berry Sorbet|#FAF0F6|#FFFFFF|#3D1233|#A92A70|#F6D9E8/#D164A0/#962468/#3F0F3A|#9A2468|#FFFFFF
18|Slate Blue|#EEF2F8|#FFFFFF|#16265C|#35559E|#16265C/#35559E/#7FA0CC/#D8DEE8|#35559E|#FFFFFF
19|Citrus|#FDFDEB|#FFFFFF|#2F3A0C|#F2DC1F|#FFFDD8/#FFF07A/#C9DF4C/#6FA534|#5C7410|#33380A
20|Signature|#F7F3FA|#FFFFFF|#2B2340|#B565A7|#FFF3D6/#FF9E7D/#B565A7/#2B2D5C|#975690|#000000`),...T('dark',`
00|いつもの色|#161A30|#242A46|#F3EDF3|#FFC451|#232A4A/#232A4A/#232A4A/#1B2140|#FFD97A|#4A3205
02|Midnight Ink|#0B0E1A|#161C2E|#EDF2F7|#7FA8DC|#05070F/#0B1226/#16265C/#35559E|#7FA8DC|#000000
13|Royal Plum|#2A0A20|#3D0A2E|#FFE9F2|#FF8FBF|#FFE9F2/#FF8FBF/#D63384/#3D0A2E|#FF8FBF|#000000
05|Ocean Depth|#062A54|#0A3A6E|#EAF6FD|#3FA8D8|#7FD4E8/#1E7AB8/#0A447C/#02142A|#6FBEE2|#000000
08|Terminal|#03120A|#0A1F14|#D9FFE8|#22C55E|#0A1F14/#14532D/#22A05A/#03120A|#22C55E|#000000
11|Sunset Fire|#1E1233|#2B1B4A|#FFF3E4|#FF8A5C|#2B1B4A/#8A2F5E/#E85A4A/#FFB45E|#FF8A5C|#000000
16|Noir Gold|#0D0C0A|#1A1815|#F4E9CE|#D9A82E|#0A0A0C/#1C1A17/#4A3A14/#C9971C|#D9A82E|#000000
21|Velvet Rose|#1E0A10|#33121C|#FFEAEC|#F2708A|#2A0A14/#6A162E/#B02A48/#1C060D|#FF93A7|#000000
22|Twilight Violet|#171029|#261B42|#F1EBFF|#A98BF5|#1B1235/#3B2A78/#7A5BD0/#150D29|#BBA3FA|#000000
23|Yozakura|#1A1624|#2B2337|#FFEFF5|#F9A8C4|#1B1B3A/#4F3A68/#CF86A8/#1C162B|#F9A8C4|#3A1526
24|Aurora|#081620|#10272F|#E6FBF6|#4FE0B5|#201A55/#1F6680/#5CDDB2/#0B1B2C|#5FE3BC|#000000
25|Neon Night|#0E0A1F|#1D1538|#F4EEFF|#3FDCF2|#150D38/#5B22AE/#EA45BB/#0C0820|#5FE3F5|#000000
26|Cocoa|#1B120E|#2D201A|#F8ECE0|#E5AE86|#2A1B14/#5F3E2C/#A87552/#1A100B|#E8B690|#2A1509
27|Mint Choco|#17120F|#2B221D|#EFFBF6|#8EE3C8|#C6F3E3/#8EDCC3/#5A4236/#1F1511|#8EE3C8|#12302A
28|Moonlight|#15171B|#24272E|#EEF0F3|#BCC7D8|#1A1C21/#3E444F/#8A95A6/#121418|#C5CFDE|#1A1F27`)];

window.PERSONA={genki:'げんき',ottori:'おっとり',cool:'クール'};
// {u}=ライバー名 {m}=相棒の名前 {t}=枠名 {r}=残り時間
window.LINES={
genki:{
 morning:['おはよー{u}！今日もいっしょにがんばろ！','朝だよ朝だよ！お水のんだ？','今日はどんな一日にする？わくわく！'],
 day:['やっほー{u}！なにする？','お昼ちゃんと食べた？まだなら先にごはんね！','ちょっとだけ準備、すすめちゃう？'],
 evening:['夜の部、はじまるよー！','今日もおつかれさま！配信ある日？ない日？どっちでも最高！','のど、うるおしておこ！'],
 late:['まだ起きてたの！？わたしも起きてる！','夜ふかしさんだ〜。あと1こやったら寝よっか！'],
 any:['{u}の声、だいすき！','きせかえしてくれてもいいんだよ？ちらっ','昨日より1ミリ進んだら勝ち！','なでなで、いつでも受付中！','つかれたら休むのも、りっぱなおしごと！','{m}はね、{u}のいちばんのファンだよ！'],
 tap:['わーい！','えへへっ','もっかい！もっかい！','ぴょーん！'],pat:['ん〜、しあわせ！','なでなでだ〜！','えへへ、もっと！'],
 praise:['{u}えらい！天才！世界一！','ここに来ただけで100点満点！はなまる！','みんなに見えないところのがんばり、ぜーんぶ見てたよ！'],
 nervous:['だいじょうぶ！最初の「こんばんは」だけ言えたら、もう勝ち！','いっしょに深呼吸しよ！すって〜…はいて〜…ほら、いい顔！','うまくいかなくても、それもネタになる！最強！'],
 done:['やったー！','おしごと完了！さっすが{u}！','どんどん育っちゃうよー！'],next:['{t}まで、あと{r}！楽しみ！','次は「{t}」だね！あと{r}！'],after:['{t}、おつかれさまー！どうだった？']},
ottori:{
 morning:['おはよう、{u}。ゆっくり起きようね','いい朝だねぇ。まずはお水をひとくち','急がなくていいからね'],
 day:['こんにちは、{u}。ひと休みしてる？','ぽかぽかだねぇ。ねむたくなっちゃう','できることを、ひとつだけやろうか'],
 evening:['夜だねぇ。今日もよくがんばりました','配信の日かな。あたたかい飲みもの、用意しようね','おかえり、{u}。待ってたよ'],
 late:['もう遅いよ。おふとん、あったかいよ？','ねむれないなら、ここにいるからね'],
 any:['{u}のペースがいちばんだよ','ここは、がんばらなくてもいいお部屋','少しずつ、少しずつねぇ','なでてくれると、うれしいなぁ','お休みの日も、だいじな一日だよ','{m}は、ずっとそばにいるからね'],
 tap:['ふふっ','なあに？','びっくりしたぁ','くすぐったいねぇ'],pat:['はぁ…おちつくねぇ','そのまま、もうすこし…','うとうと…'],
 praise:['{u}は、ほんとうによくやってるよ','ちゃんと見てたよ。えらかったねぇ','今日ここに来てくれて、ありがとう'],
 nervous:['どきどきするのは、大事にしてるからだねぇ','すって…はいて…。うん、だいじょうぶ','まちがえても、みんな{u}の味方だよ'],
 done:['うん、できたねぇ','ひとつ進んだね。えらいえらい','おつかれさま、{u}'],next:['「{t}」まで、あと{r}だねぇ','{t}、あと{r}。のんびり準備しようね'],after:['「{t}」おつかれさま。お水のんでね']},
cool:{
 morning:['おはよう、{u}。顔、洗ってきなよ','早いね。いい一日になりそうだ','朝から来るとは、感心'],
 day:['来たね、{u}。何から片づける？','ひとつ終わらせたら、休憩にしよう','昼、抜いてないよね？'],
 evening:['準備はいい？こっちはいつでもいける','夜は{u}の時間だ','おかえり。今日の話、聞くよ'],
 late:['……まだ起きてるの。ほどほどにね','今日はここまで。続きは明日やろう'],
 any:['{u}ならできる。知ってるから','焦らなくていい。逃げないよ、何も','別に、待ってたわけじゃないけど','その声、武器だよ','休む判断ができるのは、強いやつだけだ','隣は空けてある。いつでもどうぞ'],
 tap:['……なに','用があるなら言いなよ','ふ、元気そうだね','おっと'],pat:['……もう少しだけなら','やめろとは言ってない','悪くない'],
 praise:['よくやってる。本当に','誰も見てなくても、ここに記録してある','胸張りなよ、{u}'],
 nervous:['緊張は準備した証拠だ。いける','一呼吸おいて。……よし、いい目だ','失敗しても次がある。隣にいるから'],
 done:['上出来','さすが。次いこうか','確認した。完璧だ'],next:['「{t}」まであと{r}。準備は？','次は「{t}」、あと{r}'],after:['「{t}」、いい配信だったんじゃない？']}};
window.TOPICS=['最近いちばん笑ったこと、なに？','コンビニでつい買っちゃうものは？','自分を食べものにたとえると？','子どものころの夢、おぼえてる？','今いちばん行きたい場所は？','朝ごはん、パン派？ごはん派？','最近買ってよかったものは？','無人島に推しと何を持っていく？','人生でいちばん恥ずかしかった話、言える範囲で！','もし1日だけ動物になれるなら？','今日の晩ごはんを発表してもらおう！','疲れた日の自分へのごほうびは？','つい集めちゃうものってある？','苦手だったけど食べられるようになったものは？'];
// 配信予定から相棒が自動で声をかける項目 [id, 名前, 何分前, セリフ]
window.PREP=[['announce','告知ポスト',1440,'明日は「{t}」！告知ポスト、出しておく？'],['thumb','サムネの確認',180,'「{t}」のサムネ、設定できてる？'],['sound','BGM・SEと飲みもの',60,'1時間前！BGMと効果音、飲みものを用意しよう'],['ready','配信まえの深呼吸',10,'もうすぐ「{t}」！いっしょに深呼吸しよ']];
