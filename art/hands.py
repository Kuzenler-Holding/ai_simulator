import sys
from crew import *
import crew
def rb(c,s,m,rot=(0,0,0),bev=.002,seg=3):
    bpy.ops.mesh.primitive_cube_add(size=1,location=c,rotation=[math.radians(a) for a in rot]);o=bpy.context.object;o.scale=s;bpy.ops.object.transform_apply(location=False,rotation=False);o.data.materials.append(m)
    if bev: b=o.modifiers.new('b','BEVEL');b.width=min(bev,min(s)*.45);b.segments=seg
    return o
SK={'white_collar':('male','caucasian','young_caucasian_male',{}),'student':('female','african','young_african_female',dict(val=2.8,sat=.8)),'neet':('male','caucasian','young_caucasian_male2',{}),'bro':('male','caucasian','young_caucasian_male',dict(val=.95,sat=1.05)),'artist':('female','caucasian','young_caucasian_female',{}),'retiree':('male','caucasian','old_caucasian_male',{})}
SLV={'white_collar':[(.55,.62,.72,.012,.0),(.03,.05,.10,.016,.02)],'student':[(.10,.17,.30,.014,0)],'neet':[(.03,.045,.028,.015,0)],'bro':[],'artist':[(.62,.56,.46,.010,.03)],'retiree':[(.28,.13,.07,.014,0)]}
def arm(id):
    sex,race,skin,sv=SK[id];P0=shape(sex,race,.9 if id=='retiree' else .1,'average','average');J_=lambda n,q=P0:q[BM['joints'][n]].mean(0);s='.L'
    f=lambda k:J_(f'finger{k}-1{s}____head');ax=f(5)-f(2);ax/=np.linalg.norm(ax);wr=J_('wrist.L____head');d=f(3)-wr;d/=np.linalg.norm(d);n=np.cross(ax,d);n/=np.linalg.norm(n)
    Y0=d-n*np.dot(d,n)
    if np.dot(f(1)-wr,np.cross(Y0,n))<0: n=-n
    tip=J_('finger1-3.L____tail') if 'finger1-3.L____tail' in BM['joints'] else f(1)
    rots={}
    for k,cs_ in {2:(2,16,8),3:(5,20,10),4:(6,20,10),5:(4,16,8)}.items():
        for j,a in enumerate(cs_): rots[f'finger{k}-{j+1}.L']=(tuple(ax),-a)
    P=pose(P0,rots);back=n
    # the back of the hand: away from where the fingers curl
    c=J_('finger3-3.L____tail',P) if 'finger3-3.L____tail' in BM['joints'] else P[BM['joints']['finger3-3.L____head']].mean(0)
    if np.dot(c-f(3),n)>0:
        for k in rots: rots[k]=(rots[k][0],-rots[k][1])
        P=pose(P0,rots)
    # fingers curl towards -n; make n up
    el=J_('lowerarm01.L____head');
    a=wr-el;a/=np.linalg.norm(a);Y=d-n*np.dot(d,n);Y/=np.linalg.norm(Y);X=np.cross(Y,n);R_=np.stack([X,Y,n]);Q=((P-wr)@R_.T)*.1
    # straighten the forearm behind the hand
    vv=R_@(el-wr)*.1;vv/=np.linalg.norm(vv);tt=Q@vv;Q=Q+np.maximum(tt-.05,0)[:,None]*vv*.9;ang=(R_@a);w=W[:,[i for b,i in BI.items() if b.startswith(('lowerarm','upperarm','shoulder'))and b.endswith('.L')]].sum(1)
    fv=BA['faceVerts'].reshape(-1,4)[:13378];hand=W[:,[i for b,i in BI.items() if b.endswith('.L') and b.startswith(('finger','metacarpal','wrist','lowerarm'))]].sum(1)
    k=fv[(hand[fv]>.5).all(1)&(fv<13380).all(1)];u,inv=np.unique(k,return_inverse=True)
    o=mesh('arm',Q[u],np.full(len(k),4),inv.ravel(),BA['faceUVs'].reshape(-1,4)[:13378][(hand[fv]>.5).all(1)&(fv<13380).all(1)].ravel(),BA['uvs'])
    o.data.materials.append(mat('sk',smoothed(f'skin_{skin}.jpg',5),.5,None,sss=.3,**sv));o.modifiers.new('s','SUBSURF').render_levels=2
    v=R_@(el-wr)*.1;L=np.linalg.norm(v);v/=L
    def tubeS(t0,t1,r0,r1,m):
        a0=Vector(v*t0);b0=Vector(v*t1);dd=b0-a0;bpy.ops.mesh.primitive_cone_add(radius1=r0,radius2=r1,depth=dd.length,location=(a0+b0)/2,rotation=dd.to_track_quat('Z','Y').to_euler(),vertices=40,end_fill_type='NOTHING');q=bpy.context.object;q.scale=(1.12,.92,1);q.data.materials.append(m);bpy.ops.object.shade_smooth();z=q.modifiers.new('t','SOLIDIFY');z.thickness=.004;t=bpy.data.textures.new('t','CLOUDS');t.noise_scale=.03;bpy.context.view_layer.objects.active=q;x=q.modifiers.new('sub','SUBSURF');x.subdivision_type='SIMPLE';x.render_levels=3;y=q.modifiers.new('d','DISPLACE');y.texture=t;y.strength=.008;return q
    objs=[o];rw=.034 if sex=='male' else .029
    for (cr,cg,cb,ex,off) in SLV[id]: objs.append(tubeS(.045+off,L*2.1,rw+ex,rw+ex+.018,flat('slv',(cr,cg,cb),.95,bump=.5,scale=300)))
    if id=='bro':
        g=flat('wt',(.85,.58,.18),.2,metal=1);bpy.ops.mesh.primitive_torus_add(major_radius=.033,minor_radius=.0055,location=v*.035,rotation=Vector(v).to_track_quat('Z','Y').to_euler());q=bpy.context.object;q.scale=(1.05,.85,1.6);q.data.materials.append(g);objs.append(q);bpy.ops.mesh.primitive_cylinder_add(radius=.02,depth=.009,location=Vector(v*.035)+Vector((0,0,.031)));q=bpy.context.object;q.data.materials.append(g);objs.append(q);bpy.ops.mesh.primitive_cylinder_add(radius=.016,depth=.0095,location=Vector(v*.035)+Vector((0,0,.0315)));q=bpy.context.object;q.data.materials.append(flat('wf',(.01,.02,.05),.1));objs.append(q)
    print('elbow dir',v)
    e=bpy.data.objects.new('e',None);bpy.context.collection.objects.link(e)
    for q in objs: q.parent=e
    return e
PX=1/1700.
def keys(id):
    lap=id in('white_collar','student','artist');W_=.34 if lap else .30;Dp=.235 if lap else .125
    body={'white_collar':(.2,.21,.225),'student':(.05,.055,.065),'artist':(.42,.42,.4),'neet':(.02,.022,.025),'bro':(.03,.03,.035),'retiree':(.36,.31,.21)}[id];key={'white_collar':(.03,.03,.035),'student':(.02,.02,.022),'artist':(.75,.75,.73),'neet':(.03,.033,.037),'bro':(.04,.035,.05),'retiree':(.45,.4,.29)}[id]
    bm=flat('bd',body,.35 if lap else .5,metal=.8 if id=='white_collar' else 0);km=flat('ky',key,.55);h=.012 if lap else .02;y0=.045
    rb((0,y0-(Dp/2-.055) if lap else y0,-h/2),(W_,Dp,h),bm,bev=.006 if lap else .008)
    if id in('neet','bro'):
        for c,z in(((.1,1,.5) if id=='neet' else (.7,.15,1),-.001),): rb((0,y0,z),(W_*.95,.11,.003),flat('gl',c,.5,em=1.1),bev=0)
    if id=='retiree': rb((0,y0,.001),(W_*.96,.112,.004),flat('rd',(.2,.18,.13),.7),bev=0)
    if lap: rb((0,y0,-.0005),(W_*.9,.108,.002),flat('rd',tuple(c*.45 for c in body),.6),bev=.001); rb((0,y0-.108,.0004),(.1,.062,.0012),flat('tp',tuple(c*.88 for c in body),.3,metal=.5 if id=='white_collar' else 0),bev=.001)
    kh=.004 if lap else .011;q=random.Random(2);u=W_*.88/15
    for r in range(5):
        x=-W_*.44;row=[1]*15 if r<1 else ([1]*13+[2] if r==1 else [1.5]+[1]*12+[1.5] if r==2 else [1.8]+[1]*11+[2.2]) if r<4 else [1.25,1.25,1.25,6.5,1.25,1.25,1.12,1.13]
        for w in row:
            km2=km
            if id=='neet' and (r,round(x,2)) and q.random()<.05: km2=flat('k2',(.4,.05,.08),.5)
            if id=='retiree' and (w>1 and w<6): km2=flat('k3',(.33,.30,.24),.55)
            rb((x+w*u/2,y0+.043-r*.0212,kh/2),(w*u-.0028,.0184,kh),km2,bev=.0022,seg=2);x+=w*u
    if id=='student':
        for x,y,c,s in((-.13,-.075,(.75,.55,.08),.034),(-.115,-.115,(.6,.08,.07),.026),(.125,-.085,(.08,.45,.42),.034),(.1,-.12,(.6,.55,.5),.022)): bpy.ops.mesh.primitive_cylinder_add(radius=s/2,depth=.0008,location=(x,y,.0006),vertices=(6 if s>.03 else 32));bpy.context.object.data.materials.append(flat('stk',c,.5))
    if not lap:
        bpy.ops.mesh.primitive_uv_sphere_add(radius=.0205,location=(.177,.02,-.008),segments=40,ring_count=20);o=bpy.context.object;o.scale=(.95,1.6,.85);o.data.materials.append(bm);bpy.ops.object.shade_smooth()
        if id!='retiree': rb((.177,.036,.0075),(.0035,.011,.006),flat('wl',(.1,1,.5) if id=='neet' else (.7,.15,1),.5,em=4),bev=.002)
        else: rb((.177,.034,.0105),(.001,.026,.003),flat('wl',(.15,.13,.1),.6),bev=0)
def stage(id,w,h):
    world((.06,.09,.15),.5);light((0,.55,.42),(0,0,0),.6,7,(.5,.8,1),sy=.35);light((-.6,-.1,.35),(0,0,0),.15,3.4,(1,.42,.16));light((.1,-.7,.8),(0,0,0),.6,2.5,(.7,.8,1))
    pit=math.radians(33);dist=1.6;at=Vector((0,.0,0));o=cam((0,-dist*math.cos(pit),dist*math.sin(pit)),at,50);bpy.context.scene.camera.data.sensor_width=36;bpy.context.scene.camera.data.sensor_fit='HORIZONTAL'
    return o
if __name__=='__main__':
    spp,out=int(sys.argv[1]),sys.argv[2]
    for j in sys.argv[3:]:
        id,part=j.split(':')
        try:
            # one viewBox unit is PX metres at the desk. The frame is centred on the middle of the drawing.
            vw,vh=(700,240) if part=='keys' else (250,330);s=reset(vw*2,vh*2,spp);c=stage(id,vw,vh);c.data.lens=36*1.6/(vw*PX)
            if part=='keys': keys(id)
            else: e=arm(id);e.scale=(.84,)*3;e.location=(0,-.03,.022);e.rotation_euler=(math.radians(5),0,math.radians(-9));c.data.shift_y=.1
            render(f'{out}/{id}-{part}.png');print('OK',j,flush=True)
        except Exception: import traceback;traceback.print_exc()
