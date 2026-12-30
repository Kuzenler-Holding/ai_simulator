import sys,random
from props import *
def LR(k,v): return {f'{p}{sd}{q}':v for p,q in [k.split('*')] for sd in ('l','r')}
def E(k,v): return {f'{p}{sd}{q}':v for p,q in [k.split('*')] for sd in ('left','right')}
WIDE={**E('eye-*-opened-up',.7)}
HAPPY={**E('eyebrows-*-inner-up',.35),'mouth-corner-puller':1.15,'mouth-part-later':.4,**E('eyebrows-*-up',.45),**E('eye-*-slit',.22)}
SMIRK={'mouth-corner-puller':.8,'eyebrows-right-extern-up':.6,'eyebrows-right-up':.6,'eye-left-slit':.12}
WORRY={**E('eyebrows-*-inner-up',1.3),**E('eye-*-opened-up',.3),'mouth-depression':.75,'mouth-compression':.25}
SHOCK={**E('eyebrows-*-up',1.),**E('eyebrows-*-inner-up',.6),**E('eye-*-opened-up',.75),'mouth-open':.35}
DOUBT={'eyebrows-left-up':1.1,'eyebrows-left-inner-up':.4,'eyebrows-right-down':.15,**E('eye-*-opened-up',.3),'mouth-compression':.4,'mouth-depression':.25,'mouth-corner-puller':.2}
CROSS={**E('eyebrows-*-down',.45),'mouth-depression':1.,'mouth-compression':.5,**E('eye-*-slit',.12)}
DEAD={**E('eye-*-slit',.4),**E('eyebrows-*-inner-up',.6),**E('eyebrows-*-up',.25),'mouth-depression':.2}
WARM={'mouth-corner-puller':.8,**E('eyebrows-*-inner-up',.5),**E('eye-*-slit',.15)}
TEE=dict(outfit='male_casualsuit06')
def tee(c): return dict(outfit='male_casualsuit06',outfitv=dict(use='solid',tint=c))
def fab(o,c,sat=1,val=1): return dict(outfit=o,outfitv=dict(tint=c,sat=sat,val=val))
def dye(c,val=1,sat=1): return dict(dye=1,tint=c,val=val,sat=sat)
SUIT='male_elegantsuit01'
def chest(dy,z=.0,x=0):
    "a point on the front of the body, dy decimetres under the eyes"
    F=frame();P=F['P'][:13380] if SH['fit'] is None else np.r_[F['P'][:13380],SH['fit'][0]];y=F['eye'][1]-dy;m=(np.abs(P[:,1]-y)<.14)&(np.abs(P[:,0]-x)<.2);return np.array([x,y,P[m][:,2].max()+z])
B='spine01'
def lanyard(col=(.6,.12,.08),card=(.85,.85,.8),long=3.3):
    m=flat('ln',col,.7);b=chest(long,.42);
    for s in(-1,1): tube([(s*.55,b[1]+long-1.95,chest(2.0)[2]-.75),(s*.62,b[1]+1.0,chest(2.4,.38,s*.5)[2]),(s*.25,b[1]+.5,b[2]+.0),(0,b[1]+.1,b[2])],.0035,m,B)
    boxy((0,b[1]-.35,b[2]+.02),(.058,.003,.08),flat('cd',card,.4),bone=B);boxy((0,b[1]-.2,b[2]+.06),(.026,.002,.03),flat('cp',(.25,.3,.35),.5),bone=B)
def capm(): 
    F=frame();P=F['P'];return F,P,skinmask()
def cap(col,brim=None,lo=.62,off=.16,rib=False,badge=None,tilt=.22,thick=.004):
    F,P,m=capm();y0=F['eye'][1]+(F['top']-F['eye'][1])*lo*.75;c=m&(P[:,1]>y0+(P[:,2]-F['eye'][2]+.9)*tilt)
    shell(c,off,flat('cap',col,.9,bump=.5,scale=700),thick=thick,relax=5)
    if rib: 
        pass
    if brim:
        z=F['front'];w=F['w']*.8;me=[]
        n=14;V=[]
        for a in range(n+1):
            t=-1+2*a/n;x=t*w;zz=F['eye'][2]+.25-abs(t)**2.2*.75;yy=y0+.12+(zz-F['eye'][2]+.9)*tilt-abs(t)**2*.05
            V+=[(x,yy,zz-.12),(x*.97,yy-.16-.10*(1-t*t),zz+.75*(1-t*t)**.6)]
        f=[];[f.extend([2*a,2*a+1,2*a+3,2*a+2]) for a in range(n)]
        o=mesh('brim',cv(np.array(V)),np.full(n,4),np.array(f),np.arange(4*n),np.zeros((4*n,2)));o.data.materials.append(flat('br',brim,.35));q=o.modifiers.new('t','SOLIDIFY');q.thickness=.004;o.modifiers.new('s','SUBSURF').render_levels=2;follow(o)
    if badge: ball((0,y0+.55,F['front']-.02),.016,flat('bdg',badge,.25,metal=1),(1,.4,1.2))
def hood(col,up=True):
    F,P,m=capm();mt=flat('hood',col,.95,bump=.6,scale=500)
    if up:
        c=(P[:,1]>F['bot']-.9)&(np.arange(len(P))<13380)&((P[:,2]<F['eye'][2]-.62)|(P[:,1]>F['eye'][1]+.85))&((np.abs(P[:,0])<F['w']*1.3))&(P[:,1]>F['bot']-.7);shell(c,.34,mt,thick=.014,relax=9)
    else:
        y=F['bot']-.55;torus((0,y,F['eye'][2]-1.35),.085,.034,mt,(18,0,0),(1.05,.95,.9),B)
def scarf(col):
    F=frame();m=flat('sc',col,.95,bump=.8,scale=400);y=F['bot']-.45
    for k in range(3): torus((0,y-k*.2,F['eye'][2]-1.0),.066+k*.007,.017,m,(10-k*7,k*5-4,k*40),(1,1,1),B)
def beret(col):
    F=frame();m=flat('be',col,.95,bump=.6,scale=600);ball((.28,F['top']+.02,F['eye'][2]-.72),.128*F['w']/.95,m,(1.05,1.05,.36),(-14,16,0));torus((0,F['top']-.33,F['eye'][2]-.72),F['w']*.083,.009,m,(-10,8,0));tube([(.35,F['top']+.42,F['eye'][2]-.75),(.4,F['top']+.7,F['eye'][2]-.8)],.004,m)
def pencil(p,rot,L=.15,col=(.75,.5,.1),r=.0042):
    bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=L,location=pt(p),rotation=[math.radians(a) for a in rot]);o=bpy.context.object;o.data.materials.append(flat('pn',col,.4));follow(o)
def chain(col=(.8,.55,.15),r=.0035,d=2.9,pend=None):
    b=chest(d,.12);F=frame();m=flat('ch',col,.25,metal=1);
    tube([(-.62,b[1]+d-1.95,F['eye'][2]-1.0),(-.62,b[1]+.6,chest(d-.6,.14,-.5)[2]),(0,b[1],b[2]),(.62,b[1]+.6,chest(d-.6,.14,.5)[2]),(.62,b[1]+d-1.95,F['eye'][2]-1.0)],r,m,B)
    if pend: ball((0,b[1]-.12,b[2]+.06),pend,m,(1,.25,1))
def pods():
    F=frame();m=flat('pod',(.9,.9,.9),.2)
    for s in(-1,1): tube([(s*F['w']*.86,F['eye'][1]-.12,F['eye'][2]-.72),(s*F['w']*.88,F['eye'][1]-.42,F['eye'][2]-.62)],.0048,m)
def fuzz(col,L=.05,n=9000,seed=4,lo=.55,curl=4,r=.0005,front=.55):
    "short natural hair"
    F,P,m=capm();c=m&(P[:,1]>F['eye'][1]+lo-(P[:,2]<F['eye'][2]-.9)*1.1+0*P[:,0])&((P[:,2]<F['eye'][2]-front)|(P[:,1]>F['eye'][1]+(F['top']-F['eye'][1])*.62));p,d,q=sample(c,n,seed);strands(p,d+q.normal(0,.25,d.shape),L*q.uniform(.7,1.1,n),col,r,curl=curl,seed=seed,grav=.1)
def flattop(col,H=.7):
    F,P,m=capm();q=np.random.default_rng(1);c=m&(P[:,1]>F['eye'][1]+(F['top']-F['eye'][1])*.6);p,d,q=sample(c,16000,5);t=F['top']+H;l=np.maximum(.08,(t-p[:,1]));strands(p,np.tile([0,1.,0],(len(p),1))+np.c_[p[:,0]*.12,np.zeros(len(p)),(p[:,2]-F['eye'][2]+.8)*.1]+q.normal(0,.05,p.shape),l*q.uniform(.9,1,len(p)),col,.0008,curl=9,grav=0,seed=3);fuzz(col,.06,7000,lo=.45)
def tuft(p,D,L,col,n=400,spread=.12,r=.0006,curl=2,seed=9,grav=.6):
    q=np.random.default_rng(seed);X=np.array(p)+q.normal(0,spread,(n,3));strands(X,np.array(D)+q.normal(0,.25,(n,3)),L*q.uniform(.6,1.1,n),col,r,curl=curl,seed=seed,grav=grav)
def bun(p,r,col):
    F=frame();ball(p,r*.92,flat('bn',tuple(c*.6 for c in col),.8));q=np.random.default_rng(3);n=6000;D=q.normal(0,1,(n,3));D/=np.linalg.norm(D,axis=1,keepdims=True);X=np.array(p)+D*r*10*.9;T=np.cross(D,[.3,1,.2]);strands(X,T+D*.25,np.full(n,r*9),col,.0007,curl=2,grav=.0,seed=3)
YC='young_caucasian_male';MC='middleage_caucasian_male'
def cs(k): return LR('cheek/*-cheek-'+k,1.)
# id: (args, extra objects, expressions neutral/pleased/worried, turn)
C={
'boss':(dict(age=.45,skin=MC,eyes='ice',brow='eyebrow009',hair='short04',hairv=dye((.62,.6,.58),.75,.1),**tee((.03,.03,.035)),sl={'head/head-rectangular':.8,'chin/chin-prominent-incr':1,'chin/chin-width-incr':.8,'nose/nose-scale-vert-incr':.4,'head/head-scale-vert-incr':.4}),
  lambda:(neck((.012,.012,.014)),sleeves((.012,.012,.014)),headset(mic=True,cups=False),glasses((.5,.52,.55),R=.2,r=.0012,shape='sq',metal=1)),{**SMIRK,'mouth-part-later':.3},{**HAPPY,'mouth-part-later':.9,**E('eye-*-opened-up',.5)},{**CROSS,'eyebrows-left-up':.5}),
'trent':(dict(age=.05,skin='young_caucasian_male2',eyes='lightblue',brow='eyebrow007',hair='culturalibre_hair_05',hairv=dye((.85,.6,.32),1.1),**fab('male_casualsuit01',(.75,.9,1),.6,1.5),sl={'chin/chin-prominent-incr':1.2,'chin/chin-width-incr':1.2,'chin/chin-cleft-incr':1,'head/head-square':.7,'neck/neck-scale-horiz-incr':.7}),
  lambda:(pods(),lanyard((.05,.35,.4))),{'mouth-corner-puller':1.0,'mouth-part-later':.8,'eyebrows-right-up':.9,**E('eye-*-opened-up',.25)},{**HAPPY,'mouth-part-later':1.1,'mouth-corner-puller':1.4},WORRY),
'director':(dict(sex='female',age=.5,skin='middleage_caucasian_female',eyes='grey',brow='eyebrow004',hair='toigo_blunt_bob_with_bangs',hairv=dye((.32,.22,.2),.6,.8),outfit='toigo_female_suit',outfitv=dict(tint=(.62,.3,.26),val=1.1),sl={'head/head-invertedtriangular':.7,'head/head-fat-decr':.5,'nose/nose-scale-vert-incr':.6,'nose/nose-point-up':.4,'mouth/mouth-scale-horiz-decr':.5}),
  lambda:glasses((.35,.05,.05),R=.19,drop=.3,fwd=.36),{'mouth-compression':.7,'eyebrows-left-up':.9,**E('eye-*-slit',.25),'mouth-depression':.3},{**WARM,'eyebrows-left-up':.9},{**WORRY,'mouth-open':.05}),
'raj':(dict(race={'caucasian':.45,'asian':.25,'african':.3},age=.15,skin='middleage_african_male',skinv=dict(val=2.5,sat=.8),eyes='brown',brow='eyebrow012',hair='short01',hairv=dye((.06,.05,.05),.4,.4),**tee((.12,.16,.2)),sl={'head/head-oval':.6,'nose/nose-scale-vert-incr':.6,'nose/nose-hump-incr':.5,**LR('eyes/*-eye-bag-incr',1.3)}),
  lambda:(beard((.016,.012,.01),.09,11000,.02),headset((.03,.03,.035),(.8,.35,.1),mic=False),lanyard((.7,.12,.05))),{**DEAD,'eyebrows-right-up':.8},{**SMIRK,'mouth-part-later':.4},{**WORRY}),
'dad':(dict(age=.62,weight='max',skin=MC,eyes='brown',brow='eyebrow009',hair=None,hairv=dye((.3,.24,.2),.5),**fab('male_casualsuit03',(.6,.85,.8),.35,1.5),sl={'head/head-round':.7,'nose/nose-volume-incr':1.2,'nose/nose-scale-horiz-incr':.8,**LR('ears/*-ear-scale-incr',.9),'neck/neck-double-incr':.8}),
  lambda:(sidehair((.09,.07,.055)),beard((.07,.05,.04),.0,10,only=True,stache=.3,r=.0007),glasses((.5,.38,.12),R=.21,r=.0014,shape='sq',metal=1)),{**E('eyebrows-*-inner-up',.6),'eyebrows-right-up':.6,'mouth-compression':.3},{**HAPPY},{**WORRY}),
'mom':(dict(sex='female',age=.55,skin='middleage_caucasian_female',eyes='brown',brow='eyebrow006',hair='toigo_curled_under_bob',hairv=dye((.42,.25,.17),.7),outfit='mindfront_kimono',outfitv=dict(tint=(.8,.5,.55),sat=.7),sl={'head/head-round':.9,'head/head-fat-incr':.4,**cs('volume-incr'),'nose/nose-point-up':.5}),
  lambda:(under((.75,.7,.6)),chain((.85,.85,.8),.006,2.2)),{**WARM,**E('eyebrows-*-inner-up',1.1)},{**HAPPY},{**WORRY,'mouth-open':.2}),
'granny':(dict(sex='female',age=.95,skin='old_caucasian_female',eyes='blue',brow='eyebrow006',hair='rehmanpolanski_hair_bun_brown',hairv=dict(dye=1,sat=.06,val=.8),outfit='toigo_female_suit',outfitv=dict(sat=.9,val=.9,tint=(.75,.35,.5)),big=1.4,eye=1.2,sl={'head/head-round':1.,'head/head-fat-incr':.7,**cs('volume-incr'),**LR('cheek/*-cheek-bones-incr',.7),'nose/nose-volume-incr':.9,'nose/nose-point-up':.8,'chin/chin-height-decr':.5}),
  lambda:(bun((.0,frame()['top']+.14,frame()['eye'][2]-1.15),.05,(.62,.62,.6)),pencil((.12,frame()['top']+.3,frame()['eye'][2]-1.1),(10,68,20),.17,(.02,.02,.03))),{'mouth-corner-puller':.7,'eyebrows-right-up':.8,**E('eye-*-slit',.1)},{'mouth-corner-puller':1.2,**E('eye-*-slit',.2),**E('eyebrows-*-inner-up',.5),'eyebrows-right-up':.7},{**WORRY,'mouth-open':0}),
'uncle':(dict(age=.55,weight='max',skin=MC,eyes='green',brow='eyebrow012',hair='short04',hairv=dye((.18,.13,.1),.5),outfit='toigo_cut_out_dress' if 0 else 'male_casualsuit03',outfitv=dict(tint=(1,.75,.4),sat=1.5,val=1.6),sl={'head/head-round':.6,'head/head-fat-incr':1,'neck/neck-double-incr':1.2,'nose/nose-scale-horiz-incr':.8,'nose/nose-hump-incr':.6,'chin/chin-width-incr':.5}),
  lambda:(chain((.85,.58,.15),.006,2.7,.016),beard((.05,.04,.035),.03,9000,.1,curl=0,r=.0003,stache=False),shades(True)),{**SMIRK,'mouth-part-later':.5},{**HAPPY,'mouth-part-later':1.1},{**CROSS,'mouth-open':.2}),
'kid':(dict(sex='female',race='african',age=-.95,skin='young_african_female',skinv=dict(val=2.4,sat=.82),eyes='brown',brow='eyebrow001',hair=None,hairv=dye((.05,.04,.04),.5),**tee((.85,.55,.15)),big=1.34,eye=1.3,sl={'head/head-round':.8,'head/head-fat-incr':.5,**cs('volume-incr'),'nose/nose-point-up':.6}),
  lambda:(puffs((.012,.009,.008)),pencil((-frame()['w']*.95,frame()['eye'][1]+.45,frame()['eye'][2]-.5),(70,0,-15),.13)),{**E('eyebrows-*-up',.6),**E('eyebrows-*-inner-up',1.),'mouth-corner-puller':.9,'mouth-part-later':.3},{**HAPPY,'mouth-part-later':1,**E('eyebrows-*-inner-up',1.)},{**WORRY,'mouth-open':0}),
'professor':(dict(sex='female',race='african',age=.55,skin='middleage_african_female',skinv=dict(val=2.3,sat=.82),eyes='darkbrown',brow='eyebrow004',hair=None,hairv=dye((.1,.09,.09),.5),outfit='toigo_female_double-breasted_suit',outfitv=dict(tint=(.62,.7,.42),val=1.1),sl={'head/head-oval':.6,'cheek/l-cheek-bones-incr':.8,'cheek/r-cheek-bones-incr':.8}),
  lambda:(wrap((.18,.055,.02)),glasses((.02,.02,.02),R=.23,r=.003),earrings((.8,.55,.15),.02)),{'eyebrows-right-up':1.1,'eyebrows-right-inner-up':.8,'eyebrows-left-inner-up':.5,**E('eye-*-slit',.1),'mouth-compression':.4},{**WARM,'mouth-corner-puller':1},{**WORRY}),
'friend':(dict(race='asian',age=0,skin='young_asian_male',eyes='darkbrown',brow='eyebrow001',hair='short02',hairv=dye((.12,.1,.1),.5),**tee((.8,.42,.12)),sl={'head/head-oval':.4,**cs('volume-incr'),'nose/nose-point-up':.4}),
  lambda:(cap((.40,.10,.05),lo=.28,off=.2,thick=.014,tilt=.18),sleeves((.4,.14,.035))),{'mouth-corner-puller':.8,**E('eyebrows-*-up',.4),**E('eyebrows-*-inner-up',.9)},{**HAPPY,'mouth-open':.3},{**WORRY}),
'rosa':(dict(sex='female',race={'caucasian':.7,'african':.3},age=.5,weight='max',skin='middleage_caucasian_female',skinv=dict(val=.82,sat=1.1),eyes='darkbrown',brow='eyebrow010',hair='ponytail01',hairv=dye((.08,.06,.06),.5),outfit='male_worksuit01',outfitv=dict(tint=(.5,.75,.85),sat=.6),sl={'head/head-round':.8,**cs('volume-incr'),'chin/chin-width-incr':.4}),
  lambda:(cap((.32,.42,.42),lo=.34,off=.2,thick=.01,tilt=.25),earrings((.8,.55,.15),.012)),{'eyebrows-left-up':.8,'mouth-corner-puller':.35,**E('eye-*-slit',.15)},{**HAPPY,'mouth-part-later':1},{**CROSS,**E('eyebrows-*-inner-up',.8)}),
'barber':(dict(race='african',age=.25,muscle='max',skin='middleage_african_male',skinv=dict(val=2.3,sat=.8),eyes='darkbrown',brow='eyebrow011',hair=None,hairv=dye((.05,.04,.04),.4),**fab('male_casualsuit01',(1,.95,.85),.15,2.2),sl={'head/head-square':.7,'chin/chin-width-incr':.7}),
  lambda:(flattop((.03,.022,.018),.42),beard((.03,.022,.018),.085,14000,-.02,curl=6,r=.0005)),{**SMIRK},{**HAPPY,'mouth-part-later':1},{**WORRY}),
'suit':(dict(age=.28,skin=MC,eyes='grey',brow='eyebrow009',hair='short04',hairv=dict(dye=1,sat=1,val=.3,tint=(.6,.4,.28)),outfit=SUIT,eye=1.3,sl={'head/head-oval':.8,'head/head-scale-vert-incr':.9,'head/head-fat-decr':.6,'nose/nose-scale-vert-incr':.8,'nose/nose-scale-depth-incr':.9,'nose/nose-hump-incr':.9,'nose/nose-point-down':.5,'chin/chin-prominent-decr':.6,**LR('ears/*-ear-scale-incr',1.),**LR('ears/*-ear-wing-incr',1.2),**LR('eyes/*-eye-bag-incr',1.2)}),
  lambda:papers(),{**E('eyebrows-*-inner-up',1.2),**E('eyebrows-*-up',.4),'mouth-corner-puller':.5},{**HAPPY,**E('eyebrows-*-inner-up',1.)},{**WORRY,**E('eyebrows-*-inner-up',1.4)}),
'stranger':(dict(age=0,weight='min',skin='young_caucasian_male2',eyes='brown',brow='eyebrow012',hair='short02',hairv=dye((.1,.1,.12),.5),**tee((.1,.115,.15)),sl={'head/head-fat-decr':.9,'head/head-invertedtriangular':.8,**LR('eyes/*-eye-bag-incr',1.4)}),
  lambda:(hood((.014,.017,.026)),sleeves((.014,.017,.026))),{**E('eye-*-slit',.35),'mouth-corner-puller':.35,'eyebrows-right-up':.6},{**SMIRK,'mouth-corner-puller':1.2,'mouth-part-later':.4},{**CROSS}),
'guru':(dict(age=.15,skin=YC,eyes='bluegreen',brow='eyebrow007',hair=None,hairv=dye((.3,.17,.1),.6),**tee((.42,.36,.26)),sl={'head/head-oval':.8,'nose/nose-scale-vert-incr':.6,'chin/chin-height-incr':.5}),
  lambda:(slick((.1,.05,.025),(0,frame()['top']+.1,frame()['eye'][2]-1.15)),bun((0,frame()['top']+.22,frame()['eye'][2]-1.05),.036,(.1,.05,.025)),beard((.1,.05,.025),.3,14000,.05,point=.8,curl=2),headset(cups=False,band=False),chain((.25,.12,.05),.006,3.0,.014)),{**E('eyebrows-*-up',.8),'mouth-corner-puller':.7,**E('eye-*-slit',.25)},{**HAPPY},{**WORRY}),
'client':(dict(sex='female',age=.12,skin='young_caucasian_female2',eyes='green',brow='eyebrow002',hair='toigo_inverted_bob',hairv=dye((.95,.78,.5),1.),outfit='toigo_female_suit',outfitv=dict(tint=(.95,.8,.35),val=4,sat=1),sl={'head/head-diamond':.5,'nose/nose-scale-horiz-decr':.5,**LR('cheek/*-cheek-bones-incr',.7)}),
  lambda:(shades(True,(.1,.05,.02)),earrings((.8,.55,.15),.024)),{'mouth-corner-puller':.8,'eyebrows-left-up':1,'eyebrows-right-down':.2},{**HAPPY,'mouth-part-later':1},{**CROSS,**E('eye-*-opened-up',.6)}),
'white_collar':(dict(age=.3,skin=YC,eyes='blue',brow='eyebrow001',hair='short02',hairv=dye((.34,.22,.15),.6),outfit=SUIT,outfitv=dict(val=1.5,tint=(.62,.75,1)),eye=1.26,sl={'head/head-oval':.5,'chin/chin-prominent-decr':.4,**LR('eyes/*-eye-bag-incr',1.5),**LR('ears/*-ear-wing-incr',.7)}),
  lambda:lanyard((.08,.2,.5)),{**DEAD,'mouth-corner-puller':.35},{**HAPPY,'mouth-part-later':.7,**E('eyebrows-*-inner-up',.6)},{**WORRY}),
'student':(dict(sex='female',race={'african':.6,'caucasian':.4},age=0,skin='young_african_female',skinv=dict(val=2.8,sat=.8),eyes='brownlight',brow='eyebrow001',hair=None,hairv=dye((.6,.3,.15),.8),**fab('male_casualsuit05',(.55,.7,1.),.8,1.7),sl={'head/head-round':.4,'nose/nose-point-up':.4}),
  lambda:(cloud((.33,.10,.03)),straps((.45,.27,.05)),pencil((frame()['w']*1.0,frame()['eye'][1]+.6,frame()['eye'][2]-.4),(65,10,20),.15)),{**E('eyebrows-*-inner-up',1.2),**E('eyebrows-*-up',.3),'mouth-corner-puller':.6},{**HAPPY,'mouth-part-later':1,**E('eyebrows-*-inner-up',1.)},{**WORRY}),
'neet':(dict(age=0,weight='average',skin='young_caucasian_male2',eyes='lightblue',brow='eyebrow012',hair='culturalibre_hair_05',hairv=dye((.33,.24,.17),.6),**tee((.16,.2,.15)),sl={'head/head-oval':.4,**LR('eyes/*-eye-bag-incr',1.7),'chin/chin-prominent-decr':.5}),
  lambda:(hood((.028,.04,.024),False),sleeves((.028,.04,.024)),glasses((.02,.02,.02),R=.235,r=.0032,shape='sq'),beard((.09,.06,.04),.05,1500,-.1,curl=1,r=.0003,stache=False),headset((.02,.025,.025),(.2,.9,.5))),{**DEAD},{**HAPPY,**E('eye-*-opened-up',.5)},{**WORRY}),
'bro':(dict(race={'caucasian':.7,'african':.3},age=.05,muscle='max',skin=YC,skinv=dict(val=.98,sat=1.02),eyes='brown',brow='eyebrow007',hair='short04',hairv=dye((.12,.08,.06),.5),**tee((.9,.9,.92)),sl={'chin/chin-prominent-incr':1,'chin/chin-width-incr':1,'head/head-square':.4,'neck/neck-scale-horiz-incr':1}),
  lambda:(vest((.03,.04,.06)),shades(False),chain((.9,.62,.15),.007,2.9,.026),beard((.03,.02,.015),.035,9000,-.02,curl=0,r=.00035,stache=False),pods()),{'mouth-corner-puller':.7,'eyebrows-right-up':1.},{**HAPPY,'mouth-part-later':1.2,'mouth-corner-puller':1.4},{**WORRY,'mouth-open':.3}),
'artist':(dict(sex='female',age=.0,skin='young_caucasian_female',eyes='green',brow='eyebrow002',hair='toigo_inverted_bob_with_bangs',hairv=dye((.12,.12,.15),.6),outfit='male_worksuit01',outfitv=dict(tint=(.85,.62,.42),sat=.4),sl={'head/head-oval':.3,'nose/nose-point-up':.6}),
  lambda:(beret((.33,.035,.03)),scarf((.36,.04,.04)),paint()),{**E('eyebrows-*-inner-up',.8),'mouth-pursing':.2},{**HAPPY,'mouth-part-later':.8},{**WORRY}),
'retiree':(dict(age=.97,skin='old_caucasian_male',eyes='blue',brow='eyebrow009',hair=None,hairv=dye((.85,.85,.82),1.2,.05),**fab('male_casualsuit05',(1.3,.75,.45),1,1.3),big=1.36,sl={'head/head-oval':.4,'nose/nose-volume-incr':1.1,'nose/nose-scale-vert-incr':.4,**LR('ears/*-ear-scale-incr',1.1),**cs('volume-incr')}),
  lambda:(sidehair((.65,.65,.62)),beard((.7,.7,.67),.0,10,only=True,stache=.42,r=.0008),postcap(),glasses((.5,.38,.15),R=.19,r=.0014,drop=.12,metal=1)),{**E('eyebrows-*-up',.7),'mouth-corner-puller':.4},{**HAPPY,'mouth-part-later':.6},{**WORRY,'mouth-open':.1}),
'agent':(dict(age=.2,outfit=SUIT,outfitv=dict(val=1.3,tint=(.7,.85,.9)),nohead=1),None,{},{},{}),
}
BROW=dict(boss=(.16,.15,.14),trent=(.30,.17,.07),granny=(.5,.5,.48),kid=(.012,.009,.008),raj=(.012,.01,.008),barber=(.01,.008,.008),guru=(.07,.035,.018),retiree=(.65,.65,.62),suit=(.07,.045,.03),client=(.28,.18,.08),student=(.13,.045,.015),bro=(.03,.02,.015),dad=(.06,.045,.035),uncle=(.04,.03,.025),mom=(.10,.055,.035),director=(.08,.05,.045),professor=(.02,.016,.014),friend=(.02,.016,.015),rosa=(.025,.018,.015),stranger=(.02,.02,.022),white_collar=(.10,.06,.035),neet=(.09,.06,.04),artist=(.02,.018,.022))
def brows(id,col):
    "real hairs where the brow is, thicker and flatter than life"
    from PIL import Image
    m,a,V=proxy(item('eyebrows',id)['file'],SH['rest']);T_=np.array(Image.open(A+'textures/'+item('eyebrows',id)['material']['diffuse']).convert('RGBA'))[...,3]/255.;f=[];o=0;fv=a['faceVerts'];fu=a['faceUVs']
    f=np.asarray(fv).reshape(-1,4);g=np.asarray(fu).reshape(-1,4);uv=a['uvs'].reshape(-1,2);q=np.random.default_rng(5);ar=np.linalg.norm(np.cross(V[f[:,2]]-V[f[:,0]],V[f[:,3]]-V[f[:,1]]),axis=1);n=8000;fem=C[SH['id']][0].get('sex')=='female';i=q.choice(len(f),n,p=ar/ar.sum());u,v=q.random((2,n,1));b=lambda Z,k:(1-u)*(1-v)*Z[k[:,0]]+u*(1-v)*Z[k[:,1]]+u*v*Z[k[:,2]]+(1-u)*v*Z[k[:,3]]
    p=b(V,f[i]);t=b(uv,g[i]);k=T_[np.clip(((1-t[:,1])*T_.shape[0]).astype(int),0,T_.shape[0]-1),np.clip((t[:,0]*T_.shape[1]).astype(int),0,T_.shape[1]-1)]>.3;p=p[k];e=frame()['eye'];x=np.abs(p[:,0])-.3
    p[:,1]+=q.normal(0,.012,len(p))-(np.clip(x,-.1,1)-.2)*.32+.02;p[:,2]+=.012;s=np.sign(p[:,0]);strands(p,np.c_[s,.35-np.clip(x,0,.7)*.9,np.full(len(p),.12)-np.clip(x,0,1)*.45]+q.normal(0,.12,p.shape),q.uniform(.05,.09,len(p))*(.7 if fem else 1),col,.0004,grav=0,curl=0,seed=5)
def slick(col,to,n=26000):
    "hair combed back into a bun"
    F,P,m=capm();e=F['eye'];c=m&(P[:,1]>e[1]+(F['top']-e[1])*.62-np.clip(e[2]-.45-P[:,2],0,2)*1.5);shell(c,.02,flat('sk',tuple(x*.6 for x in col),.8),relax=2);p,d,q=sample(c,n,3);D=np.array(to)-p;D/=np.linalg.norm(D,axis=1,keepdims=True);D=D-(D*d).sum(1)[:,None]*d+d*.16;strands(p+d*.03,D+q.normal(0,.04,D.shape),q.uniform(.3,.5,n),col,.0006,grav=0,curl=0,seed=3)
def sidehair(col):
    F,P,m=capm();c=m&(P[:,2]<F['eye'][2]-.8)&(P[:,1]>F['eye'][1]-.55)&(P[:,1]<F['eye'][1]+.72)&(np.abs(P[:,0])<F['w']*.98)&~((P[:,2]>F['eye'][2]-1.35)&(P[:,1]<F['eye'][1]+.18)&(np.abs(P[:,0])>F['w']*.6));p,d,q=sample(c,9000,6);strands(p,d*.8+[0,-.5,-.6]+q.normal(0,.2,d.shape),.32*q.uniform(.6,1.1,len(p)),col,.0006,curl=2,seed=6)
def shades(up,col=(.012,.013,.015)):
    F=frame();glasses((.02,.02,.02),R=.25,r=.003,shape='sq',lens=(.012,.013,.016),push=.98 if up else 0,fwd=.3 if not up else .28)
def postcap():
    F=frame();e=F['eye'];b=(.03,.065,.14);cap(b,brim=(.008,.01,.014),badge=(.85,.6,.18),lo=.55,off=.17,tilt=.14,thick=.008);m=flat('pc',b,.85,bump=.4,scale=600);ball((0,F['top']+.08,e[2]-.75),F['w']*.112,m,(1,1.08,.3),(12,0,0));torus((0,F['top']-.12,e[2]-.72),F['w']*.098,.004,flat('pg',(.75,.5,.15),.4,metal=.6),(12,0,0))
def puffs(col):
    F=frame();fuzz(col,.06,16000,lo=.42,curl=6,front=.35)
    for s in(-1,1): fluff((s*F['w']*.95,F['top']+.05,F['eye'][2]-.95),.062,col); torus((s*F['w']*.68,F['top']-.18,F['eye'][2]-.95),.02,.007,flat('tie',(.5,.06,.04),.5),(0,s*45,0))
def fluff(p,r,col,n=11000,k=.45,curl=9,sc=(1,1,1),sr=.0006):
    q=np.random.default_rng(7);D=q.normal(0,1,(n,3));D/=np.linalg.norm(D,axis=1,keepdims=True);ball(p,r*.86,flat('fl',tuple(c*.35 for c in col),1),(sc[0],sc[2],sc[1]));strands(np.array(p)+D*r*10*.8*np.array(sc),D+q.normal(0,.3,D.shape),r*10*k*q.uniform(.6,1.1,n),col,sr,curl=curl,grav=.05,seed=7)
def cloud(col):
    F=frame();e=F['eye'];w=F['w'];t=F['top'];fuzz(col,.12,8000,lo=.6,curl=8)
    for i,(x,y,z,r) in enumerate([(0,t+.08,e[2]-.75,.08),(-.75,t-.05,e[2]-.75,.075),(.75,t-.05,e[2]-.75,.075),(-1.15,e[1]+.45,e[2]-1.0,.07),(1.15,e[1]+.45,e[2]-1.0,.07),(0,t-.2,e[2]-1.7,.1),(-.35,t+.1,e[2]-.25,.05),(.4,t+.12,e[2]-.28,.05),(-1.1,e[1]-.25,e[2]-1.2,.062),(1.1,e[1]-.25,e[2]-1.2,.062)]): fluff((x*w/1.0,y,z),r,col,7000,.4,10)
def wrap(col):
    F,P,m=capm();mt=flat('wr',col,.85,bump=.7,scale=350);cap(col,lo=.3,off=.14,tilt=.25,thick=.01);e=F['eye'];
    for k in range(3): torus((0,F['top']-.18+k*.24,e[2]-1.05-k*.16),.09-k*.016,.024,mt,(-22+k*4,(-1)**k*6,0))
    ball((0,F['top']+.42,e[2]-1.45),.055,mt,(1,1,.8))
def earrings(col,r):
    F=frame();m=flat('er',col,.25,metal=1)
    for s in(-1,1): torus((s*F['w']*.93,F['eye'][1]-.62-r*8,F['eye'][2]-.95),r,.0022,m,(90,0,60))
def straps(col):
    m=flat('st',col,.8,bump=.5,scale=500);F=frame()
    for s in(-1,1):
        P=[];y0=F['eye'][1]
        for dy in(2.05,2.4,2.9,3.5,4.2): c=chest(dy,.16,s*.95);P.append(c)
        P=[P[0]+[0,.12,-.9]]+P
        for off in(-.13,0,.13): tube([p+[off,0,0] for p in P],.009,m,B)
def onfit(test,off,mt,thick=.01,relax=1):
    V,a=SH['fit'];f=a['faceVerts'].reshape(-1,4) if (np.asarray(a['faceSizes'])==4).all() else None
    if f is None: print('NO QUADS'); return
    n=np.cross(V[f[:,2]]-V[f[:,0]],V[f[:,3]]-V[f[:,1]]);N=np.zeros_like(V)
    for k in range(4): np.add.at(N,f[:,k],n)
    N/=np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-9);m=test(V);k=f[m[f].all(1)];u,inv=np.unique(k,return_inverse=True);X=V[u]+N[u]*off
    o=mesh('of',cv(X),np.full(len(k),4),inv.ravel(),np.arange(inv.size),np.zeros((inv.size,2)));o.data.materials.append(mt);q=o.modifiers.new('t','SOLIDIFY');q.thickness=thick;q.offset=1;o.modifiers.new('s','SUBSURF').render_levels=2;o.parent=SH['e']
def vest(col):
    F=frame();mt=flat('vs',col,.6,bump=.3,scale=200);e=F['eye']
    onfit(lambda V:(np.abs(V[:,0])<1.55)&(V[:,1]<e[1]-1.7)&~((V[:,2]>e[2]-1.1)&(np.abs(V[:,0])<.3+np.clip(e[1]-1.7-V[:,1],0,9)*.13)),.1,mt,.022)
def sleeves(col):
    P=SH['P'];Q=pose(P,REST);c0=C[SH['id']][0]['outfitv']['tint'];mt=flat('sl',tuple(x*.723 for x in c0),.95,bump=.4,scale=500);f=BA['faceVerts'].reshape(-1,4);a=W[:,[i for b,i in BI.items() if 'upperarm' in b or 'lowerarm' in b]].sum(1);k=f[((a>.45)&(np.arange(len(P))<13380))[f].all(1)];S=SH['rest'];SH['rest']=Q;N=normals(Q);SH['rest']=S;u,inv=np.unique(k,return_inverse=True)
    o=mesh('slv',cv(Q[u]+N[u]*.07),np.full(len(k),4),inv.ravel(),np.arange(inv.size),np.zeros((inv.size,2)));o.data.materials.append(mt);o.modifiers.new('s','SUBSURF').render_levels=2;o.parent=SH['e']
def under(col):
    F=frame();P=F['P'];c=(np.arange(len(P))<13380)&(P[:,1]<F['eye'][1]-2.35)&(P[:,1]>F['eye'][1]-4.6)&(np.abs(P[:,0])<.75)&(P[:,2]>F['eye'][2]-1.6);shell(c,.03,flat('un',col,.9),B)
def neck(col):
    F=frame();P=F['P'];c=(np.arange(len(P))<13380)&(P[:,1]<F['bot']-.22)&(P[:,1]>F['bot']-1.3)&(np.abs(P[:,0])<.95);shell(c,.09,flat('tn',col,.95,bump=.4,scale=500),B,thick=.006,relax=3)
def papers():
    q=random.Random(3);b=chest(3.6,.75);m=flat('pp',(.78,.76,.7),.8)
    for i in range(26): boxy((q.uniform(-.1,.1),b[1]-1.6+i*.075,b[2]+.3),(.23,.17,.0045),m,(0,0,q.uniform(-7,7)),B,0)
def paint():
    F=frame();P=F['P'];i=np.argmin(np.linalg.norm(P[:13380]-[F['w']*.5,F['eye'][1]-.55,F['eye'][2]],axis=1));c=(np.linalg.norm(P-P[i],axis=1)<.17)&skinmask();shell(c,.012,flat('pt',(.05,.4,.42),.35),relax=2)
REST={'upperarm01.L':(0,0,-36),'upperarm01.R':(0,0,36)}
def person(id,mood,turn=-14,rz=-16):
    a,extra,n,p,w=C[id];SH['id']=id;a=dict(a);a['big']=a.get('big',1.32)*1.07;a['eye']=a.get('eye',1.22)*1.17;a['sl']={k:v*(.3 if 'eye-bag' in k else .6 if 'fat-decr' in k else 1.3) for k,v in a.get('sl',{}).items()};w5={'shock':{**SHOCK,'mouth-open':.42},'doubt':DOUBT};ex=dict({'neutral':n,'pleased':p,'worried':w,**w5}[mood]);bw=a.get('brow');a['brow']=None
    # nobody glares: soft brows, relaxed lids, no teeth in a smile
    if mood in('neutral','pleased'): ex.pop('mouth-part-later',0);ex.pop('mouth-open',0)  # a closed smile is the warm one
    if mood=='pleased': ex['mouth-corner-puller']=max(ex.get('mouth-corner-puller',0),1.25)
    for k,m in(('mouth-part-later',.32),('mouth-retraction',.5),('eye-left-slit',.8),('eye-right-slit',.8)):
        if k in ex: ex[k]*=m
    if mood in('neutral','pleased'):
        for k in('eyebrows-left-inner-up','eyebrows-right-inner-up'): ex[k]=max(ex.get(k,0),.4)
        ex['mouth-corner-puller']=max(ex.get('mouth-corner-puller',0),.3)
    # wide enough awake to like: a drooping lid over a small iris is what made them eerie
    for sd in('left','right'):
        ex[f'eye-{sd}-slit']=ex.get(f'eye-{sd}-slit',0)*(.8 if mood=='pleased' else .3); ex[f'eye-{sd}-opened-up']=max(ex.get(f'eye-{sd}-opened-up',0),{'pleased':.2,'shock':.7}.get(mood,.38))
    tilt={'neutral':0,'pleased':-3,'worried':4,'shock':-1,'doubt':6}[mood]
    o=human(id,ex=ex,gaze={'doubt':(-3,13)}.get(mood,(0,0)),rots={**REST,'head':({'neutral':3,'pleased':0,'worried':7,'shock':-5,'doubt':5}[mood],-turn*.4,tilt),'neck01':(2,-turn*.3,0)},rz=rz,**a)
    z=o['eye'];(extra or (lambda:robot(mood)))();bw and brows(bw,BROW.get(id) or a.get('hairv',{}).get('tint',(.1,.07,.05)));o.location=(-z[0]*0,0,-z[2]);return o
def free(o): o.parent=None; return o
def nonhuman(id,mood):
    e=bpy.data.objects.new(id,None);bpy.context.collection.objects.link(e);SH['e']=e;SH['G']=np.stack([np.eye(4)]*NB)
    if id=='cat':
        fur=flat('fu',(.01,.01,.012),.9);R=np.random.default_rng(1);col=(.055,.055,.065);all_=[]
        def lump(p,r,sc,n,L=.13): 
            ball(p,r,fur,(sc[0],sc[2],sc[1]));D=R.normal(0,1,(n,3));D/=np.linalg.norm(D,axis=1,keepdims=True);all_.append((np.array(p)+D*r*10*np.array(sc)*.98,D+[0,-.7,0],np.full(n,L)))
        lump((0,0,0),.105,(1.12,.92,.95),14000,.16);lump((0,-1.75,-.6),.13,(.95,1.25,.9),15000,.22);lump((-.34,-.38,.78),.036,(1.15,.85,.9),2500,.07);lump((.34,-.38,.78),.036,(1.15,.85,.9),2500,.07);lump((-1.05,.05,.2),.045,(.8,.8,.8),2500,.22);lump((1.05,.05,.2),.045,(.8,.8,.8),2500,.22)
        for P_,D_,L_ in all_:
            k_=~((((np.abs(P_[:,0])-.46)/.36)**2+((P_[:,1]-.12)/.36)**2<1)&(P_[:,2]>.2)); P_,D_,L_=P_[k_],D_[k_],L_[k_]
            strands(P_,D_+R.normal(0,.15,D_.shape),L_*R.uniform(.7,1.1,len(L_)),col,.0006,grav=.2,curl=.5)
        fl={'worried':34,'doubt':14}.get(mood,0)
        for s in(-1,1):
            for q,c,z in((.052,fur,-.0),(.034,flat('ie',(.25,.09,.08),.7),.14)):
                bpy.ops.mesh.primitive_cone_add(radius1=q,depth=q*2.1,vertices=24,location=pt((s*.72,1.0-(fl>20)*.12,-.05+z)),rotation=(math.radians(8),math.radians(s*(16+fl)),0));o=bpy.context.object;o.scale=(1,.45,1);o.data.materials.append(c);bpy.ops.object.shade_smooth();o.modifiers.new('s','SUBSURF').render_levels=1;o.parent=e
            op={'neutral':.8,'pleased':.42,'worried':1.,'shock':1.12,'doubt':.55}[mood]
            ball((s*.46,.12,.7),.036,flat('ey',(.75,.62,.08),.05,em=.35),(1,.95,op),(0,s*(-14 if mood=='worried' else 14),0));g=(.1 if mood=='doubt' else 0);ball((s*.47+g,.12+g*.6,1.03),.0165,flat('pu',(0,0,0),.05),({'shock':1.5,'worried':1.3}.get(mood,.62),.5,min(1.55,1.9*op)))
            for k in range(4): tube([(s*.4,-.36-.05*k,1.05),(s*1.1,-.3-.13*k,1.0),(s*1.75,-.36-.22*k,.75)],.0007,flat('wh',(.8,.8,.8),.4))
        ball((0,-.2,1.12),.0125,flat('no',(.35,.12,.12),.4),(1.25,.7,.8))
        if mood=='shock': ball((0,-.62,.93),.018,flat('mo',(.2,.03,.03),.5),(1,.6,1.2))
        torus((0,-1.0,-.28),.088,.011,flat('co',(.5,.05,.04),.5),(12,0,0));ball((0,-1.28,.66),.018,flat('tg',(.85,.6,.18),.25,metal=1),(1,.4,1))
    if id=='model':
        c={'neutral':(.12,.75,.9),'pleased':(.2,.9,.5),'worried':(1,.35,.08),'shock':(.8,.9,1),'doubt':(.95,.65,.12)}[mood];k=flat('bk',(.006,.007,.009),.12);gl=flat('gw',c,.4,em=7);ball((0,-.15,0),.165,k)
        up={'pleased':.12,'doubt':.35,'worried':-.3}.get(mood,0);sx={'doubt':.45}.get(mood,0);D=np.array([sx,-.15+up,1.6]);R0={'shock':.075,'worried':.04}.get(mood,.055)
        torus((0,-.15,0),.178,.0035,gl,(90,0,0));torus((0,-.15,0),.19,.008,flat('st',(.2,.21,.23),.3,metal=1),(90,0,0))
        torus((sx*.92,-.15+up*.9,1.5),R0,.004,gl,(90-up*30,0,sx*32));ball((sx*.98,-.15+up*.95,1.67-abs(sx)*.1),R0*.36,gl,(1,.4,.45 if mood=='pleased' else 1));torus((sx*.6,-.15+up*.6,1.36),.096,.0015,gl,(90-up*20,0,sx*24))
        m=flat('mt',(.12,.13,.15),.35,metal=1);tube([(0,-1.7,-.2),(0,-2.6,-.3),(0,-4.5,-.3)],.03,m);ball((0,-3.6,-.3),.2,flat('sh',(.02,.022,.026),.5),(1.15,.7,.62));
        for s in(-1,1): tube([(s*.3,-1.75,-.2),(s*.9,-2.4,-.2),(s*1.5,-3.6,-.2)],.006,k)
        tube([(-.9,-3.0,1.0),(0,-3.25,1.38),(.9,-3.0,1.0)],.002,gl)
    return e
def robot(mood):
    "the agent: a good suit with an old monitor for a head"
    F=frame();e=F['eye'];g=flat('rb',(.42,.42,.38),.45,bump=.2,scale=900);d=flat('rd',(.05,.05,.05),.5);sc=flat('rs',(.004,.012,.014),.08);c=(.35,.95,.85);L=flat('rl',c,.4,em=5);y=e[1]+.05;z=e[2]-.55
    boxy((0,y,z-.1),(.27,.2,.225),g,bev=.02);boxy((0,y+.05,z+1.0),(.225,.012,.17),d,bev=.012);boxy((0,y+.05,z+1.06),(.205,.012,.15),sc,bev=.02);boxy((0,y-.95,z+.9),(.2,.03,.012),d,bev=.003)
    tube([(0,F['bot']-.9,e[2]-.9),(0,F['bot']-.3,e[2]-.7),(0,y-.9,z)],.032,flat('rn',(.15,.15,.16),.3,metal=1),B);tube([(.8,y+.9,z-.3),(.95,y+1.5,z-.3),(1.05,y+2.0,z-.35)],.0025,d);ball((1.05,y+2.05,z-.35),.009,flat('ra',(1,.12,.06),.3,em=6));boxy((1.0,y-.95,z+1.0),(.012,.006,.012),flat('rp',(1,.2,.08),.4,em=5),bev=0)
    f=z+1.15;gx=.18 if mood=='doubt' else 0;gy=.14 if mood=='doubt' else 0
    for s in(-1,1):
        x=s*.42+gx;Y=y+.2+gy
        if mood=='pleased': tube([(x-.16,Y-.06,f),(x-.08,Y+.12,f),(x+.08,Y+.12,f),(x+.16,Y-.06,f)],.006,L)
        else: boxy((x,Y,f),(.03 if mood!='shock' else .042,.004,{'worried':.034,'shock':.05,'doubt':.014 if s>0 else .036}.get(mood,.038)),L,bev=.002)
        if mood=='worried': tube([(x-.17,Y+.26-.1*s*-1*0+(s>0)*.12,f),(x+.17,Y+.26+(s<0)*.12,f)],.004,L)
        if mood=='doubt' and s<0: tube([(x-.17,Y+.36,f),(x+.17,Y+.42,f)],.004,L)
    M=y-.42
    if mood=='shock': torus((0,M,f),.012,.0045,L,(90,0,0))
    else: b={'neutral':-.02,'pleased':-.18,'worried':.14,'doubt':.0}[mood];tube([(-.3,M,f),(-.1,M+b,f),(.1,M+b,f),(.3,M+(.1 if mood=='doubt' else 0),f)],.005,L)
def lights():
    world((.09,.12,.17),.7)
    light((-.45,-1.15,.42),(0,0,-.03),.75,15,(.74,.88,1)); light((.5,-1.2,.1),(0,0,-.05),.8,6,(1,.86,.76))
    light((.75,.55,.45),(0,0,-.05),.3,17,(1,.45,.2)); light((-.7,.55,.4),(0,0,0),.3,9,(.35,.7,1))
    for o in bpy.data.objects:  # big lamps would cover the whole eye: one small window of light in each instead
        if o.type=='LIGHT': o.visible_glossy=o.location.y>0
    light((-.32,-1.3,.34),(0,0,0),.12,.8,(.85,.95,1))
if __name__=='__main__':
    w,h,spp,out=int(sys.argv[1]),int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
    for j in sys.argv[5:]:
        id,mood=j.split(':')
        try:
            s=reset(w,h,spp)
            if id in('cat','model'): o=nonhuman(id,mood); o.rotation_euler=(0,math.radians({'doubt':-7,'pleased':4}.get(mood,0)) if id=='cat' else 0,math.radians(-14 if id=='cat' else -8)); o.scale=(1.28,)*3 if id=='cat' else (1,1,1); o.location=(0,0,-.02 if id=='cat' else 0)
            elif id=='agent': o=person(id,mood)
            else: o=person(id,mood)
            lights(); cam((0,-1.75,.0),(0,0,-.05),86)
            render(f'{out}/{id}-{mood}.png'); print('OK',j,flush=True)
        except Exception as x:
            import traceback; traceback.print_exc()
