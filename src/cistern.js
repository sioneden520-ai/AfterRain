export function cistern(ctx){
 const {T,scene}=ctx,clock={value:0},night={value:0},list=[]
 const material=new T.ShaderMaterial({uniforms:{clock,night,rain:ctx.weatherState,skyTint:{value:scene.fog?.color||new T.Color(0xb6cbcf)}},
 vertexShader:`
 varying vec3 wp;varying vec2 localUV;
 void main(){localUV=uv*2.-1.;vec4 p=modelMatrix*vec4(position,1.);wp=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}
 `,fragmentShader:`
 uniform float clock,night;uniform vec2 rain;uniform vec3 skyTint;
 varying vec3 wp;varying vec2 localUV;
 float hash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
 vec2 drops(vec2 p){
 vec2 cell=floor(p);float n=hash(cell);
 vec2 d=fract(p)-.23-.54*vec2(n,hash(cell+7.));
 float a=fract(clock*1.67+n*5.),l=length(d),s=l-a*.27;
 return d/(.001+l)*cos(152.*s)*exp(-abs(s)*46.)*(1.-a);}
 void main(){
 vec2 p=wp.xz;float t=clock;
 vec2 slope=.048*sin(p.xy*vec2(4.,7.)+p.yx*2.7+t*1.64)+.026*sin(p.yx*13.-p*6.+t*2.3)+.014*sin(p*24.+p.yx*17.-t*3.);
 if(rain.y>.01)slope+=.46*rain.y*(drops(p*1.71)+drops(p.yx*2.28+.5));
 vec3 v=normalize(cameraPosition-wp),n=normalize(vec3(slope.x,1.,slope.y)),r=reflect(-v,n);
 float edge=1.-mix(max(abs(localUV.x),abs(localUV.y)),length(localUV),step(.5,roundTank));
 float f=pow(1.-clamp(dot(n,v),0.,1.),3.);
 vec2 q=localUV+r.xz/max(.09,r.y)*.71;
 float shade=smoothstep(.86,.95,max(abs(q.x),abs(q.y)));
 vec3 refl=mix(skyTint*(.68+.26*r.y),skyTint*.13,shade);
 float wave=sin(p.x*7.+slope.x*14.+t)*sin(p.y*6.+slope.y*19.-t);
 vec3 col=mix(vec3(.014,.082,.074),vec3(.052,.24,.18),.45+.28*wave+.19*sin(p.x*2.+p.y));
 float algae=(1.-smoothstep(.0,.22,edge))*smoothstep(.35,.75,sin(p.x*2.4+p.y*1.9)*.5+.5);
 col=mix(col,vec3(.032,.072,.028),algae*.65);
 col*=.46+.54*smoothstep(0.,.28,edge);
 col=mix(col*(1.-night*.88),refl,.21+.65*f);
 col+=vec3(.56,.76,.72)*pow(max(0.,dot(r,normalize(vec3(.35,.84,-.36)))),160.)*(1.-night);
 col=mix(col,vec3(.04,.07,.045),(1.-smoothstep(.0,.035,edge))*.45);
 col=mix(col,skyTint,smoothstep(37.,155.,distance(cameraPosition,wp)));
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }
 `.replace('uniform float clock','uniform float roundTank;uniform float clock')})
 material.uniforms.roundTank={value:0}
 const circle=material.clone();circle.uniforms={...material.uniforms,roundTank:{value:1}}
 ctx.animate((t,dt,c)=>{clock.value=t;night.value=[0,.34,1][ctx.hour||0];for(let m of list)m.visible=c.position.distanceToSquared(m.position)<26000})
 ctx.pools=list
 return (x,y,z,w,d,round=false)=>{
 let m=new T.Mesh(round?new T.CircleGeometry(w/2,36):new T.PlaneGeometry(w,d),round?circle:material)
 m.position.set(x,y,z);m.rotation.x=-Math.PI/2;scene.add(m);list.push(m)
 }
}