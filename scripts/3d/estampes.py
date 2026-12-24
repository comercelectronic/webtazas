#!/usr/bin/env python3
"""Treu el dibuix de les fotos de les tasses i el prepara per a la tassa 3D.

Per a cada tassa de data/catalog.json (o només les que s'indiquin):
  images/estampes/<slug>-a.webp, -b.webp   estampat pla i transparent, 10 x 9 cm (1400 x 1260 px)
  images/ninots/<slug>.webp                el dibuix sol, amb vora blanca d'adhesiu
  images/ninots/petits/<slug>.webp         el mateix, en petit
  data/ninots.json                         [ample, alt, amplada de la base]

Cal: pip install numpy opencv-python-headless pillow scipy (i, per afinar, ncnn amb els models de
Real-ESRGAN: NCNN_MODELS=/carpeta/models). Execució: python3 scripts/3d/estampes.py [slug ...]
Després: node scripts/3d/fotos.js [slug ...] i npm run build.
Si el tall del dibuix no surt bé, es pot indicar a mà a CAIXA (x0, y0, x1, y1 en l'estampat de 2800 px).
"""
import os, sys, json, numpy as np, cv2
from PIL import Image
from scipy import ndimage as nd
from concurrent.futures import ProcessPoolExecutor
W=os.path.abspath(os.path.join(os.path.dirname(__file__),'../..')); MODELS=os.environ.get('NCNN_MODELS')
CAT={p['slug']:p for p in json.load(open(W+'/data/catalog.json'))}
HEX={c['id']:c['hex'] for c in json.load(open(W+'/data/site.json'))['colors']}
def rim(im,col):
    a=im.astype(np.float32); mx=a.max(2); mn=a.min(2)
    m=(((mx-mn)>45)|(mx<110)).astype(np.uint8); m[440:]=0
    n,l,st,_=cv2.connectedComponentsWithStats(cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((9,9)))); L=sorted([tuple(int(v) for v in s) for s in st[1:] if s[4]>8000],key=lambda s:-s[2]); return L[0][:4]
def plano(slug,cara,col=None,fins=2.18):
    p=CAT[slug]; col=col or p['defaultColor']; f=f'{W}/images/tasses/{slug}/{col}-{"front" if cara=="a" else "back"}@2x.webp'
    im=np.array(Image.open(f).convert('RGB')); x,y,w,h=rim(im,col); R=w/2; cx=x+R; yb=y+h
    # ombrejat: per columnes, el gris clar més habitual del cos
    y0=int(yb+R*.02); y1=int(yb+R*fins); body=im[y0:min(y1,1190),int(x):int(x+w)].astype(np.float32)
    lum=body.min(2); sh=np.percentile(lum,88,axis=0); sh=cv2.GaussianBlur(sh[None],(0,0),9)[0]
    # desplega: treu el somriure de les línies
    s=2*R/478; N=1000; PX=R*10/4.1/N; H=int((y1-y0)/PX)
    X,Y=np.meshgrid(R*np.sin((np.arange(N)-N/2)*PX/R),np.arange(H)*PX+y0); u=np.clip(np.abs(X)/R,0,.97); k=1-np.sqrt(1-u*u)
    yy=(Y-(y-24*s))/s; sag=np.clip(7+(yy-300)*.04,5,18)*s/.393
    mx=(X+cx).astype(np.float32); my=(Y-sag*k).astype(np.float32)
    nor=im.astype(np.float32).copy(); a0,a1=int(x),int(x)+len(sh); nor[:,a0:a1]=np.clip(nor[:,a0:a1]/sh[None,:,None]*255*1.012,0,255); 
    o=cv2.remap(nor,mx,my,cv2.INTER_CUBIC,borderValue=(255,255,255)); o=np.clip(o,0,255)
    return o.astype(np.uint8),dict(x=int(x),y=int(y),w=int(w),h=int(h))
_net={}
def sr(im,model='realesr-animevideov3-x4',f=4):
    if not MODELS: return cv2.resize(im,None,fx=f,fy=f,interpolation=cv2.INTER_LANCZOS4)   # sense els models, una ampliació normal
    import ncnn
    if model not in _net:
        n=ncnn.Net(); n.opt.num_threads=1; n.load_param(f'{MODELS}/{model}.param'); n.load_model(f'{MODELS}/{model}.bin'); _net[model]=n
    H,W_=im.shape[:2]; out=np.zeros((H*f,W_*f,3),np.uint8); T=256; P=12
    for y in range(0,H,T):
        for x in range(0,W_,T):
            ya,yb,xa,xb=max(0,y-P),min(H,y+T+P),max(0,x-P),min(W_,x+T+P); t=im[ya:yb,xa:xb]
            if t.min()>250: out[y*f:min(H,y+T)*f,x*f:min(W_,x+T)*f]=255; continue
            t=cv2.copyMakeBorder(t,P,P,P,P,cv2.BORDER_REPLICATE); arr=np.ascontiguousarray((t/255.).astype(np.float32).transpose(2,0,1)); m=ncnn.Mat(arr).clone(); e=_net[model].create_extractor(); e.input('data',m); r,o=e.extract('output'); o=np.array(o).copy().transpose(1,2,0); o=o[P*f:-P*f,P*f:-P*f]
            hh,ww=min(H,y+T)-y,min(W_,x+T)-x; o=o[(y-ya)*f:(y-ya+hh)*f,(x-xa)*f:(x-xa+ww)*f]; out[y*f:(y+hh)*f,x*f:(x+ww)*f]=np.clip(o*255,0,255)
    return out

def neta(im):
    a=im.astype(np.float32); mn=a.min(2); al=np.clip((246-mn)/40,0,1)          # el gris clar de la foto no és tinta
    al*=np.clip((250-mn)/250*1.0,0,1)**0 ; t=(a-255*(1-al[...,None]))/np.maximum(al[...,None],1e-3); return np.dstack([np.clip(t,0,255),al*255]).astype(np.uint8)
def ink(im): return im.min(2)<222
def franges(m,g):
    r=m.any(1); L=[]; i=0; H=len(r)
    while i<H:
        if r[i]:
            j=i
            while j<H and r[j:j+g].any(): j+=1
            L.append((i,j)); i=j
        else: i+=1
    return L
def talla(slug,im):
    """(y0,y1,x0,x1) del dibuix en l'estampat de 2800 px d'ample"""
    m=ink(im); m[:, :120]=0; m[:, -120:]=0; m=nd.binary_opening(m,iterations=2); p=CAT[slug]
    F=[f for f in franges(m,14) if f[1]-f[0]>8]
    return m,F
def adhesiu(im,m,marge=26,alt=900):
    """im,m: retall i màscara de tinta. Omple els blancs de dins i hi posa la vora."""
    P=60; im=cv2.copyMakeBorder(im,P,P,P,P,cv2.BORDER_CONSTANT,value=(255,255,255)); m=np.pad(m,P)
    ple=nd.binary_fill_holes(nd.binary_closing(m,iterations=9)|m); d=nd.distance_transform_edt(~ple); fora=d<marge
    fora=nd.binary_fill_holes(nd.binary_opening(nd.binary_closing(np.pad(fora,40),iterations=22),iterations=8)[40:-40,40:-40]|fora)
    a=cv2.GaussianBlur(fora.astype(np.float32),(0,0),2.2); a=np.clip((a-.25)/.5,0,1)
    b=im.astype(np.float32); mn=b.min(2,keepdims=True); b=np.where(mn>232,255,b); o=np.dstack([b,a*255]).astype(np.uint8)
    ys,xs=np.where(a>.02); o=o[ys.min():ys.max()+1,xs.min():xs.max()+1]; return o
def intro_de(im,F):
    """primera franja de lletra terracota sense línies fosques: «Tu ets el meu», «Sóc un»…"""
    for k,(a,b) in enumerate(F):
        z=im[a:b].astype(int); mn=z.min(2); t=mn<170
        if t.sum()<800 or b-a<90 or b-a>420: continue
        R,G,B=z[...,0][t],z[...,1][t],z[...,2][t]; ter=((R-B>45)&(R>110)&(G<150)).mean(); fos=((R<75)&(G<75)).mean()
        xs=np.where(t.any(0))[0]; mig=abs((xs.min()+xs.max())/2-1400)
        if ter>.8 and fos<.03 and mig<260: return k
    return None
OE=W+'/images/estampes'; ON=W+'/images/ninots'; os.makedirs(OE,exist_ok=True); os.makedirs(ON,exist_ok=True)
CAIXA={'coses-que-es-veuen-millor-de-lluny':(900,640,1920,1290),'coses-que-no-serveixen-per-a-res':(1000,640,1800,1330),'coses-que-perden-el-fil':(960,1080,1980,1700),'coses-que-s-escalfen-de-seguida':(1040,1720,1760,2290),'sense-cafe-no-soc-persona':(700,800,2150,1440)}
def encaixa(v,marge=95):
    """Si l'estampat arriba massa als costats, el redueix una mica i el centra: girada, la tassa no s'ha de menjar cap lletra."""
    xs=np.where((np.array(v)[...,3]>90).any(0))[0]; x0,x1=int(xs.min()),int(xs.max())+1
    if x0>=marge and x1<=1400-marge: return v
    k=min(1,(1400-2*marge)/(x1-x0)); w,h=round(1400*k),round(1260*k); o=Image.new('RGBA',(1400,1260),(0,0,0,0)); r=v.resize((w,h),Image.LANCZOS)
    o.paste(r,(round(700-(x0+x1)/2*k),round((1260-h)*.55))); return o
def estampa(slug,c,im):
    a=neta(im); e=1400/2800; h=round(im.shape[0]*e); v=Image.fromarray(a).resize((1400,h),Image.LANCZOS); o=Image.new('RGBA',(1400,1260),(0,0,0,0)); y=0
    m=np.array(v)[...,3]>40; ys=np.where(m.any(1))[0]
    if len(ys) and ys.max()>1236: y=-(ys.max()-1236)
    if len(ys) and ys.min()+y<6:                                    # no hi cap: es redueix una mica
        k=1225/(ys.max()-ys.min()); v=v.crop((0,int(ys.min()),1400,int(ys.max())+1)).resize((round(1400*k),1225),Image.LANCZOS); o.paste(v,((1400-v.width)//2,8)); y=None
    if y is not None: o.paste(v,(0,y))
    q=np.array(o); q[q[...,3]<26]=0; t=(q[...,3]>0).astype(np.uint8); n,l,st,_=cv2.connectedComponentsWithStats(cv2.dilate(t,np.ones((21,21)))); ar=np.bincount(l.ravel(),weights=t.ravel(),minlength=n); mxa=nd.maximum(q[...,3],l,np.arange(n))
    treu=np.array([i>0 and (ar[i]<170 or mxa[i]<110) for i in range(n)]); q[treu[l]]=0   # motes soltes i ombres de la foto
    encaixa(Image.fromarray(q)).save(f'{OE}/{slug}-{c}.webp',quality=80,alpha_quality=78,method=4)
def ninot(slug,im):
    m,F=talla(slug,im); cat=CAT[slug]['category']; k=intro_de(im,F) if slug not in CAIXA and cat!='frases' else None
    if slug in CAIXA: x0,y0,x1,y1=CAIXA[slug]; z=np.zeros_like(m); z[y0:y1,x0:x1]=m[y0:y1,x0:x1]; m=z
    elif k: z=np.zeros_like(m); z[F[0][0]:F[k-1][1]]=m[F[0][0]:F[k-1][1]]; m=z
    else:
        g=cv2.dilate(m.astype(np.uint8),np.ones((7,7))); n,l,st,cn=cv2.connectedComponentsWithStats(g); ple=[(nd.binary_fill_holes(l==i).sum(),i) for i in np.argsort(-st[1:,4])[:4]+1]; b=max(ple)[1]; X,Y,A,H,_=st[b]; z=np.zeros_like(m)
        for i in range(1,n):
            cx,cy=cn[i]
            if i==b or (Y+H*.12<cy<Y+H*.97 and X-420<cx<X+A+420 and st[i,4]>900 and st[i,1]>Y-10): z|=(l==i)
        m=m&z
    ys,xs=np.where(m); y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1; o=adhesiu(im[y0:y1,x0:x1],m[y0:y1,x0:x1],marge=24)
    v=Image.fromarray(o); f=min(760/v.height,820/v.width,1); v=v.resize((round(v.width*f),round(v.height*f)),Image.LANCZOS); v.save(f'{ON}/{slug}.webp',quality=86,alpha_quality=90,method=6)
    a=np.array(v)[...,3]>128; H=v.height; r=a[int(H*.80):int(H*.98)]; w=[np.ptp(np.where(t)[0])+1 if t.any() else 0 for t in r]; base=max(w)/v.width
    return [v.width,v.height,round(float(base),3)]
def fa(s):
    p=CAT[s]; r=None
    for c in 'ab':
        if c=='b' and not p['images'].get('back'): continue
        o,_=plano(s,c); toca=(o[-14:].min(2)<190).sum()>20
        if toca: o,_=plano(s,c,fins=2.36); o[-30:]=255                 # el text arriba fins a baix: s'agafa més alçada
        o[:18]=255; o[-6:]=255; v=sr(o); v=np.array(Image.fromarray(v).resize((2800,round(v.shape[0]*.7)),Image.LANCZOS)); estampa(s,c,v)
        if c=='a':
            r=ninot(s,v); t=Image.open(f'{ON}/{s}.webp'); t.thumbnail((200,210),Image.LANCZOS); t.save(f'{ON}/petits/{s}.webp',quality=82,method=6)
    return s,r
if __name__=='__main__':
    os.makedirs(ON+'/petits',exist_ok=True); L=sys.argv[1:] or [s for s,p in CAT.items() if p.get('defaultColor')]
    with ProcessPoolExecutor() as e: R=list(e.map(fa,L))
    f=W+'/data/ninots.json'; D=json.load(open(f)) if os.path.exists(f) else {}
    D.update({s:n for s,n in R if n}); json.dump(dict(sorted(D.items())),open(f,'w'),indent=0,ensure_ascii=False); print(len(R),'tasses')
