// ZIPを端末の中だけで読む。危ない中身や大きすぎるものは、読み込む前に断る
const MB=1048576,LIMIT={zip:100*MB,total:300*MB,files:2000,image:20*MB,side:4096,px:16e6,text:MB};
const CRCT=Uint32Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0});
const crc32=u=>{let c=0xffffffff;for(let i=0;i<u.length;i++)c=CRCT[(c^u[i])&255]^(c>>>8);return(c^0xffffffff)>>>0};
class PackError extends Error{}
async function readZip(file){
  if(file.size>LIMIT.zip)throw new PackError('ZIPが大きすぎます（100MBまで）');
  if(typeof DecompressionStream==='undefined')throw new PackError('このブラウザはZIPを開けません。ブラウザを新しくするか、展開した画像を直接選んでください');
  const tail=new Uint8Array(await file.slice(Math.max(0,file.size-65557)).arrayBuffer()),tv=new DataView(tail.buffer);let p=tail.length-22;
  while(p>=0&&tv.getUint32(p,true)!==0x06054b50)p--;
  if(p<0)throw new PackError('ZIPファイルとして開けませんでした。ダウンロードが途中で止まっていないか確認してください');
  const n=tv.getUint16(p+10,true),size=tv.getUint32(p+12,true),off=tv.getUint32(p+16,true);
  if(n>LIMIT.files)throw new PackError(`ZIPの中のファイルが多すぎます（${LIMIT.files}個まで）`);
  if(off+size>file.size)throw new PackError('ZIPがこわれているようです');
  const cd=new Uint8Array(await file.slice(off,off+size).arrayBuffer()),v=new DataView(cd.buffer),out=[],seen=new Set();let q=0,total=0;
  for(let i=0;i<n;i++){
    if(q+46>cd.length||v.getUint32(q,true)!==0x02014b50)throw new PackError('ZIPがこわれているようです');
    const flag=v.getUint16(q+8,true),method=v.getUint16(q+10,true),crc=v.getUint32(q+16,true),cs=v.getUint32(q+20,true),us=v.getUint32(q+24,true),nl=v.getUint16(q+28,true),xl=v.getUint16(q+30,true),cl=v.getUint16(q+32,true),attr=v.getUint32(q+38,true),lo=v.getUint32(q+42,true),raw=cd.subarray(q+46,q+46+nl);q+=46+nl+xl+cl;
    let name;try{name=new TextDecoder('utf-8',{fatal:true}).decode(raw)}catch{name=new TextDecoder('shift_jis').decode(raw)}
    name=name.normalize('NFC');if(/^__MACOSX\/|(^|\/)\.DS_Store$/.test(name))continue;
    if(/^[\/\\]|^[a-z]:|\\|[\x00-\x1f]|(^|\/)\.\.?(\/|$)|\/\//i.test(name)||(attr>>>28)===10)throw new PackError('安全に開けないファイルが入っているため、読み込みを中止しました');
    if(name.endsWith('/'))continue;
    if(/\.(zip|html?|js|exe|bat|cmd|com|sh|app|dmg|apk|jar|scr|msi)$/i.test(name))throw new PackError(`「${name.split('/').pop()}」が入っているため、読み込みを中止しました${/zip$/i.test(name)?'。先に展開して、中のZIPを選んでください':''}`);
    if(flag&1)throw new PackError('パスワードつきのZIPは読み込めません');
    const key=name.toLowerCase();if(seen.has(key))throw new PackError('同じ名前のファイルが重なっているため、読み込みを中止しました');seen.add(key);
    if((total+=us)>LIMIT.total)throw new PackError('展開すると大きすぎます（合計300MBまで）');
    out.push({name,method,crc,cs,us,lo});
  }
  const read=async e=>{
    if(e.us>LIMIT.image)throw new PackError(`「${e.name.split('/').pop()}」が大きすぎます（1枚20MBまで）`);
    const h=new DataView(await file.slice(e.lo,e.lo+30).arrayBuffer());if(h.byteLength<30||h.getUint32(0,true)!==0x04034b50)throw new PackError('ZIPがこわれているようです');
    const s=e.lo+30+h.getUint16(26,true)+h.getUint16(28,true),body=file.slice(s,s+e.cs);let u;
    if(e.method===0)u=new Uint8Array(await body.arrayBuffer());
    else if(e.method===8){const r=body.stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();u=new Uint8Array(e.us);let at=0;
      try{for(;;){const{done,value}=await r.read();if(done)break;if(at+value.length>e.us){r.cancel();throw 0}u.set(value,at);at+=value.length}}catch{throw new PackError('ZIPの中身がこわれているようです')}if(at!==e.us)throw new PackError('ZIPの中身がこわれているようです')}
    else throw new PackError('対応していない圧縮方式のZIPです');
    if(crc32(u)!==e.crc)throw new PackError('ZIPの中身がこわれているようです');return u};
  return{entries:out,read};
}
// 画像の種類と大きさをヘッダーから調べる
function sniff(u){
  const v=new DataView(u.buffer,u.byteOffset,u.byteLength);
  if(u.length>24&&v.getUint32(0)===0x89504e47)return{mime:'image/png',w:v.getUint32(16),h:v.getUint32(20)};
  if(u[0]===0xff&&u[1]===0xd8)return{mime:'image/jpeg'};
  if(u.length>12&&v.getUint32(0)===0x52494646&&v.getUint32(8)===0x57454250)return{mime:'image/webp'};
  return null;
}
