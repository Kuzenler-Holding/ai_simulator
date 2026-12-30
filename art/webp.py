import glob,os
from PIL import Image,ImageChops,ImageDraw,ImageFilter
D='src/assets/';O='.art/out/';t=0
def save(im,p,q,aq=70):
    global t
    im.save(p,quality=q,alpha_quality=aq,method=6);t+=os.path.getsize(p)
for f in glob.glob(O+'final/*.png'):
    im=Image.open(f).convert('RGBA').resize((640,680),Image.LANCZOS)
    save(im,D+'cast/'+os.path.basename(f)[:-3]+'webp',75)
for f in glob.glob(O+'rooms/*.png'):
    im=Image.open(f).convert('RGBA')
    if f.endswith('office.png'):  # two paper notes that lie exactly on each other come out black
        for x in range(300,400):
            for y in range(235,305):
                r,g,b,a=im.getpixel((x,y))
                if a>200 and r+g+b<130: im.putpixel((x,y),(176,104,136,a))
    save(im,D+'rooms/'+os.path.basename(f)[:-3]+'webp',62)
for f in glob.glob(O+'desk/*.png'):
    im=Image.open(f).convert('RGBA'); k=os.path.basename(f)[:-4]
    if k.endswith('beside'): im=im.crop(im.getbbox())
    if k.endswith('back'): im=im.resize((620,620))
    if k=='bro-back':  # a gap in the sleeve: cloth from just above, with soft edges
        m=Image.new('L',im.size); ImageDraw.Draw(m).ellipse((462,438,508,484),fill=255); im.paste(ImageChops.offset(im,-4,46),(0,0),m.filter(ImageFilter.GaussianBlur(4)))
    save(im,D+'desk/'+k+'.webp',72)
print(t//1024,'KB')
