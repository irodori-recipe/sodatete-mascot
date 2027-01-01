# 気分のお顔（app/js/mood.js）で使う、口を消した小さい絵（img/nm-*.webp）と、口の場所（data/face.js）を作る
# 使い方：python3 scripts/build_faces.py 　（head-*.webp を描き直した時だけ。numpy と Pillow が必要）
import json,re,pathlib,numpy as np
from PIL import Image,ImageFilter
A=pathlib.Path(__file__).resolve().parent.parent/'app'
G=json.loads(re.search(r'COMPANION_GEO=(\{.*?\}\});?',(A/'data/companions.js').read_text('utf8'),re.S).group(1))
# 目の高さからの位置：[よこ半分, 上, 下, 新しい口の高さ]。None は、口を消さない子（いぬ・ペンギン）
def box(n):
    if n=='iromaru-rainbow':return 56,-25,165,50
    if n.startswith('bear'):return 64,18,70,44
    if n=='cat-black':return 62,49,90,66
    if n=='cat-white':return 68,22,68,50
    if n.startswith('cat'):return 62,31,68,50
    if n=='dog-black':return 62,37,66,58
    if n=='dog-cream':return 66,40,80,62
    if n=='dog-brown':return None,0,0,74
    if n.startswith('penguin'):return None,0,0,42
    return 66,14,78,46
F={}
for n,g in G.items():
    hw,t,b,my=box(n);cx=(g['eyes'][0][0]+g['eyes'][1][0])/2;ey=g['eyes'][0][1]
    if hw is None:F[n]=[0,0,0,0,my];continue
    im=Image.open(A/f'img/head-{n}.webp').convert('RGBA');k=im.width/1200
    c=[round(v*k) for v in(cx-hw,ey+t,cx+hw,ey+b)];a=np.asarray(im.crop(c)).astype(float)[...,:3]
    med=np.median(a.reshape(-1,3),0);d=a-med;m=np.abs(d).max(2)>(14 if n=='dog-black' else 24)
    if n=='cat-orange':m&=d.sum(2)<0 # ひげ（白い線）は残す
    if n=='cat-white':m&=a.mean(2)<190 # 鼻（ピンク）は残す
    m=np.array(Image.fromarray((m*255).astype('uint8')).filter(ImageFilter.MaxFilter(5)))>0
    m[0]=m[-1]=False;m[:,0]=m[:,-1]=False;f=a.copy();f[m]=med
    for _ in range(1200):
        q=(np.roll(f,1,0)+np.roll(f,-1,0)+np.roll(f,1,1)+np.roll(f,-1,1))/4;f[m]=q[m]
    Image.fromarray(np.dstack([f,m*255.]).clip(0,255).astype('uint8'),'RGBA').save(A/f'img/nm-{n}.webp',quality=90,method=6)
    F[n]=[round(c[0]/k,1),round(c[1]/k,1),round((c[2]-c[0])/k,1),round((c[3]-c[1])/k,1),my]
(A/'data/face.js').write_text('// scripts/build_faces.py が自動生成。口を消した絵の場所 [x, y, 幅, 高さ, 目から口までの高さ]\nwindow.FACE='+json.dumps(F,separators=(',',':'))+';\n','utf8')
