// 色と素材をえらぶ画面。家具を動かす画面の下に出る
import {FIN,chip,parse} from './finish.js';
const W=['oak','walnut','cherry','ash','white','gray','black'],pre=p=>W.map(k=>p+k),
  LIST={wall:['plaster','stucco','fabric','brick',...pre('pn-'),'concrete'],floor:[...pre('st-'),...pre('hb-'),'tile','carpet','tatami','concrete'],etc:[...W,'linen','boucle','velvet','leather','knit','matte','gloss','metal']};
// テーマの素材。お菓子・スタジオの家具では、はじめに並べる
const SW=['biscuit','waffle','chocobar','sprinkle','candy','berry','dots'],ST=['quilt','carbon','hairline','punch','foam','glow'];
const soft=['linen','boucle','velvet','leather','knit','matte','gloss','metal'],FIRST={cloth:[...soft,...W],plaid:[...soft,...W],rug:[...soft,...W]};
// えらべる色。名前は読み上げ用
const COL=[['ffffff','白'],['f3ead9','生成り'],['ddd0ba','ベージュ'],['b9ab97','グレージュ'],['8c8982','グレー'],['4a4a4c','チャコール'],['232323','黒'],['8a5a3c','茶色'],['b5694c','テラコッタ'],['c98a6e','サーモン'],['e3b9b4','くすみピンク'],['a94a4f','えんじ'],['d9a94a','からし'],['efdc9b','クリームイエロー'],['a8b48c','セージ'],['5f7355','オリーブ'],['2f5a48','深緑'],['a9c4c9','水色'],['5f7a94','くすみブルー'],['2f3f5c','紺'],['a99bbd','ラベンダー'],['6b4f73','すみれ']];
export function panel(root,P,o){
  const box=root.querySelector('#r3-fin');let k=null,id='',un=()=>{},t=0,gen=0,tint='',picked=false;
  const el=(n,p={},...c)=>{const e=document.createElement(n);for(const a in p)a in e?e[a]=p[a]:e.setAttribute(a,p[a]);e.append(...c);return e},cur=()=>P.list(k).find(e=>e.id===id),
    blink=()=>{un();clearTimeout(t);const f=P.flash(k,id);un=()=>{f();un=()=>{};o.quick()};t=setTimeout(()=>un(),420);o.quick()},
    put=v=>{un();P.set(k,id,v);o.save();o.done();draw()};
  // 見本の絵は、1つずつ間をあけて描く（画面が止まらないように）
  const paint=(L,g)=>{const c=L.shift();if(!c||g!==gen)return;const x=c.getContext('2d'),q=chip(c.dataset.f);x.drawImage(q,0,0);if(c.dataset.c){x.globalCompositeOperation='multiply';x.fillStyle=c.dataset.c;x.fillRect(0,0,60,60);x.globalCompositeOperation='source-over'}setTimeout(()=>paint(L,g),0)};
  function draw(focus){
    const L=P.list(k),e=cur()||L[0];id=e.id;const s=parse(e.shown),mine=!!e.now,keep=[...box.querySelectorAll('.r')].map(r=>r.scrollLeft),old=document.activeElement?.dataset?.id;tint=s?.c||tint||(e.color==='#ffffff'?'ddd0ba':e.color.slice(1));
    const base=e.role==='wall'?LIST.wall:e.role==='floor'?LIST.floor:FIRST[e.role]||LIST.etc,cv=[],Y=P.dyes(k),ids=Y?.theme==='sweets'?[...SW,...base,...ST]:Y?.theme==='studio'?[...ST,...base,...SW]:[...base,...SW,...ST];
    const btn=(key,p,...c)=>{const b=el('button',p,...c);b.dataset.id=key;return b};
    box.replaceChildren(
      el('div',{className:'r h'},el('b',{},o.name(k)+'の色と素材'),btn('back',{onclick:()=>api.close(true)},'できた')),
      ...(k==='walls'?[el('div',{className:'r',role:'group','aria-label':'お部屋の見た目'},...[['','かわいい見た目'],['real','リアルな見た目']].map(([v,n])=>{const b=btn('look'+v,{onclick:()=>{if((P.fin.look||'')!==v)o.redo(v)}},n);b.setAttribute('aria-pressed',(P.fin.look||'')===v);return b}))]:[]),
      ...(Y?[el('div',{className:'r',role:'group','aria-label':'いろちがい'},...[{id:'',name:'はじめの色',dots:Y.first},...Y.list].map(d=>{const b=btn('d-'+d.id,{className:'d',onclick:()=>{un();P.dye(k,d.id);o.save();o.done();draw()}},el('i',{},...d.dots.map(c=>{const s=el('s');s.style.background='#'+c;return s})),d.name);b.setAttribute('aria-pressed',Y.now===d.id);return b}),btn('dall',{onclick:()=>{un();P.dye(k,Y.now,true);o.save();o.done();draw()}},'お部屋ぜんぶをこの色に'))]:[]),
      el('div',{className:'r',role:'group','aria-label':'ぬりかえる所'},...L.map(p=>{const b=btn('p-'+p.id,{onclick:()=>{id=p.id;tint='';picked=false;draw();blink()}},p.name);b.setAttribute('aria-pressed',p.id===id);return b}),
        ...(mine?[btn('reset',{onclick:()=>put('')},'もとにもどす')]:[]),...(mine&&/^(wood|dark)$/.test(e.role)?[btn('same',{onclick:()=>{un();P.same('wood',e.now);o.save();o.done();draw()}},'家具の木をぜんぶこれに')]:[])),
      el('div',{className:'r',role:'group','aria-label':'素材'},...ids.map(f=>{const c=el('canvas',{width:60,height:60});c.dataset.f=f;if(FIN[f].tint)c.dataset.c='#'+(FIN[f].c&&!picked?FIN[f].c:tint);if(!FIN[f].make){const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,60,60);if(f==='glow'){const g=x.createRadialGradient(30,30,4,30,30,38);g.addColorStop(0,'#fff');g.addColorStop(1,'#777');x.fillStyle=g;x.fillRect(0,0,60,60)}else if(f!=='matte'){const g=x.createLinearGradient(0,0,60,60);g.addColorStop(.2,'#cfcfcf');g.addColorStop(.42,'#fff');g.addColorStop(.6,f==='metal'?'#8a8a8a':'#dcdcdc');x.fillStyle=g;x.fillRect(0,0,60,60)}}cv.push(c);const b=btn('f-'+f,{className:'m',onclick:()=>put(FIN[f].tint?f+':'+(FIN[f].c&&!picked?FIN[f].c:tint):f)},c,el('span',{},FIN[f].name));b.setAttribute('aria-pressed',s?.d.id===f);return b})),
      (()=>{const on=!!s?.d.tint,use=c=>{tint=c;picked=true;put(s.d.id+':'+c)},pick=el('input',{type:'color',value:'#'+tint,'aria-label':'好きな色をえらぶ'});pick.onchange=()=>use(pick.value.slice(1).toLowerCase());return el('div',{className:'r'+(on?'':' off'),role:'group','aria-label':'色'},...COL.map(([c,n])=>{const b=btn('c-'+c,{className:'c','aria-label':n,onclick:()=>use(c)});b.style.background='#'+c;b.setAttribute('aria-pressed',on&&s.c===c);return b}),el('label',{className:'c',title:'好きな色'},pick))})());
    const R=[...box.querySelectorAll('.r')];if(!focus)R.forEach((r,i)=>{r.scrollLeft=keep[i]||0});else for(const r of R){const b=r.querySelector('[aria-pressed=true]');if(b)r.scrollLeft=b.offsetLeft-r.offsetLeft-90}
    if(old)box.querySelector(`[data-id="${old}"]`)?.focus({preventScroll:true});paint(cv,++gen)}
  const api={get on(){return!!k},open(n){if(!P.has(n))return;k=n;id='';tint='';picked=false;root.classList.add('dye');draw(true);box.querySelector('[data-id=back]').focus({preventScroll:true});if(n!=='walls')blink()},
    close(all){if(!k)return;un();clearTimeout(t);gen++;k=null;root.classList.remove('dye');box.replaceChildren();if(all)o.shut()}};return api}
