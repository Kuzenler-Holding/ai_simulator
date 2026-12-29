import sys,json,math
from pack import load,A
import numpy as np, bpy
from mathutils import Matrix,Vector
BM,BA=load('base.pack'); TM,TA=load('targets.pack'); CAT=json.load(open(A+'catalog.json'))
B0=BA['positions'].reshape(-1,3).astype('f8'); T=TM['targets']
def target(n):
    o,c,s=T[n]; idx=np.cumsum(TA['idx'][o:o+c].astype('i8'))
    d=np.stack([(TA[a+'lo'][o:o+c].astype('u2')|(TA[a+'hi'][o:o+c].astype('u2')<<8)).astype('i8') for a in 'xyz'],1); d=(np.cumsum(d,0)&65535).astype('u2').astype('i2')*s
    return idx,d
NB=len(BM['bones']); BI={b['name']:i for i,b in enumerate(BM['bones'])}
W=np.zeros((len(B0),NB)); vi=np.repeat(np.arange(len(B0)),np.diff(BA['wOff'].astype('i8'))); W[vi,BA['wBone']]=BA['wVal']; _s=W.sum(1,keepdims=True); W=np.where(_s>1e-6,W/np.maximum(_s,1e-6),0)
def shape(sex,race,age,muscle='average',weight='average',sl={},ex={}):
    P=B0.copy()
    def add(n,w):
        if w and n in T:
            i,d=target(n); P[i]+=d*w
        elif w: print('NO TARGET',n)
    ages=[('young',1-age),('old',age)] if age>=0 else [('young',1+age),('child',-age)]
    R=race if isinstance(race,dict) else {race:1}; race=max(R,key=R.get)
    for a,w in ages:
        for rr,rw in R.items(): add(f'macrodetails/{rr}-{sex}-{a}',w*rw)
        add(f'macrodetails/universal-{sex}-{a}-{muscle}muscle-{weight}weight',w)
    for k,v in sl.items(): add(k,v)
    for k,v in ex.items(): add(f'expression/units/{race}/{k}',v)
    return P
def pose(P,rots):
    J={k:P[v].mean(0) for k,v in BM['joints'].items()}
    M=[None]*NB
    done=set()
    def get(i):
        if M[i] is None:
            b=BM['bones'][i]; pm=get(BI[b['parent']]) if b.get('parent') else np.eye(4)
            h=J[b['head']]; R=np.eye(4)
            if b['name'] in rots:
                x,y,z=rots[b['name']] if len(rots[b['name']])==3 else (0,0,0)
                r=np.array(Matrix.Rotation(math.radians(rots[b['name']][1]),4,Vector(rots[b['name']][0]))) if len(rots[b['name']])==2 else np.array((Matrix.Rotation(math.radians(z),4,'Z')@Matrix.Rotation(math.radians(y),4,'Y')@Matrix.Rotation(math.radians(x),4,'X')))
                t=np.eye(4);t[:3,3]=h;u=np.eye(4);u[:3,3]=-h; R=t@r@u
            M[i]=pm@R
        return M[i]
    G=np.stack([get(i) for i in range(NB)])
    S=np.einsum('vb,bij->vij',W,G); s=W.sum(1); S[s<1e-6]=np.eye(4)
    H=np.c_[P,np.ones(len(P))]
    pose.G=G; return np.einsum('vij,vj->vi',S,H)[:,:3]
def cv(P): return np.stack([P[:,0],-P[:,2],P[:,1]],1)*0.1
def mesh(name,V,sizes,fv,fu,uvs,col=None):
    me=bpy.data.meshes.new(name); sizes=np.asarray(sizes,'i4')
    me.vertices.add(len(V)); me.vertices.foreach_set('co',V.astype('f4').ravel())
    me.loops.add(len(fv)); me.loops.foreach_set('vertex_index',fv.astype('i4'))
    me.polygons.add(len(sizes)); me.polygons.foreach_set('loop_start',np.r_[0,np.cumsum(sizes)[:-1]].astype('i4'))
    me.update(calc_edges=True)
    u=me.uv_layers.new(name='uv'); u.data.foreach_set('uv',uvs.reshape(-1,2)[fu].astype('f4').ravel())
    me.polygons.foreach_set('use_smooth',np.ones(len(sizes),bool)); me.validate()
    o=bpy.data.objects.new(name,me); bpy.context.collection.objects.link(o); return o
def img(f,data=False):
    i=bpy.data.images.load(f if f[0]=='/' else A+'textures/'+f,check_existing=True)
    if data: i.colorspace_settings.name='Non-Color'
    return i
def mat(name,f,rough=.6,normal=None,alpha=False,tint=None,sss=0,bump=0,sat=1,val=1,spec=.5,coat=0):
    m=bpy.data.materials.new(name); m.use_nodes=True; n=m.node_tree.nodes; l=m.node_tree.links; p=n['Principled BSDF']
    t=n.new('ShaderNodeTexImage'); t.image=img(f); h=n.new('ShaderNodeHueSaturation'); h.inputs['Saturation'].default_value=sat; h.inputs['Value'].default_value=val
    l.new(t.outputs['Color'],h.inputs['Color']); c=h.outputs['Color']
    if tint:
        x=n.new('ShaderNodeMix'); x.data_type='RGBA'; x.blend_type='MULTIPLY'; x.inputs[0].default_value=1; l.new(c,x.inputs[6]); x.inputs[7].default_value=(*tint,1); c=x.outputs[2]
    l.new(c,p.inputs['Base Color']); p.inputs['Roughness'].default_value=rough; p.inputs['Specular IOR Level'].default_value=spec; p.inputs['Coat Weight'].default_value=coat; p.inputs['Coat Roughness'].default_value=.03
    if alpha: l.new(t.outputs['Alpha'],p.inputs['Alpha'])
    if sss:
        p.inputs['Subsurface Weight'].default_value=sss; p.inputs['Subsurface Radius'].default_value=(1,.35,.2); p.inputs['Subsurface Scale'].default_value=.006
    nn=None
    if normal:
        nt=n.new('ShaderNodeTexImage'); nt.image=img(normal,True); nm=n.new('ShaderNodeNormalMap'); l.new(nt.outputs['Color'],nm.inputs['Color']); nn=nm.outputs['Normal']
    if bump:
        no=n.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value=900; no.inputs['Detail'].default_value=3; tc=n.new('ShaderNodeTexCoord'); l.new(tc.outputs['Object'],no.inputs['Vector'])
        ad=n.new('ShaderNodeMath'); ad.operation='MULTIPLY_ADD'; bw=n.new('ShaderNodeRGBToBW'); l.new(t.outputs['Color'],bw.inputs['Color']); l.new(bw.outputs['Val'],ad.inputs[0]); ad.inputs[1].default_value=3; l.new(no.outputs['Fac'],ad.inputs[2])
        b=n.new('ShaderNodeBump'); b.inputs['Strength'].default_value=bump; b.inputs['Distance'].default_value=.0006; l.new(ad.outputs[0],b.inputs['Height']); nn=b.outputs['Normal']
        rr=n.new('ShaderNodeMapRange'); l.new(no.outputs['Fac'],rr.inputs['Value']); rr.inputs[3].default_value=rough-.1; rr.inputs[4].default_value=rough+.12; l.new(rr.outputs[0],p.inputs['Roughness'])
    if nn: l.new(nn,p.inputs['Normal'])
    return m
def item(kind,id): return next(x for x in CAT[kind] if x['id']==id)
def proxy(f,P):
    m,a=load(f); r=a['refs'].reshape(-1,3); w=a['weights'].reshape(-1,3); o=a['offsets'].reshape(-1,3).astype('f8')
    s=np.array([(abs(P0[q[0]][k]-P0[q[1]][k])/q[2] if q else 1) for k,q in enumerate(m['scale'])]) if (P0:=SH['P']) is not None else 1
    return m,a,(P[r]*w[:,:,None]).sum(1)+o*s
SH={'P':None}
def kids(n): return {n}|set().union(*[kids(b['name']) for b in BM['bones'] if b.get('parent')==n])
HB=kids('head')
def smoothed(f,r):
    import os; from PIL import Image,ImageFilter,ImageEnhance
    os.makedirs('.art/skin',exist_ok=True); o=os.path.abspath(f'.art/skin/{r}_{f}')
    if not os.path.exists(o):
        i=Image.open(A+'textures/'+f).convert('RGB'); i=i.resize((2048,2048)); i=i.filter(ImageFilter.MedianFilter(r)).filter(ImageFilter.GaussianBlur(3)); ImageEnhance.Color(i).enhance(1.35).save(o+f'.{os.getpid()}.png'); os.replace(o+f'.{os.getpid()}.png',o)
    return o
IRIS=dict(brown=(92,48,22),darkbrown=(64,34,18),brownlight=(140,84,36),blue=(58,112,168),lightblue=(86,146,190),ice=(120,160,182),grey=(112,128,134),green=(84,126,66),bluegreen=(62,134,132))
def eyemap(c):
    "a clean eye on the same map: warm white, a big dark-rimmed iris, a big round pupil"
    import os; from PIL import Image
    os.makedirs('.art/skin',exist_ok=True); o=os.path.abspath(f'.art/skin/eye4_{c}.png')
    if os.path.exists(o): return o
    n=1024; a=np.array(Image.open(A+'textures/eyes_brown.png').convert('RGBA').resize((n,n)))[...,3]; y,x=np.mgrid[:n,:n].astype('f8'); C0=np.array([228,222,214.]); R=np.tile(C0,(n,n,1)); I=np.array(IRIS[c],'f8'); q=np.random.default_rng(1)
    st=lambda v,a,b: np.clip((v-a)/(b-a),0,1)**2*(3-2*np.clip((v-a)/(b-a),0,1))
    for cx,cy in((724,305),(298,726)):
        dx,dy=x-cx,(y-cy)*1.12; d=np.hypot(dx,dy); near=d<295; t=np.arctan2(dy,dx); f=sum(np.sin(t*k+q.uniform(0,6))*w for k,w in((17,.5),(31,.35),(53,.25)))
        ri=146; g=np.clip(d/ri,0,1); col=I*.8*(.9+.6*st(g,.45,.85)+.13*f*st(g,.4,.7))[...,None]; col=col*(1-.8*st(g,.84,1.0))[...,None]; col=col*st(g,.41,.47)[...,None]+np.array([6,6,8.])*(1-st(g,.41,.47))[...,None]
        w=C0*(1-.22*st(d,190,290))[...,None]; k=(1-st(d,ri-5,ri+7))[...,None]; z=w*(1-k)+col*k; k=(1-st(np.hypot(x-cx+44,y-cy+48),17,24))[...,None]; z=z*(1-k)+255*k; k=.45*(1-st(np.hypot(x-cx-46,y-cy-44),8,15))[...,None]; z=z*(1-k)+255*k; R[near]=z[near]
    Image.fromarray(np.dstack([np.clip(R,0,255).astype('u1'),a])).save(o+f'.{os.getpid()}.png'); os.replace(o+f'.{os.getpid()}.png',o); return o
def human(name,sex='male',race='caucasian',age=0,muscle='average',weight='average',sl={},ex={},gaze=(0,0),rots={},skin='young_caucasian_male',eyes='brown',brow='eyebrow001',hair=None,hairv=dict(),outfit=None,outfitv=dict(),hat=None,big=1.32,eye=1.22,smooth=9,loc=(0,0,0),rz=0,skinv={},nohead=0):
    P0=shape(sex,race,age,muscle,weight,sl,ex); 
    hw=sum(W[:,BI[b['name']]] for b in BM['bones'] if b['name'] in HB); hc=P0[BM['joints']['neck03____head']].mean(0)
    # a bigger head on the same shoulders, narrower at the neck
    zz=np.clip((P0[:,1]-hc[1]+.1)/1.0,0,1); hw=np.where(W.sum(1)>0,hw,(P0[:,1]>hc[1]+.3)*1.0); k=1+(big-1)*hw*zz; P0=hc+(P0-hc)*k[:,None]
    for sd in 'LR':
        c=P0[BM['joints'][f'eye.{sd}____head']].mean(0); d=np.linalg.norm((P0-c)*[1,1.15,.8],axis=1); f=np.exp(-(d/.36)**4)*(eye-1)+1
        P0=c+(P0-c)*np.c_[f,f,1+(f-1)*.75]
    SH['fit']=None; rots={**rots,'eye.L':(*gaze,0),'eye.R':(*gaze,0)}; SH['P']=P0; P=pose(P0,rots); objs=[]; hide=np.zeros(len(P),bool)
    def put(kind,id,fn,puff=0):
        it=item(kind,id); m,a,V=proxy(it['file'],P); d=a['deleteVerts']
        if kind=='outfits' or kind=='hats': hide[d]=True
        if kind=='outfits': SH['fit']=(V,a)
        o=mesh(name+kind,cv(V),a['faceSizes'],a['faceVerts'],a['faceUVs'],a['uvs']); mm=it['material']; o.data.materials.append(fn(mm)); objs.append(o); return o
    if outfit:
        o=put('outfits',outfit,lambda m:mat('cloth',m.get(outfitv.get('use','diffuse'),m['diffuse']),.9,m.get('normal'),False,**{k:v for k,v in outfitv.items() if k!='use'}))
        o.modifiers.new('s','SUBSURF').render_levels=2
    if hair: put('hair',hair,lambda m:mat('hair',m['dye'] if hairv.get('dye') else m['diffuse'],.62,None,True,spec=.25,**{k:v for k,v in hairv.items() if k!='dye'}))
    if hat: put('hats',hat,lambda m:mat('hat',m['diffuse'],.9,m.get('normal')))
    if brow: put('eyebrows',brow,lambda m:mat('brow',m['diffuse'],.8,None,True,**({k:v for k,v in hairv.items() if k in('sat','val','tint')})))
    if sex=='female': put('eyelashes','eyelashes01',lambda m:mat('lash',m['diffuse'],.8,None,True))
    m,a,V=proxy(CAT['eyeMesh'],P); o=mesh(name+'eyes',cv(V),a['faceSizes'],a['faceVerts'],a['faceUVs'],a['uvs']); o.data.materials.append(mat('eye',eyemap(eyes),.12,None,True,coat=1,val=.95)); o.modifiers.new('s','SUBSURF').render_levels=2; objs.append(o)
    put('teeth','teeth_base',lambda m:mat('teeth',m['diffuse'],.35,val=1.25,sat=.7))
    if nohead:
        hide|=(W[:,[BI[b] for b in HB]].sum(1)>.3)
        for q in objs[1:]: bpy.data.objects.remove(q)
        objs=objs[:1]
    fv=BA['faceVerts'].reshape(-1,4); keep=~hide[fv].all(1)
    o=mesh(name+'body',cv(P),np.full(keep.sum(),4),fv[keep].ravel(),BA['faceUVs'].reshape(-1,4)[keep].ravel(),BA['uvs']); o.data.materials.append(mat('skin',smoothed(f'skin_{skin}.jpg',smooth),.5,None,sss=.35,bump=0,**skinv)); s=o.modifiers.new('s','SUBSURF'); s.render_levels=2; s.levels=0; objs.append(o)
    e=bpy.data.objects.new(name,None); bpy.context.collection.objects.link(e)
    for q in objs: q.parent=e
    e.location=loc; e.rotation_euler[2]=math.radians(rz)
    head=P[BM['joints'][BM['bones'][BI['head']]['head']]].mean(0) if False else P[[5399,11998]].mean(0)
    eye=cv(P[BM['joints']['eye.L____head']+BM['joints']['eye.R____head']]).mean(0); SH['rest']=P0; SH['G']=pose.G; e['eye']=[float(x) for x in eye]; e['foot']=float(cv(P[:13380])[:,2].min())
    SH['e']=e; return e
def reset(w,h,spp=48):
    bpy.ops.wm.read_factory_settings(use_empty=True); s=bpy.context.scene; s.render.engine='CYCLES'; s.cycles.samples=spp; s.cycles.use_denoising=True; s.cycles.device='CPU'
    s.render.threads_mode="FIXED"; s.render.threads=int(__import__("os").environ.get("TH","2")); s.render.film_transparent=True; s.render.resolution_x=w; s.render.resolution_y=h; s.view_settings.view_transform='AgX'; s.view_settings.look='AgX - Medium High Contrast'; s.cycles.max_bounces=6; s.cycles.transparent_max_bounces=24
    wd=bpy.data.worlds.new('w'); s.world=wd; wd.use_nodes=True; return s
def world(c,k): b=bpy.context.scene.world.node_tree.nodes['Background']; b.inputs[0].default_value=(*c,1); b.inputs[1].default_value=k
def cam(loc,at,mm=50,f=None,focus=None):
    c=bpy.data.cameras.new('c'); o=bpy.data.objects.new('c',c); bpy.context.collection.objects.link(o); o.location=loc; o.rotation_euler=(Vector(at)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); c.lens=mm; bpy.context.scene.camera=o
    if f: c.dof.use_dof=True; c.dof.aperture_fstop=f; c.dof.focus_distance=(Vector(focus or at)-Vector(loc)).length
    return o
def light(loc,at,size,power,col=(1,1,1),kind='AREA',sy=None,spread=None):
    L=bpy.data.lights.new('l',kind); L.energy=power; L.color=col; o=bpy.data.objects.new('l',L); bpy.context.collection.objects.link(o); o.location=loc; o.rotation_euler=(Vector(at)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
    if kind=='AREA':
        L.size=size
        if sy: L.shape='RECTANGLE'; L.size_y=sy
        if spread: L.spread=math.radians(spread)
    else: L.shadow_soft_size=size
    return o
def render(f): bpy.context.scene.render.filepath=f; bpy.ops.render.render(write_still=True)
