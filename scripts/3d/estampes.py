#!/usr/bin/env python3
"""Treu l'estampat de les fotos antigues de cada tassa i el deixa pla, per a la tassa 3D i les fotos noves.

Surt images/estampes/<tassa>-a.webp (davant) i -b.webp (darrere): transparent, 10 x 9 cm (1400 x 1260 px).
Cal: pip install numpy opencv-python-headless pillow scipy (i, per afinar, ncnn amb els models de
Real-ESRGAN: NCNN_MODELS=/carpeta/models). Execució: python3 scripts/3d/estampes.py [tassa ...]
Si ja tens el disseny original d'una tassa, no cal: desa'l directament amb aquesta mida i aquest nom.
Ara només serveix per a les frases fetes: les altres 52 tasses surten de scripts/estampes/render.js; aquí no les passis.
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

OE=W+'/images/estampes'; os.makedirs(OE,exist_ok=True)
def neta(im):
    a=im.astype(np.float32); mn=a.min(2); al=np.clip((246-mn)/40,0,1)          # el gris clar de la foto no és tinta
    al*=np.clip((250-mn)/250*1.0,0,1)**0 ; t=(a-255*(1-al[...,None]))/np.maximum(al[...,None],1e-3); return np.dstack([np.clip(t,0,255),al*255]).astype(np.uint8)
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
def fa(s):
    p=CAT[s]
    for c in 'ab':
        if c=='b' and not p['images'].get('back'): continue
        o,_=plano(s,c); toca=(o[-14:].min(2)<190).sum()>20
        if toca: o,_=plano(s,c,fins=2.36); o[-30:]=255                 # el text arriba fins a baix: s'agafa més alçada
        o[:18]=255; o[-6:]=255; v=sr(o); v=np.array(Image.fromarray(v).resize((2800,round(v.shape[0]*.7)),Image.LANCZOS)); estampa(s,c,v)
    return s
if __name__=='__main__':
    L=sys.argv[1:] or [s for s,p in CAT.items() if p.get('defaultColor')]
    with ProcessPoolExecutor() as e: print(len(list(e.map(fa,L))),'tasses')
