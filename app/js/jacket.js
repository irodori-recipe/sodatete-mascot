// 曲のファイルに入っているジャケット画像をとり出す（MP3 の ID3 と、M4A の covr）。端末の外には出さない
const jkAt=(b,s,from=0,to=b.length)=>{for(let i=from;i<=to-s.length;i++){let k=0;while(k<s.length&&b[i+k]===s.charCodeAt(k))k++;if(k===s.length)return i}return-1};
// 画像のはじまりのしるし（JPEG・PNG・WebP）をさがす
const jkImg=(b,from,to)=>{for(let i=from;i<Math.min(to,b.length-12);i++)if((b[i]===255&&b[i+1]===216&&b[i+2]===255)||(b[i]===137&&b[i+1]===80&&b[i+2]===78&&b[i+3]===71)||(jkAt(b,'RIFF',i,i+4)===i&&jkAt(b,'WEBP',i+8,i+12)===i+8))return i;return-1};
const jkUnsync=b=>{const o=new Uint8Array(b.length);let n=0;for(let i=0;i<b.length;i++){o[n++]=b[i];if(b[i]===255&&b[i+1]===0)i++}return o.subarray(0,n)};
async function jacketRaw(f){const read=async(a,z)=>new Uint8Array(await f.slice(a,z).arrayBuffer()),MAX=30*1048576,h=await read(0,16);if(h.length<16)return null;
  if(jkAt(h,'ID3')===0){const size=(h[6]&127)<<21|(h[7]&127)<<14|(h[8]&127)<<7|h[9]&127;if(size>MAX)return null;let b=await read(10,10+size);if(h[5]&128)b=jkUnsync(b);
    const id=h[3]===2?'PIC':'APIC';for(let p=jkAt(b,id);p>=0;p=jkAt(b,id,p+4)){const i=jkImg(b,p+6,p+700);if(i<0)continue;const d=b.subarray(i);return h[3]===4&&!(h[5]&128)&&b[p+9]&2?jkUnsync(d):d}return null}
  if(jkAt(h,'ftyp')!==4)return null;
  for(let at=0,n=0;at<f.size&&n<200;n++){const q=await read(at,at+16);if(q.length<8)return null;const v=new DataView(q.buffer);let s=v.getUint32(0);if(s===1&&q.length>15)s=v.getUint32(8)*2**32+v.getUint32(12);else if(s===0)s=f.size-at;if(s<8)return null;
    if(jkAt(q,'moov')===4){if(s>MAX)return null;const b=await read(at,at+s);for(let p=jkAt(b,'covr');p>=0;p=jkAt(b,'covr',p+4)){if(jkAt(b,'data',p+8,p+12)<0)continue;const len=new DataView(b.buffer).getUint32(p+4),i=jkImg(b,p+20,p+40);if(i>=0)return b.subarray(i,p+4+len)}return null}at+=s}return null}
// 小さな正方形にして返す。ジャケットがない曲や、読めない画像は null
async function jacketOf(f){try{const d=await jacketRaw(f);if(!d)return null;const b=await createImageBitmap(new Blob([d],{type:d[0]===255?'image/jpeg':d[0]===137?'image/png':'image/webp'})),n=240,k=Math.min(b.width,b.height),c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,n,n);x.drawImage(b,(b.width-k)/2,(b.height-k)/2,k,k,0,0,n,n);b.close?.();return await new Promise(r=>c.toBlob(r,'image/jpeg',.86))}catch(e){console.warn(e);return null}}
// 前から入っている曲にも、BGMの画面をひらいたときに、うしろで1曲ずつつける
const jkSeen=new Set();let jkBusy=false;
async function jacketFill(){if(jkBusy)return;jkBusy=true;let n=0;try{for(const t of [...S.bgm]){if(!t.file||t.img||jkSeen.has(t.file))continue;jkSeen.add(t.file);const r=await DB.get('files',t.file),f=r?.blob||(r?.buf&&new Blob([r.buf])),j=f&&await jacketOf(f);if(!j)continue;const id=await putFile(j,'ジャケット'),now=S.bgm.find(x=>x.id===t.id&&x.file===t.file&&!x.img);if(!now){dropFile(id);continue}now.img=id;n++}}catch(e){console.warn(e)}finally{jkBusy=false}
  if(n){save();const y=$('#rows');if(y&&$('.sheet [data-a="bgadd"]'))y.innerHTML=bgRows();const p=$('#lbp');if(p)p.innerHTML=lbPick();bgUI()}}
