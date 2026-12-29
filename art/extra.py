import sys
from hands import *
def cylx(p,r,h,m,rot=(90,0,0),v=40):
    bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=h,location=p,rotation=[math.radians(a) for a in rot],vertices=v);o=bpy.context.object;o.data.materials.append(m);return o
def wire(pts,r,c):
    k=bpy.data.curves.new('t','CURVE');k.dimensions='3D';k.bevel_depth=r;s=k.splines.new('NURBS');s.points.add(len(pts)-1)
    for q,p in zip(s.points,pts): q.co=(*p,1)
    s.use_endpoint_u=True;k.materials.append(flat('wr',c,.5));o=bpy.data.objects.new('w',k);bpy.context.collection.objects.link(o)
# metres: x -.1...1, z 0...39, front at y=0
def neet():
    k=flat('k',(.02,.022,.025),.4,metal=.4)
    for c,s in(((-.095,.12,.19),(.006,.24,.38)),((.095,.12,.19),(.006,.24,.38)),((0,.12,.003),(.19,.24,.006)),((0,.12,.377),(.19,.24,.006)),((0,.235,.19),(.19,.006,.38))): rb(c,s,k)
    rb((0,.2,.24),(.15,.01,.2),flat('pcb',(.02,.10,.06),.5));g=flat('g',(.1,1,.5),.4,em=9)
    for z in(.29,.09): 
        cylx((0,.05,z),.062,.02,k);bpy.ops.mesh.primitive_torus_add(major_radius=.058,minor_radius=.0035,location=(0,.038,z),rotation=(math.radians(90),0,0));bpy.context.object.data.materials.append(g)
        for i in range(7): rb((0,.045,z),(.1,.003,.013),flat('bl',(.05,.09,.08),.4),(0,i*360/14,0),0)
    rb((.0,.08,.195),(.17,.1,.035),flat('gpu',(.09,.1,.11),.35,metal=.6));wire([(.06,.03,.05),(.1,-.02,.14),(.02,-.01,.2),(.06,.1,.27)],.004,(.5,.05,.05));wire([(.04,.03,.05),(-.02,-.02,.12),(-.07,0,.18),(-.05,.1,.25)],.004,(.6,.4,.05));rb((.03,.1,.386),(.09,.07,.012),flat('piz',(.4,.27,.16),.9),(0,0,14))
    light((0,.1,.2),(0,-1,.2),.1,.5,(.2,1,.6))
def bro():
    q=random.Random(5)
    for k in(0,1):
        z=.29-k*.175;rb((0,.0,z),(.2,.016,.15),flat('k',(.02,.02,.022),.3),(-4,0,0),.004);rb((0,-.0095,z),(.19,.001,.138),flat('s',(.01,.018,.03),.2,em=.4),(-4,0,0),0);y=z-.03+k*.03
        for i in range(12):
            up=q.random()<(.68 if k==0 else .35);h=q.uniform(.012,.034);n=y+(h*.6 if up else -h*.6);n=min(max(n,z-.045),z+.045);c=(.12,.8,.4) if up else (1,.12,.12);m=flat('c',c,.4,em=3.2);rb((-.083+i*.015,-.0125,(y+n)/2),(.009,.001,abs(n-y)+.006),m,(-4,0,0),0);rb((-.083+i*.015,-.0122,(y+n)/2),(.0018,.001,abs(n-y)+.026),m,(-4,0,0),0);y=n
    cylx((0,.03,.18),.012,.36,flat('st',(.1,.1,.11),.3,metal=1),(0,0,0));cylx((0,.03,.004),.07,.008,flat('st',(.1,.1,.11),.3,metal=1),(0,0,0))
def retiree():
    b=flat('b',(.40,.35,.24),.5);d=flat('d',(.27,.235,.16),.55);k=flat('k',(.03,.028,.022),.5)
    rb((0,.12,.145),(.19,.24,.29),b,bev=.006)
    for z in(.262,.222): rb((0,-.002,z),(.165,.008,.033),d,bev=.002);rb((0,-.007,z+.003),(.14,.003,.004),k,bev=0);rb((.06,-.007,z-.009),(.016,.004,.006),b,bev=.001)
    for i in range(7): rb((-.03,-.001,.03+i*.013),(.09,.003,.005),k,bev=0)
    rb((.06,-.003,.05),(.034,.008,.034),d,bev=.002);rb((.06,-.007,.05),(.022,.008,.022),b,bev=.002);cylx((.06,-.004,.09),.003,.004,flat('l',(.2,1,.3),.4,em=8));rb((-.03,-.0055,.18),(.06,.001,.042),flat('n',(.75,.6,.15),.8),(0,5,0),0);[rb((-.034,-.0065,.19-i*.009),(.036-.008*(i%2),.001,.0018),k,(0,5,0),0) for i in range(3)]
    lace=flat('lc',(.72,.7,.63),.95,bump=1,scale=900);rb((0,.1,.293),(.205,.22,.004),lace,bev=.001)
    for i in range(9): cylx((-.092+i*.023,-.012,.288),.0125,.003,lace)
    f=flat('fr',(.35,.2,.07),.35,metal=.3);rb((0,.07,.345),(.105,.012,.09),f,(-8,0,0),.003);rb((0,.0625,.345),(.085,.002,.07),flat('ph',(.2,.3,.36),.4),(-8,0,0),0)
    for x,c,h in((-.018,(.55,.36,.25),(.1,.06,.04)),(.02,(.25,.13,.08),(.02,.015,.015))): cylx((x,.0605,.35),.0115,.002,flat('fc',c,.6),(82,0,0));cylx((x,.061,.355),.0125,.0015,flat('hr',h,.7),(82,0,0));cylx((x,.0608,.325),.017,.0015,flat('bd',(.5,.2,.15),.7),(82,0,0))
if __name__=='__main__':
    spp,out=int(sys.argv[1]),sys.argv[2]
    for j in sys.argv[3:]:
        id,part=j.split(':')
        try:
            if part=='beside':
                reset(400,800,spp);globals()[id]();world((.07,.10,.16),.7);light((-.7,-.55,.35),(0,0,.2),.4,7,(.5,.8,1));light((.6,.1,.6),(0,0,.2),.2,5,(1,.42,.16));light((0,-1.2,.5),(0,0,.2),.5,4,(.7,.8,1));cam((-.16,-2.2,.42),(0,0,.195),108)
            else:
                reset(760,760,spp);person(id,'neutral',turn=0,rz=180);world((.05,.08,.13),.4);light((0,1.3,.35),(0,0,.05),.9,46,(.45,.75,1));light((1.0,.1,.5),(0,0,0),.4,34,(1,.42,.16));light((-.7,-1.5,.7),(0,0,-.1),.9,16,(.55,.7,1));cam((0,-1.9,.06),(0,0,-.13),88)
            render(f'{out}/{id}-{part}.png');print('OK',j,flush=True)
        except Exception: import traceback;traceback.print_exc()
