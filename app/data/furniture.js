// お部屋の模様がえ。家具を増やすときは、ここに足して img/room/ に「番号.webp」を置く
// 置く場所。[番号, 名前]
window.RM_SLOTS=[['wall','壁'],['floor','床'],['window','窓'],['out','窓の外'],['frame','額の絵'],['sofa','ソファ・ベッド'],['table','テーブル'],['snack','おやつ'],['shelf','棚'],['lamp','ライト'],['plant','植物'],['rug','ラグ'],['cushion','クッション'],['trophy','飾り棚'],['mobile','モビール']];
// ガチャの種類。1つのテーマに、置く場所がひととおり入る
window.RM_PACKS=[['sweets','お菓子のお部屋'],['studio','モノトーンのスタジオ']];
// [置く場所, 名前, レア度, 番号（なければ「テーマ-置く場所」）]。同じ場所に2つ以上あるときは、まとめて置くと先に書いたものを使う
window.FURN=Object.entries({
sweets:[['sofa','ビスケットのソファ',3],['window','ビスケットの窓',3],['shelf','板チョコの棚',2],['lamp','カップケーキのライト',2],['plant','キャンディの木',2],['wall','いちごミルクの壁',2],['floor','ビスケットの床',2],['table','クッキーのテーブル',1],['snack','ココアといちごタルト',1],['frame','アイスクリームの絵',1],['rug','ワッフルのラグ',1],['cushion','マカロンのクッション',1],['trophy','ウエハースの飾り棚',1],['mobile','クッキーのモビール',1],['out','桜の丘',2,'out-spring'],['out','夏の海',2,'out-summer'],['frame','クリームソーダの絵',1,'art-soda'],['frame','花束の絵',1,'art-flower']],
studio:[['sofa','黒レザーのソファ',3],['window','黒い窓',3],['shelf','レコードの棚',2],['lamp','黒いスタンドライト',2],['plant','グレーの観葉植物',2],['wall','明るいグレーの壁',2],['floor','グレーの板の床',2],['table','黒い丸テーブル',1],['snack','コーヒーとチーズケーキ',1],['frame','夜の街の絵',1],['rug','白いラインのラグ',1],['cushion','ネイビーのクッション',1],['trophy','マイクの飾り棚',1],['mobile','銀の星のモビール',1],['out','雪の森',2,'out-winter'],['out','紅葉の野原',2,'out-autumn'],['frame','マイクの絵',1,'art-mic'],['frame','月と星の絵',1,'art-moon']]
}).flatMap(([pack,L])=>L.map(([slot,name,r,id=pack+'-'+slot])=>({id,pack,slot,name,r})));
// いっしょにもらえる家具。ベッドは2Dでも、ソファのかわりに置ける（js/room.js の RMBED）。ほかは3Dのお部屋だけの家具。対になる家具は room3d/src/room.js の SLOT と同じ
window.RM_PLUS={sweets:{sofa:'いちごクリームのベッド',shelf:'ビスケットの配信デスクと、ハートのいす',trophy:'板チョコの引き出し',plant:'ペロペロキャンディの花だん',table:'マカロン色のスツール2つ',cushion:'キャンディのびん'},studio:{sofa:'黒いレザーのベッド',shelf:'黒い配信デスクと、まわるいす',trophy:'レコードプレーヤーの棚',plant:'白い花の花だん',table:'白と黒のスツール',cushion:'レコードの箱'}};
