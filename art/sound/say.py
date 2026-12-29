import sherpa_onnx as so, sys, numpy as np, wave
M,out,part=sys.argv[1],sys.argv[2],int(sys.argv[3])
t=so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(kokoro=so.OfflineTtsKokoroModelConfig(model=M+'/model.int8.onnx',voices=M+'/voices.bin',tokens=M+'/tokens.txt',data_dir=M+'/espeak-ng-data',dict_dir=M+'/dict',lexicon=M+'/lexicon-us-en.txt'),num_threads=1)))
V=dict(boss=17,trent=15,director=26,raj=16,dad=11,mom=9,granny=20,uncle=19,kid=10,professor=21,friend=18,rosa=5,barber=14,suit=24,stranger=6,guru=12,client=1,cat=6,model=3,agent=8,student=4,retiree=27,white_collar=13,bro=25,artist=2,neet=16)
# one breath, eight syllables: joined speech sounds alive, separate words sound like a list
A=['Bah nah moe, way doe la.','Woe boo nah, may bah doe.']
MORE=dict(cat=['Meow, meow.','Meow.'],guru=['Ohm nah moe, ohm la.','Woe bah ohm, nah moe.'],stranger=['Shoe say see, sue she so.','Who sue nah, she foe.'],agent=['Bee dee boo, bee bah dee.','Doe bee dee, dee boo.'],model=['La lee la, lee low la.','Low la lee, la lee.'])
R=dict(happy='Ha ha ha!',cross='Ugh! Nah.',huh='Huh?')
for i,(k,v) in enumerate(V.items()):
    if i%3!=part: continue
    for n,x in [('a',MORE.get(k,A)[0]),('b',MORE.get(k,A)[1])]+([] if k=='cat' else list(R.items())):
        a=t.generate(x,sid=v,speed=1.0); s=np.array(a.samples); s=s/max(1e-6,abs(s).max())*.9
        w=wave.open(f'{out}/{k}-{n}.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(a.sample_rate);w.writeframes((s*32767).astype('<i2').tobytes());w.close()
