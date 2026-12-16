export function cistern(ctx){
 const {T,scene}=ctx,clock={value:0},phaseU={value:0},fogDensity={value:.0028},sunDir={value:new T.Vector3(-.19,.49,-.85)},list=[]
 const material=new T.ShaderMaterial({uniforms:{clock,phaseU,fogDensity,sunDir,rain:ctx.weatherState,skyTint:{value:new T.Color(0xa8bcc0)}},
 vertexShader:`
 varying vec3 wp;varying vec2 localUV;
 void main(){localUV=uv*2.-1.;vec4 p=modelMatrix*vec4(position,1.);wp=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}
 `,fragmentShader:`
 uniform float roundTank;uniform float clock,phaseU,fogDensity;uniform vec2 rain;uniform vec3 skyTint,sunDir;
 varying vec3 wp;varying vec2 localUV;
 float hash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
 vec2 drops(vec2 p){
  vec2 cell=floor(p);float n=hash(cell);
  vec2 d=fract(p)-.23-.54*vec2(n,hash(cell+7.));
  float a=fract(clock*1.67+n*5.),l=length(d),s=l-a*.27;
  return d/(.001+l)*cos(152.*s)*exp(-abs(s)*46.)*(1.-a);
 }
 void main(){
  vec2 p=wp.xz;float t=clock;
  // 4-octave cross-rippling basin normals + raindrop rings
  vec2 slope=.055*sin(p.xy*vec2(2.6,4.1)+p.yx*1.9+t*1.35)
            +.036*sin(p.yx*6.8-p*4.2+t*1.95)
            +.022*sin(p*14.5+p.yx*9.4-t*2.6)
            +.012*sin(p.yx*26.-p*18.+t*3.4);
  if(rain.y>.01)slope+=.42*rain.y*(drops(p*1.71)+drops(p.yx*2.28+.5));
  vec3 v=normalize(cameraPosition-wp),n=normalize(vec3(slope.x,1.,slope.y)),r=reflect(-v,n);
  float edge=clamp(1.-mix(max(abs(localUV.x),abs(localUV.y)),length(localUV),step(.5,roundTank)),0.,1.);
  // Physical Schlick Fresnel (F0=0.02)
  float fresnel=clamp(.02+.98*pow(1.-clamp(dot(n,v),0.,1.),4.6),0.,1.);
  // Basin parapet reflection darkening around pool edges
  vec2 q=localUV+r.xz/max(.12,r.y)*.58;
  float wallRefl=smoothstep(.82,.96,mix(max(abs(q.x),abs(q.y)),length(q),step(.5,roundTank)));
  vec3 skyH=phaseU>1.5?vec3(.025,.050,.088):phaseU>.5?vec3(.92,.48,.22):vec3(.64,.76,.84);
  vec3 skyZ=phaseU>1.5?vec3(.006,.016,.034):phaseU>.5?vec3(.24,.17,.26):vec3(.22,.39,.58);
  vec3 refl=mix(skyH,skyZ,pow(clamp(r.y,0.,1.),.65));
  refl=mix(refl,skyTint*.82,clamp(rain.x+rain.y*.75,0.,1.)*.72);
  refl=mix(refl,refl*.24,wallRefl*.78);
  // Underwater stone tile grid + crisp interfering sunlit caustic web
  vec2 tileGrid=abs(fract(p*1.15+slope*.55)-.5);
  float tileJoint=smoothstep(.44,.49,max(tileGrid.x,tileGrid.y));
  float cA=sin(p.x*4.4+p.y*2.9+t*1.65+slope.x*14.);
  float cB=sin(-p.x*3.2+p.y*4.8-t*1.95+slope.y*14.);
  float cC=sin(p.x*6.4-p.y*5.6+t*2.35);
  float caust=pow(clamp(1.-abs(cA+cB)*.48,0.,1.),5.)+pow(clamp(1.-abs(cB-cC)*.52,0.,1.),6.)*.7;
  vec3 deepCol=phaseU>1.5?vec3(.004,.010,.016):phaseU>.5?vec3(.024,.038,.038):vec3(.013,.040,.044);
  vec3 shallowCol=phaseU>1.5?vec3(.012,.024,.028):phaseU>.5?vec3(.085,.076,.050):vec3(.052,.094,.078);
  vec3 col=mix(deepCol,shallowCol,smoothstep(.58,.0,edge));
  col*=(1.-tileJoint*.32);
  col+=vec3(.11,.16,.12)*caust*(1.-.80*(rain.x+rain.y))*(phaseU>1.5?.06:1.);
  // Subtle organic algae/moss only tucked tight against pool corners
  float algae=(1.-smoothstep(.0,.14,edge))*smoothstep(.45,.82,sin(p.x*2.1+p.y*1.7)*.5+.5);
  col=mix(col,vec3(.024,.048,.020),algae*.52);
  col*=.52+.48*smoothstep(0.,.22,edge);
  col=mix(col,refl,.08+.86*fresnel);
  // Crisp solar specular sparkle synced with current time-of-day sun direction
  vec3 sunCol=phaseU>1.5?vec3(.38,.56,.82):phaseU>.5?vec3(1.55,.78,.34):vec3(1.22,1.10,.88);
  float calm=(1.-.84*(rain.x+rain.y));
  col+=sunCol*(pow(max(0.,dot(r,sunDir)),260.)*2.2+pow(max(0.,dot(r,sunDir)),42.)*.22)*calm;
  // Exact scene FogExp2 match
  float dist=distance(cameraPosition,wp);
  float fAmt=1.-exp(-fogDensity*fogDensity*dist*dist);
  col=mix(col,skyTint,clamp(fAmt,0.,1.));
  gl_FragColor=vec4(col,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }
 `})
 material.uniforms.roundTank={value:0}
 const circle=material.clone();circle.uniforms={...material.uniforms,roundTank:{value:1}}
 const dirs=[new T.Vector3(-14,36,-71).normalize(),new T.Vector3(-6,21,-87).normalize(),new T.Vector3(-9,48,-78).normalize()]
 ctx.animate((t,dt,c)=>{
  clock.value=t;const h=ctx.hour||0;phaseU.value=h;sunDir.value.copy(dirs[h]||dirs[0]);
  fogDensity.value=scene.fog?.density??.0028;
  if(scene.fog?.color)material.uniforms.skyTint.value.copy(scene.fog.color);
  for(let m of list)m.visible=c.position.distanceToSquared(m.position)<48000
 })
 ctx.pools=list
 const add=(x,y,z,w,d,round=false)=>{
  let m=new T.Mesh(round?new T.CircleGeometry(w/2,36):new T.PlaneGeometry(w,d),round?circle:material)
  m.position.set(x,y,z);m.rotation.x=-Math.PI/2;scene.add(m);list.push(m)
 }
 if(ctx.pendingPools){for(const args of ctx.pendingPools)add(...args);ctx.pendingPools.length=0}
 return add
}
