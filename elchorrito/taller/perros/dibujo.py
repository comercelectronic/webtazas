import cv2,numpy as np
from PIL import Image
C=lambda h:np.array([int(h[i:i+2],16) for i in(0,2,4)],np.float32)
def haz(k,ink,mid,luz,t=.56):
    o=Image.open(f'oi/rec/V-{k}.png')
    if k=='golden-3':o=o.crop((int(o.width*.2),0,o.width,o.height))
    if k=='frances-108':o=o.crop((0,0,o.width,int(o.height*.84)))
    if k=='labrador-9':o=o.crop((0,0,o.width,int(o.height*.94)))
    o=o.resize((1500,int(1500*o.height/o.width)),Image.LANCZOS)
    A=np.asarray(o).astype(np.float32);al=np.clip((A[...,3]/255-.35)/.4,0,1);H,W=al.shape;rs=np.random.RandomState(4)
    rgb=A[...,:3]*al[...,None]+128*(1-al[...,None]);g=cv2.cvtColor(rgb.astype(np.uint8),cv2.COLOR_RGB2GRAY)
    v=g[al>.9];lo,hi=np.percentile(v,[1,98]);g=np.clip((g-lo)/(hi-lo),0,1);med=np.median(g[al>.9]);g=g**(np.log(t)/np.log(max(med,.05)))
    g=cv2.createCLAHE(2.2,(5,5)).apply((g*255).astype(np.uint8)).astype(np.float32)/255
    kk=np.zeros((21,21),np.float32)
    for i in range(21):kk[20-i,i]=1/21
    tr=cv2.filter2D(rs.randn(H,W).astype(np.float32),-1,kk);tr/=tr.std()
    b=cv2.GaussianBlur(1-g,(0,0),13);lin=1-np.clip(g/(1-b+1e-3),0,1)
    m=np.clip((.80-cv2.GaussianBlur(g,(0,0),2)+tr*.07)/.22,0,1)
    d=np.clip(lin*1.7+np.clip((.46-g+tr*.06)/.26,0,1),0,1)
    c=C(luz)*(1-m[...,None])+C(mid)*m[...,None]
    # color real del perro (lengua, ojos, hocico) sobre las tintas
    sv=cv2.bilateralFilter(rgb.astype(np.uint8),9,45,9);h=cv2.cvtColor(sv,cv2.COLOR_RGB2HSV).astype(np.float32);h[...,1]=np.clip(h[...,1]*1.5,0,255);h[...,2]=np.clip(255*(g*.72+.3),0,255)
    c=c*.5+cv2.cvtColor(h.astype(np.uint8),cv2.COLOR_HSV2RGB).astype(np.float32)*.5
    d=np.clip(lin*1.5+np.clip((.36-g+tr*.05)/.30,0,1),0,1)*.96
    c=c*(1-d[...,None])+C(ink)*d[...,None]
    # contorno de pegatina
    p=30;al=cv2.copyMakeBorder(al,p,0,p,p,cv2.BORDER_CONSTANT);c=cv2.copyMakeBorder(c,p,0,p,p,cv2.BORDER_REPLICATE)
    s=cv2.GaussianBlur((al>.5).astype(np.float32),(0,0),5);s=(s>.5).astype(np.uint8);s=cv2.dilate(s,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(43,43)));s=np.clip((cv2.GaussianBlur(s.astype(np.float32),(0,0),4)-.5)*4+.5,0,1)
    c=c*al[...,None]+C('fffaf0')*(1-al[...,None]);a=np.maximum(al,s)
    Image.fromarray(np.dstack([c,a*255]).astype('uint8')).save(f'oi/rec/V-c-{k}.png');print(k,c.shape)
haz('chihuahua-29','2a1a1f','f0803c','fff1d6')
haz('frances-108','1d2142','e39a5c','fff3e0',.58)
haz('golden-3','3a1620','f2913d','ffedc4')
haz('labrador-9','24151a','a8573a','ffd9b0')
