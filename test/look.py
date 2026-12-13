exec(open('test/shaders.py').read().split("if len(sys.argv)>1:")[0])
from PIL import Image
w,h=1088,612
a=I()
fn('glGenFramebuffers',I,ptr)(1,C.byref(a))
fn('glBindFramebuffer',I,I)(0x8D40,a)
for typ,at in [(0x8058,0x8ce0),(0x81a6,0x8d00)]:
 fn('glGenRenderbuffers',I,ptr)(1,C.byref(a))
 fn('glBindRenderbuffer',I,I)(0x8d41,a)
 fn('glRenderbufferStorage',I,I,I,I)(0x8d41,typ,w,h)
 fn('glFramebufferRenderbuffer',I,I,I,I)(0x8d40,at,0x8d41,a)
p=fn('glCreateProgram')()
for typ,src in [(35633,b'layout(location=0)in vec3 pos;layout(location=1)in vec3 col;uniform mat4 vp;out vec3 wp,base;void main(){wp=pos;base=col;gl_Position=vp*vec4(pos,1); }'),(35632,b'in vec3 wp,base;uniform vec3 eye;out vec4 color;void main(){vec3 n=normalize(cross(dFdx(wp),dFdy(wp)));float l=.38+.66*max(dot(n,normalize(vec3(.4,.8,-.4))),0.);color=vec4(mix(pow(max(base*l,vec3(0)),vec3(.4545)),vec3(.72,.79,.82),1.-exp(-dot(eye-wp,eye-wp)*.000001)),1.);}')]:
 s=create(typ);source(s,1,C.byref(S(b'#version 330 core\n'+src)),None);compileShader(s);fn('glAttachShader',I,I)(p,s)
fn('glLinkProgram',I)(p);fn('glUseProgram',I)(p)
b=bytearray(open('test/scene.bin','rb').read());v=(C.c_char*len(b)).from_buffer(b)
loc=fn('glGetUniformLocation',I,S)
fn('glUniformMatrix4fv',I,I,I,ptr)(loc(p,b'vp'),1,0,v)
fn('glUniform3fv',I,I,ptr)(loc(p,b'eye'),1,C.byref(v,64))
fn('glGenBuffers',I,ptr)(1,C.byref(a));fn('glBindBuffer',I,I)(0x8892,a)
fn('glBufferData',I,C.c_ssize_t,ptr,I)(0x8892,len(b)-76,C.byref(v,76),0x88E4)
for j in range(2):
 fn('glEnableVertexAttribArray',I)(j);fn('glVertexAttribPointer',I,I,I,I,I,ptr)(j,3,0x1406,0,24,j*12)
g.glViewport(0,0,w,h);g.glEnable(0xb71);g.glClearColor(*map(C.c_float,[.72,.79,.82,1]));g.glClear(0x4100);g.glDrawArrays(4,0,(len(b)-76)//24);g.glFinish()
data=C.create_string_buffer(w*h*3);g.glReadPixels(0,0,w,h,0x1907,0x1401,data)
print(g.glGetError());Image.frombytes("RGB",(w,h),data.raw,"raw","RGB",0,-1).save('test/'+sys.argv[1]+'.jpg',quality=92)
