from human import *
import random
C=np.array([[.1,0,0,0],[0,0,-.1,0],[0,.1,0,0],[0,0,0,1.]])
def follow(o,bone='head'):
    "an object made in the rest pose goes with a bone"
    o.parent=SH['e']; o.matrix_parent_inverse=Matrix.Identity(4); o.matrix_basis=Matrix((C@SH['G'][BI[bone]]@np.linalg.inv(C)).tolist())@o.matrix_basis; return o
def J(n): return SH['rest'][BM['joints'][n]].mean(0)
def pt(p): return tuple(float(x) for x in cv(np.array([p]))[0])
def flat(name,col,rough=.6,em=0,metal=0,alpha=1,trans=0,bump=0,scale=300):
    m=bpy.data.materials.new(name);m.use_nodes=True;n=m.node_tree;p=n.nodes['Principled BSDF'];p.inputs['Base Color'].default_value=(*col,1);p.inputs['Roughness'].default_value=rough;p.inputs['Metallic'].default_value=metal;p.inputs['Alpha'].default_value=alpha;p.inputs['Transmission Weight'].default_value=trans
    if em: p.inputs['Emission Color'].default_value=(*col,1);p.inputs['Emission Strength'].default_value=em
    if bump:
        w=n.nodes.new('ShaderNodeTexNoise');w.inputs['Scale'].default_value=scale;t=n.nodes.new('ShaderNodeTexCoord');b=n.nodes.new('ShaderNodeBump');b.inputs['Strength'].default_value=bump;b.inputs['Distance'].default_value=.003;n.links.new(t.outputs['Object'],w.inputs['Vector']);n.links.new(w.outputs['Fac'],b.inputs['Height']);n.links.new(b.outputs['Normal'],p.inputs['Normal'])
    return m
def normals(P):
    f=BA['faceVerts'].reshape(-1,4); q=P[f]; n=np.cross(q[:,2]-q[:,0],q[:,3]-q[:,1]); N=np.zeros_like(P)
    for k in range(4): np.add.at(N,f[:,k],n)
    return N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-9)
def frame():
    P=SH['rest']; el,er=J('eye.L____head'),J('eye.R____head'); ey=(el+er)/2; H=P[:13380][W[:13380][:,[BI[b] for b in HB]].sum(1)>.6]
    return dict(P=P,el=el,er=er,eye=ey,top=H[:,1].max(),bot=H[:,1].min(),back=H[:,2].min(),front=H[:,2].max(),w=(H[:,0].max()-H[:,0].min())/2,gap=abs(el[0]-er[0]))
def shell(mask,off,m,bone='head',sub=2,thick=0,push=None,relax=0):
    "a layer over part of the skin: hoods, caps, beanies"
    P=SH['rest']; N=normals(P); f=BA['faceVerts'].reshape(-1,4); keep=mask[f].all(1); f=f[keep]; u,inv=np.unique(f,return_inverse=True); V=P[u]+N[u]*(off[u][:,None] if isinstance(off,np.ndarray) else off)
    if push: V=push(V)
    inv=inv.reshape(-1,4)
    for _ in range(relax):
        S=np.zeros_like(V);c=np.zeros(len(V))
        for a,b in((0,1),(1,2),(2,3),(3,0)):
            for x,y in((a,b),(b,a)): np.add.at(S,inv[:,x],V[inv[:,y]]);np.add.at(c,inv[:,x],1)
        V=V*.4+S/c[:,None]*.6
    o=mesh('shell',cv(V),np.full(len(inv),4),inv.ravel(),np.arange(inv.size),np.zeros((inv.size,2))); o.data.materials.append(m)
    if thick: q=o.modifiers.new('t','SOLIDIFY'); q.thickness=thick; q.offset=1
    if sub: o.modifiers.new('s','SUBSURF').render_levels=sub
    return follow(o,bone)
def torus(p,R,r,m,rot=(0,0,0),sc=(1,1,1),bone='head'):
    bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=r,location=pt(p),rotation=[math.radians(a) for a in rot],major_segments=48,minor_segments=12); o=bpy.context.object;o.scale=sc;o.data.materials.append(m);bpy.ops.object.shade_smooth();return follow(o,bone)
def ball(p,r,m,sc=(1,1,1),rot=(0,0,0),bone='head'):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r,location=pt(p),segments=32,ring_count=16,rotation=[math.radians(a) for a in rot]);o=bpy.context.object;o.scale=sc;o.data.materials.append(m);bpy.ops.object.shade_smooth();return follow(o,bone)
def boxy(p,s,m,rot=(0,0,0),bone='head',bev=.001):
    bpy.ops.mesh.primitive_cube_add(size=1,location=pt(p),rotation=[math.radians(a) for a in rot]);o=bpy.context.object;o.scale=s;o.data.materials.append(m)
    if bev: bpy.ops.object.transform_apply(location=False,rotation=False,scale=True); q=o.modifiers.new('b','BEVEL');q.width=bev;q.segments=3
    return follow(o,bone)
def tube(pts,r,m,bone='head',cyc=False):
    c=bpy.data.curves.new('t','CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=3;c.use_fill_caps=True;s=c.splines.new('NURBS');s.points.add(len(pts)-1)
    for q,p in zip(s.points,pts): q.co=(*pt(p),1)
    s.use_endpoint_u=not cyc;s.use_cyclic_u=cyc;s.order_u=min(4,len(pts));c.materials.append(m);o=bpy.data.objects.new('t',c);bpy.context.collection.objects.link(o);return follow(o,bone)
def strands(P,D,L,col,r=.00035,bone='head',curl=0,seg=6,rough=.55,seed=1,grav=.5):
    q=np.random.default_rng(seed);n=len(P);t=np.linspace(0,1,seg)[None,:,None];D=D/np.linalg.norm(D,axis=1,keepdims=True);L=np.asarray(L).reshape(-1,1,1)
    g=np.array([0,-1.,0]);X=P[:,None]+D[:,None]*t*L+g*(t**2)*L*grav
    if curl:
        a=q.uniform(0,6.28,(n,1,1));b=np.cross(D,[0,1.,.3]);b/=np.linalg.norm(b,axis=1,keepdims=True)+1e-6;c=np.cross(D,b);X=X+(b[:,None]*np.cos(a+t*curl)+c[:,None]*np.sin(a+t*curl))*L*.16*np.minimum(1,t*3)
    h=bpy.data.hair_curves.new('h');h.add_curves([seg]*n);h.position_data.foreach_set('vector',(cv(X.reshape(-1,3))).astype('f4').ravel())
    at=h.attributes.get('radius') or h.attributes.new('radius','FLOAT','POINT');at.data.foreach_set('value',np.tile(np.linspace(1,.35,seg),n).astype('f4')*r)
    m=flat('strand',col,rough);m.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value=.3
    i=m.node_tree.nodes.new('ShaderNodeHairInfo');hs=m.node_tree.nodes.new('ShaderNodeHueSaturation');hs.inputs['Color'].default_value=(*col,1);mr=m.node_tree.nodes.new('ShaderNodeMapRange');mr.inputs[3].default_value=.55;mr.inputs[4].default_value=1.5;m.node_tree.links.new(i.outputs['Random'],mr.inputs['Value']);m.node_tree.links.new(mr.outputs[0],hs.inputs['Value']);m.node_tree.links.new(hs.outputs[0],m.node_tree.nodes['Principled BSDF'].inputs['Base Color'])
    h.materials.append(m);o=bpy.data.objects.new('h',h);bpy.context.collection.objects.link(o);return follow(o,bone)
def sample(mask,n,seed=1):
    P=SH['rest'];N=normals(P);f=BA['faceVerts'].reshape(-1,4)[:13378];f=f[mask[f].all(1)];q=np.random.default_rng(seed);A_=np.linalg.norm(np.cross(P[f[:,2]]-P[f[:,0]],P[f[:,3]]-P[f[:,1]]),axis=1);i=q.choice(len(f),n,p=A_/A_.sum());u,v=q.random((2,n,1));k=f[i]
    b=lambda Z:(1-u)*(1-v)*Z[k[:,0]]+u*(1-v)*Z[k[:,1]]+u*v*Z[k[:,2]]+(1-u)*v*Z[k[:,3]]
    return b(P),b(N),q
def skinmask():
    P=SH['rest'];m=np.zeros(len(P),bool);m[:13380]=W[:13380][:,[BI[b] for b in HB]].sum(1)>.5;return m
def mouth(): 
    P=SH['rest'];return P[BM['joints']['oris05____head' if 'oris05____head' in BM['joints'] else 'jaw____tail']].mean(0)
def beard(col,L=.25,n=9000,lo=0,stache=True,only=False,point=0,r=.0004,curl=3,side=1,seed=2):
    "lo: how far up the cheek it goes. Lengths in decimetres"
    F=frame();P=F['P'];M=mouth();m=skinmask()&(P[:,2]>F['eye'][2]-1.0*side);up=M[1]+.05;dx=np.abs(P[:,0]);lip=((dx/.36)**2+((P[:,1]-M[1])/.13)**2)<1
    ch=m&~lip&(P[:,1]<up+lo+np.clip(dx-.35,0,1)*1.1)&(P[:,1]>F['bot']-.25)&((P[:,1]<M[1]-.12)|(dx>.34)) if not only else m&False
    st=m&(dx<.42)&(P[:,1]>M[1]+.08)&(P[:,1]<M[1]+.3)&(P[:,2]>M[2]-.42)&(np.linalg.norm((P-(M+[0,.36,.1])),axis=1)>.17)
    if ch.any():
        p,d,q=sample(ch,n,seed);dd=d+[0,-.7,.15]+q.normal(0,.22,d.shape);l=L*q.uniform(.6,1.1,n)
        if point: dd+=np.c_[-p[:,0]*1.6,np.full(n,-1.2),np.zeros(n)];l=l*(1+point*np.exp(-(p[:,0]/.25)**2)*(p[:,1]<M[1]-.2))
        strands(p,dd,l,col,r,curl=curl,seed=seed)
    if stache:
        k=max(n//3,3500);p,d,q=sample(st,k,seed+1);strands(p,d*.7+np.c_[np.sign(p[:,0])*1.1,np.full(k,-.55),np.full(k,.1)]+q.normal(0,.15,d.shape),(L if stache is True else stache)*q.uniform(.7,1.1,k),col,r,curl=curl*.5,seed=seed+1)
def glasses(col=(.02,.02,.02),R=.21,r=.0022,shape='round',lens=None,drop=0,fwd=.26,metal=0,push=0):
    F=frame();R*=1.22;fwd+=0 if push else .08;m=flat('gl',col,.25,metal=metal);g=F['gap']/2;y=F['eye'][1]-drop+push;z=F['eye'][2]+fwd-(push*.35 if push else 0)
    lm=flat('lens',lens or (.6,.8,.9),.06,alpha=1 if lens else .035)
    for s in(-1,1):
        x=s*g*1.02;sc=(1.12,.86,1) if shape!='round' else (1,1,1)
        if shape=='round': torus((x,y,z),R*.1,r,m,(90+0,0,s*8))
        else:
            k=R*1.1;h=R*.78;pts=[(x+a*k,y+b*h,z-abs(a)*.02) for a,b in((-1,.2),(-1,.95),(-.6,1),(.6,1),(1,.95),(1,.2),(.85,-.9),(.4,-1),(-.4,-1),(-.85,-.9))];tube(pts,r,m,cyc=True)
        if lens: bpy.ops.mesh.primitive_cylinder_add(radius=R*.1*(.97 if shape=='round' else 1.02),depth=.0006,location=pt((x,y,z)),rotation=(math.radians(90),0,math.radians(s*8 if shape=='round' else 0)));o=bpy.context.object;o.scale=(1,.8 if shape!='round' else 1,1);o.data.materials.append(lm);follow(o)
        tube([(x+s*R*(1 if shape=='round' else 1.08),y+.06,z),(s*(F['w']*.93),y+.1,z-.25),(s*(F['w']*.93),y+.08,z-1.0),(s*(F['w']*.9),y-.1,z-1.35)],r*.9,m)
    tube([(-g+R*.95,y+.05,z),(0,y+.12,z+.05),(g-R*.95,y+.05,z)],r,m)
def headset(col=(.03,.035,.04),ac=(.25,.7,.65),mic=True,big=1,cups=True,band=True):
    F=frame();m=flat('hs',col,.4);a=flat('ac',ac,.4,em=.6);w=F['w']*1.06;c=np.array([0,F['eye'][1],F['eye'][2]-.95]);t=F['top']+(.32 if cups else .14)
    if band: tube([(-w,c[1],c[2]),(-w*1.04,c[1]+.6,c[2]),(-w*.75,t-.1,c[2]),(0,t+.1,c[2]),(w*.75,t-.1,c[2]),(w*1.04,c[1]+.6,c[2]),(w,c[1],c[2])],.0065*big if cups else .0035,m)
    for s in(-1,1):
        if cups or s<0: ball((s*w*1.02,c[1]-.05,c[2]),.036*big if cups else .016,m,(.5,1,1.2))
        if cups: torus((s*(w*1.02+.17*big),c[1]-.05,c[2]),.024*big,.0022,a,(0,90,0),(1,1,1))
    if mic: M=mouth();tube([(-w*1.03,c[1]-.2,c[2]+.1),(-w*.95,M[1]+.1,M[2]-.4),(-.42,M[1]-.06,M[2]+.12)],.0022,m);ball((-.38,M[1]-.05,M[2]+.13),.0085,m)
