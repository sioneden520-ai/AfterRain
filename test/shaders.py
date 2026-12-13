import ctypes as C,sys,json
from ctypes import wintypes as W
g=C.WinDLL('opengl32')
u=C.windll.user32; d=C.windll.gdi32; ptr=C.c_void_p
u.CreateWindowExW.restype=ptr
hwnd=u.CreateWindowExW(0,'STATIC','',0,0,0,16,16,0,0,0,0)
u.GetDC.restype=ptr
dc=ptr(u.GetDC(ptr(hwnd)))
pfd=(C.c_ubyte*40)()
pfd[0]=40;pfd[2]=1;pfd[4]=36;pfd[9]=32;pfd[23]=24
i=d.ChoosePixelFormat(dc,C.byref(pfd))
d.SetPixelFormat(dc,i,C.byref(pfd))
g.wglCreateContext.restype=ptr
rc=ptr(g.wglCreateContext(dc));g.wglMakeCurrent(dc,rc)
g.glGetString.restype=C.c_char_p
print(hwnd,dc,rc,g.glGetString(0x1f02))
if not rc:sys.exit(1)
g.wglGetProcAddress.restype=ptr
def fn(n,*args):
 return C.WINFUNCTYPE(C.c_int,*args)(g.wglGetProcAddress(n.encode()))
I=C.c_int; S=C.c_char_p
create=fn('glCreateShader',I)
source=fn('glShaderSource',I,I,ptr,ptr)
compileShader=fn('glCompileShader',I)
get=fn('glGetShaderiv',I,I,ptr)
log=fn('glGetShaderInfoLog',I,I,ptr,ptr)
if len(sys.argv)>1:
 shaders=json.load(open(sys.argv[1],encoding='utf8'))
 failed=0
 for n,shader in enumerate(shaders):
  t=0x8B31 if 'gl_Position' in shader else 0x8B30
  sh=create(t)
  src=S(shader.encode('utf8'))
  source(sh,1,C.byref(src),None);compileShader(sh)
  status=I()
  get(sh,0x8B81,C.byref(status))
  if not status.value:
   msg=C.create_string_buffer(1500);log(sh,1500,0,msg)
   print(n,msg.value[:520]);failed+=1
 print('compiled',len(shaders)-failed,'failed',failed)
g.wglMakeCurrent(0,0);g.wglDeleteContext(rc);u.ReleaseDC(ptr(hwnd),dc);u.DestroyWindow(ptr(hwnd))
