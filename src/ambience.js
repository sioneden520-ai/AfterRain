import {piano} from './score.js'
// All sound is made locally. Recordings, live ambience and wildlife use
// separate random streams, independent from the city generator.
const TAU = Math.PI * 2;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
function randomStream(seed) {
  let state = (seed * 4294967296 | 0) || 100597;
  return () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return (state >>> 0) / 4294967296;
  };
}

export function makeAmbience(ctx) {
  const {T,scene,animate,rand=Math.random}=ctx;
  let rng = randomStream(rand());
  animals(T, scene, animate, randomStream(rand()),ctx);
  const R = 24000;
  const frames = seconds => Math.round(seconds * R);
  const pick = (a,b) => a + (b-a) * rng();
  const white = () => rng()*2-1;
  const clip = seconds => new Float32Array(frames(seconds));
  let music=.23,musicBus,score,nextMusic=1.6
  function setMusic(amount){music=clamp(amount);if(musicBus)musicBus.gain.setTargetAtTime(music*.41,audio.currentTime,.11)}
  function scoreTick(){
   if(!audio||audio.state!=='running'||paused||hidden()||!music||audio.currentTime<nextMusic)return
   if(!musicBus){musicBus=audio.createGain();musicBus.gain.value=music*.41;musicBus.connect(audio.destination)}
   score??=piano(audio)
   const play=audio.createBufferSource();play.buffer=score;play.connect(musicBus);play.start()
   nextMusic=audio.currentTime+score.duration+68
  }
  let audio, master, breeze, leaves, camera;
  let volume = .7, paused = false, blocked = false, foot = -1;
  let nextCall = 1, nextCricket = 2, nextDrip = 3, nextWind = 0;
  let lastStep = -100, lastAction = -100;
  const steps = new Map(), actions = new Map();
  const hidden = () => typeof document !== 'undefined' && document.hidden;
  const quiet = () => paused || hidden() || !volume;
  const ready = () => audio && !quiet() && audio.state === 'running';
  function applyVolume() {
    if (!master) return;
    master.gain.setTargetAtTime(quiet() ? 0 : volume*.89, audio.currentTime, .043);
  }
  function setVolume(value) {
    if (Number.isFinite(value)) volume = clamp(value);
    applyVolume();
  }
  function pause(yes = true) {
    const changed = paused !== !!yes;
    paused = !!yes;
    applyVolume();
    // Freeze the audio clock as well as the sound. Queue resume even when a
    // preceding suspend has not yet finished (rapid menu toggles).
    if(!audio)return;
    if(paused && changed)audio.suspend?.().catch(()=>{});
    else if(!paused && (changed||audio.state==='suspended'))audio.resume().catch(()=>{});
  }

  // Narrow, broad or progressively muffled noise bursts. Difference between
  // two one-pole filters provides a soft band pass with no ringing.
  function grit(x, delay, attack, decay, low, high, amp) {
    const start = frames(delay), n = Math.min(x.length-start, frames(attack+decay*6));
    const a = 1 - Math.exp(-TAU * low / R), b = 1 - Math.exp(-TAU * high / R);
    const drop = Math.exp(-1 / (decay * R)), rise = 1 / (attack * R);
    let l=0,h=0,env=0;
    for (let i=0; i<n; i++) {
      const v = white();
      l += a * (v-l); h += b * (v-h);
      env = i<attack*R ? Math.min(1,env+rise) : env*drop;
      x[start+i] += (h-l) * env * amp;
    }
  }
  function ring(x, delay, f, bend, amp, decay, attack=.002) {
    const start = frames(delay), n = Math.min(x.length-start, frames(decay * 7));
    const fade = Math.exp(-1/(R*decay)), sweep = Math.exp(-3.2/(R*decay));
    const inc = TAU / R, rise = 1 / (attack * R);
    let env=1, phase=0;
    for(let i=0; i<n; i++) {
      phase += inc * (f+bend); bend *= sweep;
      x[start+i] += Math.sin(phase) * amp * env * Math.min(i*rise,1);
      env *= fade;
    }
  }
  // Discrete early reflections, then a short, diffuse tail. No feedback loop.
  function buffer(x, peak, space=0) {
    const b = audio.createBuffer(1,x.length,R);
    const data = b.getChannelData(0);
    data.set(x);
    for (let k=0; space && k<9; k++) {
      const offset=frames(.031 + k*.034 + rng()*.015);
      const amp=space*.24*Math.exp(-k*.28)*(k%2?1:-1);
      let damp = 0;
      for (let i=offset; i<x.length; i++) {
        damp += .50*(x[i-offset]-damp);
        data[i] += damp*amp;
      }
    }
    let max=.001;
    for (let i=0; i<data.length; ++i) max = Math.max(max,Math.abs(data[i]));
    for (let i=0;i<data.length;++i) data[i] *= peak/max * Math.min(1,(data.length-i)/360);
    return b;
  }
  function play(b, pan=0, gain=1, rate=1) {
    const src = audio.createBufferSource(), level = audio.createGain();
    src.buffer = b; src.playbackRate.value = rate;
    level.gain.value = gain;
    src.connect(level);
    let pos;
    if (audio.createStereoPanner) {
      pos = audio.createStereoPanner();
      pos.pan.value = clamp(pan,-1,1);
      level.connect(pos); pos.connect(master);
    } else level.connect(master);
    src.onended = () => {
      src.disconnect(); level.disconnect();
      if (pos) pos.disconnect();
    };
    src.start();
  }
  function wind(sec, treble) {
    const len=frames(sec), join=frames(.48);
    const b = audio.createBuffer(2,len,R);
    // Independent stereo gusts and half-second equal-power overlap at loop points.
    for(let ch=0;ch<2;ch++) {
      const data = b.getChannelData(ch);
      let slow=0, mid=0, high=0, hiss=0, sway=0, target=.6, shift=0;
      for(let i=-join;i<len;++i) {
        const noise=white();
        slow += .014*(noise-slow);
        mid  += .060*(noise-mid);
        high += .209*(noise-high);
        hiss += .638*(noise-hiss);
        if (--shift<=0) {
          target = pick(.23,1.15);
          shift = frames(treble ? pick(.047,.67) : pick(.56,2.4));
        }
        sway += (target-sway)*(treble ? .00048 : .000115);
        const s = treble ? (hiss-high)*.013 + (high-mid)*.023
                         : (mid-slow)*.135 + (high-mid)*.017;
        const v = (.5+.85*sway)*s;
        if (i<0) data[len+i]=v;
        else if (i<len-join) data[i]=v;
        else {
          const theta=(i+join-len)*Math.PI/(2*join);
          data[i]=data[i]*Math.sin(theta)+v*Math.cos(theta);
        }
      }
    }
    const src = audio.createBufferSource(), bus=audio.createGain();
    src.buffer=b; src.loop=true;
    bus.gain.value=.62;
    src.connect(bus); bus.connect(master); src.start();
    return bus.gain;
  }
  let wetGain,ceilingFilter;
 function showerTrack(){
   const b=audio.createBuffer(2,7*R,R),rnd=randomStream(.371);
   for(let j=0;j<2;j++){
    const a=b.getChannelData(j);let lp=0,mid=0;
    for(let i=0;i<a.length;i++){
      const n=rnd()*2-1;
      lp+=.019*(n-lp);mid+=.48*(n-mid);
      a[i]=(mid-lp)*.092+n*.013;
    }
    for(let k=0;k<910;k++){
     const off=Math.floor(rnd()*a.length),l=.002+rnd()**4*.027,f=500+rnd()*3340,v=rnd()**3*.066;
     for(let i=0;i<l*R*4;i++)a[(off+i)%a.length]+=v*Math.exp(-i/(l*R))*(.48*Math.sin(6.283*f*i/R*(1+i*.00028))+.5*(rnd()-.5))
    }
   }
   const src=audio.createBufferSource();wetGain=audio.createGain();wetGain.gain.value=0;
   ceilingFilter=audio.createBiquadFilter();ceilingFilter.type='lowpass';ceilingFilter.frequency.value=14500;
   src.buffer=b;src.loop=true;src.connect(ceilingFilter);ceilingFilter.connect(wetGain);wetGain.connect(master);src.start()
 }
 function start() {
    if (blocked) return;
    if (audio) {
      if (audio.state === 'suspended') audio.resume().catch(()=>{});
      applyVolume();
      return;
    }
    const AC = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (!AC) return;
    try {
      audio = new AC({latencyHint:'interactive'});
      master = audio.createGain();
      master.gain.value=0;
      master.connect(audio.destination);
      if (audio.state === 'suspended') audio.resume().catch(()=>{});
      breeze=wind(10.47,false);
      leaves=wind(7.23,true);showerTrack();
      applyVolume();
      if (typeof document !== 'undefined') document.addEventListener('visibilitychange',applyVolume);
    } catch (e) {
      if (audio) audio.close().catch(()=>{});
      audio=null; master=null; blocked=true;
    }
  }
  function footstep(surface,fast) {
    if(surface==='swim'){
      const x=clip(.9);grit(x,.01,.054,.162,74,681,.68);grit(x,.1,.047,.097,473,2900,.16);
      for(let j=0;j<20;j++)grit(x,pick(.08,.51),.001,.016,580,pick(1100,3600),.046);
      return buffer(x,.123,.23)
    }
    const x=clip(.51), f=pick(.90,1.07);
    const water=surface==='water', grass=surface==='grass';
    const toe=pick(.053,.102)*(fast?.72:1);
    // Slightly separated heel and toe impacts, then sole movement over grit.
    ring(x,.003,57*f,63*f,.128,.042,.004);
    ring(x,.006,101*f,46*f,.046,.023,.005);
    grit(x,0,.002,.023,48,500,.53);
    grit(x,toe,.006,.035,95,638,.33);
    grit(x,.004,.008,.046,293,1680,grass?.142:.205);
    if (water) {
      grit(x,.012,.016,.067,600,4300,.24);
      grit(x,toe,.012,.064,1220,7380,.15);
      for(let i=0;i<32;++i) {
        const t=pick(.009,.27), pop=pick(470,2930);
        ring(x,t,pop,-.34*pop,pick(.009,.049)*(1-t*2),pick(.004,.024));
        grit(x,t,.0006,.004,1250,6240,.075);
      }
    } else {
      if (grass) {
        grit(x,.003,.022,.071,777,7100,.114);
        grit(x,toe,.018,.050,1700,6800,.089);
      } else {
        grit(x,.003,.002,.016,1150,4800,.107);
        grit(x,toe+.013,.018,.042,390,2830,.093);
      }
      for(let i=0;i<(grass?40:19);i++) {
        const t = pick(.003,.128)+rng()*.035;
        grit(x,t,.0007,pick(.002,.010),grass?1800:890,pick(2800,6600),pick(.021,.102));
      }
    }
    return buffer(x,fast?.42:.335,.29);
  }
  function step(surface='stone',speed=3) {
    if(surface==='stone'&&ctx.climate?.white>.6&&ctx.climate.shelter<.52)surface='grass';
    if (!ready() || audio.currentTime-lastStep < .115) return;
    lastStep = audio.currentTime;
    foot *= -1;
    const fast = speed>4.65;
    const key = surface+fast+Math.floor(rng()*6);
    if (!steps.has(key)) steps.set(key,footstep(surface,fast));
    play(steps.get(key),foot*.14,pick(.84,1)*clamp(speed/3,.62,1),pick(.91,1.10)*(fast?1.12:1));
  }
  function effect(name) {
    if (name==='light') {
      const x=clip(.21);
      grit(x,0,.001,.012,770,5800,.48);
      grit(x,.037,.001,.008,580,3580,.68);
      ring(x,.038,650,110,.14,.012);
      ring(x,.037,1960,53,.057,.006);
      return buffer(x,.218,.2);
    }
    if(name==='thunder'){
      const x=clip(5.2);
      for(let j=0;j<12;j++)grit(x,pick(.04,1.31),pick(.02,.22),pick(.15,.61),29,pick(90,276),pick(.26,.66));
      grit(x,.08,.008,.38,120,1250,.069);return buffer(x,.31)
    }
    if (name==='map') {
      const x=clip(.36);
      grit(x,.002,.014,.056,410,4600,.27);
      grit(x,.052,.054,.045,710,6200,.29);
      grit(x,.14,.004,.025,90,1200,.48);
      return buffer(x,.132);
    }
    const heavy=name==='complete',wings=name==='wings',x=clip(wings?1.52:heavy?1.24:.58);
    if(wings){
     for(let j=0;j<24;j++)grit(x,pick(0,1.18),.018,.027,125,2400,pick(.08,.27));
     return buffer(x,.13);
    }
    grit(x,.002,.003,.022,240,4700,.4);
    grit(x,.077,.002,.051,90,1500,.52);
    if(heavy){
     grit(x,.2,.005,.14,60,510,.7);
     grit(x,.36,.007,.28,80,330,.52);
    }
    return buffer(x,heavy?.21:.12);
  }
  function sfx(name) {
    if (!ready() || (name!=='complete' && audio.currentTime-lastAction<.054)) return;
    lastAction=audio.currentTime;
    if (!actions.has(name)) actions.set(name,effect(name));
    play(actions.get(name),0,1,name==='light'||name==='map'?pick(.92,1.08):1);
  }

  function song() {
    // Three different phrases. Each syllable continuously inflects pitch.
    const type=Math.floor(rng()*3), x=clip(2.2);
    const scale=pick(.84,1.11), base=[1810,2440,1390][type]*scale;
    const n=[4,7,3][type], pace=pick(.83,1.06);
    let start=.002;
    for(let k=0;k<n;k++) {
      const length = (type===1?pick(.051,.092):pick(.107,.213))*pace;
      const off=frames(start), count=frames(length);
      const pitch=base*pick(.975,1.029), amt=pick(.66,1);
      const curve = [.98,1.24,1.47,1.13][k%4];
      let phase=0;
      for(let i=0;i<count;i++) {
        const r=i/count, u=i/R;
        const multiplier = type===0 ? curve+.38*r-.49*r*r+ .077*Math.sin(r*TAU) :
          type===1 ? 1.21-.38*r+.12*Math.sin(r*Math.PI)+(k<2?.13:0) :
          .89+.51*Math.sin(r*3.7+.23*k)+.11*r;
        phase += TAU * pitch/R * (multiplier+.016*Math.sin(u*TAU*43));
        const env = Math.sin(Math.PI*r)**1.39 * amt * (.89+.11*Math.sin(u*TAU*31));
        x[off+i] += env*(Math.sin(phase)+.093*Math.sin(2*phase)+.024*white());
      }
      start += length+pace*(type===1?pick(.022,.061):pick(.033,.168));
    }
    return buffer(x,pick(.021,.053),.96);
  }
  function cricket() {
    const x=clip(2.3), f=pick(3570,5280);
    for(let k=0;k<4;k++) {
      for(let i=0;i<6;i++) {
        const start=k*.46+i*.026, amp=.22+.78*Math.sin(i*Math.PI/6);
        ring(x,start,f,pick(51,97),amp,.0067,.004);
        grit(x,start,.003,.008,f-300,f+1200,.97);
      }
    }
    return buffer(x,.0108,.4);
  }
  function drip() {
    const x=clip(.52), f=pick(800,1780);
    ring(x,.002,f,-.41*f,.075,.018,.001);
    grit(x,0,.0007,.026,720,5780,.211);
    grit(x,.018,.004,.017,1490,6200,.089);
    return buffer(x,.038,.7);
  }
  // A small library of physical gestures for both street sounds and tapes.
  // The stereo image follows the moving source, even on headphones.
  const durations=[11.2,10.6,14.8,14,11,11.8,11,10.6,12.4,11.6,12.5,13,11.6,11.8,11.5,12,11.9,13.1];
  function soundscape(id) {
    const tape=id<durations.length, length=tape?durations[id]:5.4;
    const b=audio.createBuffer(2,frames(length),R);
    const left=b.getChannelData(0),right=b.getChannelData(1);
    function put(time,duration,pan,level,paint,endPan=pan) {
      const offset=frames(time),n=Math.min(frames(duration),left.length-offset-16);
      if (n<=0) return;
      const x=new Float32Array(n);
      paint(x);
      const li=offset+Math.round(13*Math.max(0,pan));
      const ri=offset+Math.round(13*Math.max(0,-pan));
      const mid=(pan+endPan)/4;
      for(let j=0;j<n;j++){
        const p=pan+(endPan-pan)*j/n;
        const s=x[j]*level*Math.min(1,(n-j)/Math.min(n*.24,3400));
        left[li+j]+=s*(.78-.43*p-.15*mid);
        right[ri+j]+=s*(.78+.43*p+.15*mid);
      }
    }
    function rush(t,d,p,v,lo,hi,rise=.19,end=p) {
      put(t,d,p,v,x=>grit(x,0,d*rise,d*(1-rise)*.36,lo,hi,1),end);
    }
    function knock(t,p,v,f=146) {
      put(t,.48,p,v,x=>{
        grit(x,0,.001,.025,80,900,.65);
        grit(x,.003,.001,.009,940,4900,.29);
        ring(x,.002,f,f*.18,.18,.054);
        ring(x,.004,2.52*f,f*.3,.066,.028);
        ring(x,.003,.68*f,0,.083,.05);
      });
    }
    function metal(t,p,v,f,d=.46) {
      put(t,5*d,p,v,x=>{
        grit(x,0,.0007,.009,740,5200,.19);
        ring(x,.001,f,f*.002,.14,d);
        ring(x,.001,f*1.005,-f*.003,.067,d*.75);
        ring(x,.002,f*1.583,0,.084,d*.75);
        ring(x,.002,f*2.091,0,.052,d*.54);
        ring(x,.004,f*2.768,0,.036,d*.34);
        ring(x,.004,f*4.226,0,.021,d*.22);
      });
    }
    function splash(t,p,v,d=1.5) {
      rush(t,d,p,v*.55,100,1720,.14,p*.5);
      rush(t+.04,d*.85,p*.7,v*.34,680,5500,.1);
      for(let k=0;k<Math.floor(43*d);k++){
        const a=rng()**1.5,f=pick(480,2980),pan=clamp(p+white()*.23,-1,1);
        put(t+d*a,.14,pan,(1-a)*v,x=>{
          grit(x,0,.0008,.011,820,6800,pick(.04,.19));
          ring(x,.002,f,-f*.32,pick(.032,.15),pick(.006,.021));
        });
      }
    }
    function waves(t,v,count) {
      for(let i=0;i<count;i++) {
        const a=t+i*3.35,p=(i%2?.54:-.53);
        rush(a,4.6,p,v*1.12,32,398,.36,-p);
        rush(a+.58,3.8,-p,v*.37,280,4850,.25,p);
        splash(a+1.35,p,v*.47,1.8);
      }
    }
    function flutter(t,p,v) {
      rush(t,.68,p,v*.83,280,4100,.32,-p);
      for(let k=0;k<34;k++){
        const a=pick(.075,.35);
        rush(t+a,.088,p*(1-a*5),pick(.08,.43)*v,960,7700,.046);
      }
      rush(t+.38,.19,-p,v*.88,148,1360,.084);
    }
    // A resonating air column, with slight instability and breathing attacks.
    function horn(t,d,p,v,f,end=p) {
      put(t,d,p,v,x=>{
        let phase=0,wobble=0;
        for(let i=0;i<x.length;i++){
          const a=i/R;
          wobble+=.003*(white()-wobble);
          phase+=TAU*f/R*(1+.004*Math.sin(16*a)+wobble*.048-.071*Math.exp(-15*a)
                          -.025*Math.exp(-12*(d-a))-.042*(end-p)*a/d);
          x[i]=(.13*Math.sin(phase)+.073*Math.sin(phase*1.997)+.053*Math.sin(phase*3.013)
                 +.02*Math.sin(phase*4.01)+.015*wobble)
              *Math.min(1,a/.17,(d-a)/.29)*(.8+.1*Math.sin(a*7)+wobble);
        }
      },end);
    }
    function shutter(t,p,v) {
      knock(t,p,v,460);knock(t+.058,p,.66*v,362);
      rush(t+.052,.28,p,.37*v,630,3600,.023);
    }
    function arrive(t) {
      // The passing bogies slow down. Contact noise thins to a brake squeal.
      rush(t,5.55,-.86,1.42,24,296,.52,.62);
      rush(t+.24,4.8,-.81,.49,200,2150,.53,.73);
      horn(t+.06,1.19,-.71,.42,349.2);horn(t+.08,1.18,-.73,.26,440);
      for(let i=0;i<9;i++){
        const at=t+.21+i*.25+i*i*.028,p=-.79+i*.153,vol=.72*(1-p*p);
        knock(at,p,vol,92);knock(at+.077+i*.021,p,.73*vol,95);
        metal(at+.096+i*.021,p,.22*vol,430,.118);
      }
      put(t,5.1,-.74,.81,x=>{
        let motor=0,brake=0,rattle=0;
        for(let i=0;i<x.length;i++){
          const a=i/R,q=i/x.length,stop=clamp((1-q)*7);
          rattle+=.006*(white()-rattle);
          motor+=TAU/R*(161-116*q*q+2*rattle);
          brake+=TAU/R*(824-172*q*q+15*Math.sin(13*a)+87*rattle);
          x[i]=stop*(.25+q)*(.103*Math.sin(motor)+.048*Math.sin(motor*2.016)
            +clamp((q-.38)*2)*(.72+.18*Math.sin(a*20)+rattle)
            *(.042*Math.sin(brake)+.021*Math.sin(brake*1.508)+.012*Math.sin(brake*2.05)));
        }
      },.48);
      rush(t+4.27,1.62,.28,.62,390,5660,.066);
      knock(t+4.96,-.16,.54,79);
    }
    function doors(t,open) {
      const joint=open?t:t+1.01;
      rush(t-.15,1.22,.01,.46,480,4550,.048);
      knock(joint,-.03,.96,94);knock(joint+.075,.06,.65,183);
      metal(joint+.02,.08,.28,311,.18);
      for(const s of [-1,1]){
        const a=t+(s<0?.035:.013),p=open?.07*s:.72*s,q=.79*s-p;
        rush(a,1.11,p,.67,73,920,.34,q);
        horn(a,.98,p,.24,open?146:118,q);
        for(let i=0;i<8;i++)knock(a+.125*i,p+(q-p)*i/8,.13,194);
        knock(open?a+.96:a,.68*s,.45,121);
      }
    }
    const leavesAndWater=(t,v)=>{
      for(let j=0;j<180;j++){
        const a=pick(.1,6.5),pan=white()*.83;
        const f=pick(350,1190),g=pick(.08,1)*v;
        put(t+a,.41,pan,g,x=>{
          grit(x,0,.001,.014,527,5800,.48);
          ring(x,.001,f,f*.24,.12,.028);
          ring(x,.003,f*2.33,0,.045,.045);
        });
      }
      rush(t,7.6,-.5,v*.28,750,6500,.23,.53);
    };
    if(tape){
      shutter(.09,-.08,.43);
      rush(.13,.74,.12,.34,240,5350,.04);
      rush(length-.67,.51,.06,.24,480,6300,.18);
      knock(length-.28,0,.34,336);
    }
    switch(id) {
      case 0: // Greenhouse. Wet leaves, a clay pot set down and soil watered.
        leavesAndWater(.3,.57);
        rush(1.7,1.14,-.38,.8,100,1250,.46);
        knock(2.55,-.26,.9,124);metal(2.565,-.26,.43,368,.13);
        splash(3.84,.35,.93,3.25);splash(5.43,-.12,.84,2.36);
        metal(8,.32,.52,447,.24);knock(8,.32,.54);
        put(8.42,2.2,-.63,2.2,x=>x.set(song().getChannelData(0).subarray(0,x.length)));
        break;
      case 1: // The library card comes out, is stamped, then put away.
        [1.01,2.31,2.98].forEach((t,k)=>flutter(t,.48,.72-k*.09));
        rush(4.21,.85,-.37,.68,230,3200,.39,.45);
        knock(5.24,.47,.52,182);shutter(5.44,.44,.42);
        knock(6.34,-.1,1.05,91);knock(6.47,-.1,.51,264);
        metal(6.48,-.1,.18,734,.11);
        flutter(7.62,-.48,.67);rush(8.51,.64,.26,.7,250,1950,.54);
        knock(8.91,.04,.9,74);
        break;
      case 2: // Arrival, sliding doors, luggage, warning chime and closing latch.
        arrive(.5);doors(6.46,true);
        rush(7.85,1.8,-.74,.54,90,1440,.32,.6);
        for(let j=0;j<7;j++)knock(7.91+j*.24,-.59+j*.16,.47,104+j*4);
        metal(9.73,-.44,.67,659.26,.55);metal(10.24,-.44,.65,440,.7);
        doors(11.48,false);
        rush(12.69,1.86,.34,.77,37,510,.36,.77);
        horn(12.82,1.46,.17,.4,93,.7);break;
      case 3: // Relay. The three remembered gestures yield to the birds.
        shutter(.86,.06,.68);rush(1.03,1.16,-.37,.54,630,4360,.24,.46);
        leavesAndWater(1.53,.39);splash(1.85,-.54,.59,1.63);
        flutter(4.06,.29,.57);knock(4.98,0,.74,91);knock(5.1,0,.37,264);
        metal(5.89,.43,.63,659.26,.6);metal(6.42,.43,.61,440,.78);
        rush(7.09,2.7,.52,.73,25,1310,.35,-.28);
        for(let t of [8.52,10.95])put(t,2.2,t>10?.61:-.53,2.7,x=>x.set(song().getChannelData(0).subarray(0,x.length)));
        break;
      case 4: // Key scratching bronze. A much larger resonance answers it.
        for(let i=0;i<9;i++){
          const t=1+i*.36+pick(-.07,.08);
          rush(t,.32,-.4+i*.06,.53,865,3600,.34);
          metal(t,.05,.22,pick(656,1065),.084);
        }
        metal(4.92,.1,1.07,173,1.73);metal(5.1,.25,.48,86,1.41);
        rush(6.7,3.8,.7,.76,70,1150,.31,-.54);
        break;
      case 5: // Boardwalk, camera shutter and wings taking off.
        waves(.12,.6,3);
        for(let i=0;i<4;i++)knock(.84+i*.68,-.56+i*.16,.67,pick(115,147));
        shutter(4.13,.14,1);splash(5.07,-.47,.76);
        for(let i=0;i<13;i++) rush(5.25+i*.33,.42,-.65+.117*i,.87-i*.053,108,965,.25);
        shutter(8.43,.17,.48);break;
      case 6: // Shopping arcade. Escalator, descending lift, trolley wheels.
        for(let i=0;i<26;i++) knock(.55+i*.23,-.52,.17,132);
        horn(.62,4.6,-.54,.23,62);metal(2.12,.36,.66,880,.4);metal(2.58,.36,.68,698,.53);
        rush(3.67,1.48,.4,.7,115,1430,.32,-.16);knock(4.76,.01,.64);
        rush(5.15,4.8,.68,.77,75,980,.39,-.81);
        for(let i=0;i<19;i++){
          const t=5.56+i*.185,p=.71-i*.081;
          knock(t,p,.62*(1-p*p),209);metal(t+.034,p,pick(.11,.29),pick(602,804),.094);
        }
        break;
      case 7: // Tower. Cables under strain and glass tumbling down the shaft.
        rush(.33,8,-.81,.94,27,345,.45,.82);
        rush(1.62,5.63,.66,.42,630,2250,.51,-.47);
        for(let t of [1.4,3.53,4.61]) {
          metal(t,.53,.42,126,.81);horn(t+.07,.74,.46,.39,204);
        }
        knock(5.76,.56,.94,74);rush(5.74,1.45,.52,.75,436,6480,.043,-.22);
        for(let i=0;i<42;i++){
          const a=rng()**2;
          metal(5.83+a*3.52,.48-a*.91,(1-a)*pick(.09,.36),pick(900,2180),.14);
        }
        break;
      case 8: // Forge. Furnace draws, pneumatic hammer, steam.
        rush(.36,10.48,-.68,1.28,29,770,.21,.18);
        for(let t of [1.29,2.73,4,5.19,6.27,7.33]){
          rush(t-.37,.68,.46,.38,340,3800,.27);
          knock(t,.36,1.12,63);metal(t,.33,.74,226,.45);metal(t+.021,-.45,.38,498,.23);
        }
        rush(8.18,3.7,-.26,.78,295,4750,.07,.63);splash(8.27,-.32,.52,1.34);
        break;
      case 9: // Cooling tower. Valve, deluge, residual drips.
        for(let i=0;i<8;i++){
          const t=.76+i*.27;
          metal(t,-.38,.54,269,.13);knock(t,-.41,.4,124);
        }
        rush(2.68,6.4,.01,1.67,32,475,.31);
        for(let j=0;j<6;j++)splash(2.91+j*.72,white()*.7,.88,2.5);
        for(let t of [8.6,9.23,9.94])put(t,.54,white()*.45,3,x=>x.set(drip().getChannelData(0)));
        break;
      case 10: // Ferry. Chain runs, engine catches and moves offshore.
        waves(.25,.78,4);
        for(let i=0;i<21;i++){
          const t=1.1+i*.123+pick(-.034,.037);
          metal(t,-.45+i*.016,pick(.29,.64),pick(324,459),.138);
          knock(t,-.48,.45,132);
        }
        knock(3.87,-.08,.98,61);
        horn(4.1,2.21,-.51,.69,196);horn(4.16,2.12,-.49,.47,247);
        for(let i=0;i<44;i++)knock(5.39+i*.14,-.34+i*.024,.52-i*.009,69);
        rush(5.55,6,-.28,1.12,28,426,.19,.78);break;
      case 11: // Two long lighthouse blasts, surf breaking below.
        waves(.11,.85,4);
        for(let t of [1.25,6.43]){
          horn(t,3.14,.36,1,113);horn(t+.084,3.04,.42,.71,168.4);
          horn(t+.28,3.38,-.54,.36,112.6);
        }
        splash(10.27,-.47,.66,1.7);break;
      case 12: // Theatre. Clappers, drum roll, gong and closing curtain.
        for(let t of [.86,1.47,2.09,2.42,2.73]) {
          knock(t,-.52,.78,395);knock(t+.028,-.42,.47,638);
        }
        for(let i=0;i<20;i++)knock(3.02+i*.136,.27,.25+i*.035,91);
        knock(5.9,.05,1,78);metal(5.92,.04,1.1,192,1.49);
        metal(6.03,-.23,.56,272,1.42);
        rush(7.68,3.25,.78,.62,180,2100,.31,-.86);knock(10.14,-.68,.37);
        break;
      case 13: // School. A bouncing ball slows, then the end-of-day bell.
        for(let i=0,t=.78;i<11;i++,t+=.93*.81**i) {
          const p=-.68+i*.124,vol=.96*.88**i;
          knock(t,p,vol,103);knock(t+.037,p,vol*.31,177);
        }
        rush(4.53,.72,.44,.68,370,2190,.28);
        for(let i=0;i<28;i++)metal(5.76+i*.096,.48,.32,536+white()*2,.21);
        for(let i=0;i<6;i++)knock(8.71+i*.29,.35-i*.18,.58-i*.07,125);
        break;
      case 14: // Observatory. Dome gears, latch and camera exposure.
        rush(.58,6.18,-.82,1.28,23,560,.36,.83);
        horn(.99,4.46,-.65,.42,72,.72);
        for(let i=0;i<30;i++){
          const p=-.68+i*.046;
          knock(1.05+i*.148,p,.22,147);metal(1.13+i*.148,p,.13,286,.08);
        }
        knock(5.62,.65,.95,77);metal(5.66,.58,.54,173,.76);
        shutter(6.76,-.07,.75);
        rush(6.96,3.55,.61,.41,132,1200,.29,-.46);
        shutter(9.78,-.07,.54);break;
      case 15: // Turbine. Gusts sweep through the blades in groups of three.
        rush(.39,10.37,.54,1.47,28,426,.41,-.49);
        horn(.73,9.33,-.18,.39,61);
        for(let i=0;i<9;i++){
          const t=.86+i*1.04,p=(i%3-1)*.52;
          rush(t,1.37,p-.22,i%3?.87:1.13,68,1240,.28,p+.22);
          rush(t+.12,.74,p,.37,820,2650,.35);
          if(i%3===0)metal(t+.18,p,.49,104,.44);
        }
        break;
      case 16: // Running track. Starting whistle and several passing runners.
        rush(.51,8.85,-.54,.48,350,3300,.18,.72);
        horn(1.14,.68,.44,.28,1264);horn(1.17,.64,.41,.19,1312);
        for(let j=0;j<4;j++)for(let i=0;i<27;i++) {
          const t=2.24+i*(.23+j*.011)+j*.16,p=-.91+i*.071,vol=(1-p*p)*(.78-j*.12);
          knock(t,p,vol,88+j*15);rush(t+.04,.14,p,vol*.51,480,3200,.08);
        }
        metal(9.26,-.38,.49,592,.35);metal(9.63,-.38,.47,592,.43);
        break;
      case 17: // Airport. A low approach, tyre chirps, reverse thrust.
        rush(.46,11.64,-.83,2.13,24,372,.53,.86);
        rush(1.72,9.24,-.79,.65,265,2610,.47,.86);
        horn(.81,9.52,-.84,.48,176,.85);
        horn(1.16,9.26,-.79,.18,724,.83);
        for(let t of [6.43,6.81]){
          knock(t,.12,1.04,65);rush(t,.65,.14,.67,410,2940,.13,.43);
        }
        rush(7.21,4.86,.34,1.67,55,1180,.23,.9);
        break;
      case 18: waves(.01,1,1);splash(2.59,.37,.45,2.32);break;
      case 19:
        rush(.1,4.9,.03,.87,32,270,.37);
        metal(1.46,-.32,.78,134,.8);metal(1.69,.13,.43,212,.61);knock(2.41,.38,.42,85);
        break;
      case 20:
        rush(.1,4.5,-.46,.57,550,3390,.31,.52);
        for(let i=0;i<8;i++)knock(.56+pick(0,3.45),white()*.31,pick(.24,.57),pick(185,350));
        break;
      case 21:
        rush(.14,4.76,.42,.72,170,1700,.36,-.48);
        for(let i=0;i<5;i++)metal(1.63+pick(0,1.42),white()*.36,pick(.19,.46),pick(435,860),.29);
        break;
    }
    // Unequal wall returns per ear, with a damped recirculating tail.
    const space=[.46,.24,.71,.39,.62,.18,.81,.45,.69,1,.41,.35,.87,.61,.66,.23,.47,.27][id]??.36;
    const hall=id===9?1.72:1;
    let peak=.001,energy=0;
    for(let ear=0;ear<2;ear++){
      const channel=ear?right:left;
      const dry=channel.slice();
      for(const path of (ear?[.029,.064,.107]:[.037,.053,.092])){
        const delay=frames(path*hall),reflect=.05*space;
        let lpf=0;
        for(let i=delay;i<channel.length;i++){
          lpf+=.44*(dry[i-delay]-lpf);
          dry[i]+=lpf*space*.15;
          channel[i]+=lpf*reflect;
        }
      }
      if(tape)for(let i=0;i<channel.length;i++)channel[i]*=Math.min(1,i/8400,(channel.length-i)/17000);
      for(let i=0;i<channel.length;i++){
        const s=channel[i];
        peak=Math.max(peak,Math.abs(s));energy+=s*s;
      }
    }
    const rms=Math.sqrt(energy/(2*left.length));
    const level=Math.min((tape?.62:.124)/peak,(tape?.062:.016)/Math.max(.0001,rms));
    for(let i=0;i<left.length;i++) {left[i]*=level;right[i]*=level}
    return b;
  }

  const recordings=new Map(),districtSounds=new Map();
  function recording(i) {
    if(!recordings.has(i)){
      // Re-rendering a tape after eviction preserves its exact performance.
      const current=rng;
      try {
        rng=randomStream(.41768+i*.027);
        if(recordings.size>=3)recordings.delete(recordings.keys().next().value);
        recordings.set(i,soundscape(i));
      } finally {rng=current}
    }
    return recordings.get(i);
  }
  let playback,radio,radioGain,deadline=0;
  let nextLocal=0,previousDistrict=-1;
  animate((_,dt,cam)=>{
    scoreTick();
    if(!ready())return;
    if(ctx.climate&&wetGain){
     const {shower,shelter}=ctx.climate;
     wetGain.gain.setTargetAtTime(shower*(1-.59*shelter)*.89,audio.currentTime,.11);
     ceilingFilter.frequency.setTargetAtTime(14100-12800*shelter,audio.currentTime,.12);
    }
    if(ctx.thunderAt&&ctx.clock>ctx.thunderAt){ctx.thunderAt=0;if(ctx.climate?.shower>.95&&!playback)sfx("thunder")}
    
    camera=cam;
    const t=audio.currentTime;
    const {x,z}=camera.position;
    const district=Math.max(Math.abs(x),Math.abs(z))<168 ? -1 :
      Math.abs(z)>=Math.abs(x)?(z>0?0:3):(x>0?1:2);
    if(previousDistrict!==district){
      previousDistrict=district;nextLocal=t+.52;
    }
    if (t>nextWind) {
      const local = .86+.14*Math.cos(x*.081-z*.15);
      const air=([1.43,1.19,.79,1.26][district]??1)*(1-(ctx.climate?.shelter||0)*.62);
      const leaf=[.53,.61,1.31,.72][district]??1;
      breeze.setTargetAtTime(air*local*(.68+.21*Math.sin(t*.43)+.11*Math.sin(t*1.17)),t,.34);
      leaves.setTargetAtTime(leaf*local*(.75+.39*Math.sin(t*.66)+.18*Math.cos(t*2.14)),t,.16);
      nextWind=t+.2;
    }
    if(district>=0 && t>nextLocal){
      if(!districtSounds.has(district))districtSounds.set(district,soundscape(18+district));
      play(districtSounds.get(district),white()*.58,pick(.55,.95),pick(.79,1.15));
      nextLocal=t+(district===0?pick(5.1,8.2):pick(9,17));
    }
    if (t>nextCall&&ctx.hour!==2&&(ctx.climate?.white||0)<.42) {
      play(song(),white()*.84,district===1?.59:1);
      nextCall=t+pick(3.2,9.7);
    } else if (t>nextCricket&&(ctx.climate?.white||0)<.42) {
      if(rng()<.72) play(cricket(),white()*.89,pick(.42,.91));
      nextCricket=t+pick(6.7,15.4);
    } else if (t>nextDrip) {
      play(drip(),white()*.82,pick(.49,.97));
      nextDrip=t+pick(3.4,10.8);
    }
  });
  function background(duck) {
    const now=audio.currentTime;
    for(const parameter of [breeze,leaves])parameter.setTargetAtTime(duck?.23:.62,now,.14);
    nextWind=now+.19;
  }
  function stopVoice(){
    deadline=0;
    if(!playback)return;
    const src=playback;playback=null;
    src.onended=null;
    try{src.stop()}catch{}
    src.disconnect();
  }
  function tuneNoise(noise){
    if(!audio||!master)return;
    if(!radio&&noise>=0){
      radio=audio.createBufferSource();
      const clip=audio.createBuffer(1,2*R,R),a=clip.getChannelData(0);
      let v=0;
      for(let j=0;j<a.length;j++){v=.75*v+.25*white();a[j]=v*(.65+.35*Math.sin(j/2500))}
      radio.buffer=clip;radio.loop=true;radioGain=audio.createGain();radioGain.gain.value=0;
      radio.connect(radioGain);radioGain.connect(master);radio.start();
    }
    if(radioGain)radioGain.gain.setTargetAtTime(noise<0?0:.004+.048*noise,audio.currentTime,.065)
  }
  async function voice(i){
    stopVoice();
    if(!audio||!master||!Number.isInteger(i)||i<0||i>=durations.length)return;
    try{
      const data=recording(i);
      const src=audio.createBufferSource();
      src.buffer=data;const band=audio.createBiquadFilter();band.type="lowpass";band.frequency.value=3500;const g=audio.createGain();g.gain.value=.28;src.connect(band);band.connect(g);g.connect(master);
      src.onended=()=>{
        src.disconnect();
        if(playback===src){playback=null;deadline=0;}
      };
      playback=src;
      const when=audio.currentTime+.052;
      src.start(when);
      deadline=when+data.duration;
    }catch(error){stopVoice();console.warn('Field recording',error?.message)}
  }
  return {start,setVolume,setMusic,pause,step,sfx,voice,stopVoice,tuneNoise,playing:()=>!!audio&&deadline>audio.currentTime};
}

// Tiny animated silhouettes share one streaming vertex buffer. World-space
// positions allow walls and foliage to occlude them without any special passes.
function animals(T, scene, animate, rng,ctx) {
  const pick = (a,b) => a+(b-a)*rng();
  const geometry=new T.BufferGeometry();
  const vertices=new Float32Array(4096*3), colors=new Float32Array(vertices.length);
  const pos=new T.BufferAttribute(vertices,3).setUsage(T.DynamicDrawUsage);
  const col=new T.BufferAttribute(colors,3).setUsage(T.DynamicDrawUsage);
  geometry.setAttribute('position',pos); geometry.setAttribute('color',col);
  const mesh=new T.Mesh(geometry,new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true}));
  mesh.name='Rain garden | Swifts and butterflies';
  mesh.frustumCulled=false; scene.add(mesh);
  let cursor=0,cx,cy,cz,s,c,scale,bankSin,bankCos;
  function orient(x,y,z,heading,sz,bank) {
    cx=x;cy=y;cz=z;s=Math.sin(heading);c=Math.cos(heading);scale=sz;
    bankSin=Math.sin(bank);bankCos=Math.cos(bank);
  }
  function vertex(x,y,z,tint) {
    const rx=x*bankCos-y*bankSin;
    colors[cursor]=tint.r; vertices[cursor++]=cx+(rx*c+z*s)*scale;
    colors[cursor]=tint.g; vertices[cursor++]=cy+(x*bankSin+y*bankCos)*scale;
    colors[cursor]=tint.b; vertices[cursor++]=cz+(-rx*s+z*c)*scale;
  }
  const dark=new T.Color(0x323837),primaries=new T.Color(0x4c514e);
  const flock=Array.from({length:11},(_,i)=>({
    lateral:(i%2?-1:1)*(.46+i*.361+pick(-.5,.5)),
    lag:i*1.38+pick(-1.3,1.3), alt:pick(-1.39,1.68),
    scale:pick(.64,1.05), cycle:pick(3.8,5.1), seed:pick(0,20)
  }));
  const direction=new T.Vector3();
  let startTime,flightX=0,flightZ=-42,heading=0,altitude=18,span=18,count=9;
  function birds(t,cam) {
    if (startTime===undefined) startTime=t;
    let age=t-startTime;
    if (age>span+12.5) {
      startTime=t; age=0;
      cam.getWorldDirection(direction);
      const sign=rng()<.5?1:-1;
      const px=cam.position.x+direction.x*57,pz=cam.position.z+direction.z*57;
      heading=rng()<.5 ? (sign>0 ? 0 : Math.PI) : sign*Math.PI/2;
      flightX=clamp(Math.round(px/56),-9,9)*56-Math.sin(heading)*158;
      flightZ=clamp(Math.round(pz/56),-9,9)*56-Math.cos(heading)*158;
      altitude=pick(17,38); span=35; count=Math.floor(pick(4,12));
    }
    if (age>span) return;
    const d=age*9.1,wayX=Math.sin(heading),wayZ=Math.cos(heading);
    for (let i=0;i<count;i++) {
      const b=flock[i],a=age+b.seed;
      const lane=b.lateral+Math.sin(a*.86)*.87+Math.sin(age*.65)*1.57;
      const x=flightX+wayX*(d-b.lag)+wayZ*lane;
      const z=flightZ+wayZ*(d-b.lag)-wayX*lane;
      const y=ctx.altitude(z,x)+altitude+b.alt+Math.sin(a*.98)*.41+Math.sin(age*.65)*1.92;
      orient(x,y,z,heading+.079*Math.cos(a*.86),b.scale*clamp((span-age)*.55),-.21*Math.sin(a*.86));
      const beat=TAU*age*b.cycle+b.seed;
      const flap=clamp(.65+1.24*Math.sin(a*2.53));
      const elbow=.14+flap*.67*Math.sin(beat);
      const tip=.04+flap*.91*Math.sin(beat-.75);
      for(const side of [-1,1]) {
        const x1=side*.273*Math.cos(elbow),y1=.273*Math.sin(elbow);
        const x2=x1+side*.36*Math.cos(tip),y2=y1+.36*Math.sin(tip);
        vertex(0,.01,.256,dark);vertex(side*.073,-.055,0,dark);vertex(0,0,-.353,dark);
        vertex(0,0,-.066,dark);vertex(side*.102,0,-.352,dark);vertex(0,0,-.285,dark);
        vertex(0,0,.122,dark);vertex(x1,y1,.151,dark);vertex(0,0,-.109,dark);
        vertex(x1,y1,.151,dark);vertex(x1,y1,-.068,dark);vertex(0,0,-.109,dark);
        vertex(x1,y1,.151,primaries);vertex(x2,y2,-.134,primaries);vertex(x1,y1,-.068,primaries);
      }
    }
  }
  const ivory=new T.Color(0xffedb5), amber=new T.Color(0xe4a241),rim=new T.Color(0x5c4331);
  const butterflies=[];
  for(let i=0;i<1380;i++) {
    const edge=(Math.floor(rng()*19)-9)*56+(rng()<.5?-1:1)*pick(4.9,8.5);
    const depth=pick(-504,504), axis=rng()<.5;
    butterflies.push({
      x:axis?edge:depth,z:axis?depth:edge,
      phase:rng()*TAU, y:pick(.81,1.81), radius:pick(.67,1.51),
      speed:pick(.58,1.5), w:pick(8,13), color:rng()<.51?ivory:amber
    });
  }
  function insects(t,cam) {
    for(const b of butterflies) {
      const dx=b.x-cam.position.x,dz=b.z-cam.position.z;
      if (dx*dx+dz*dz>400) continue;
      const a=t*b.speed+b.phase;
      const x=b.x+b.radius*Math.sin(a)+.21*Math.sin(a*2.89);
      const z=b.z+b.radius*Math.cos(.91*a)+.24*Math.cos(a*2.31);
      const y=ctx.altitude(z,x)+b.y+.32*Math.sin(a*2.6)+.11*Math.cos(a*6)+.047*Math.sin(t*b.w*TAU);
      const dist=Math.hypot(x-cam.position.x,y-cam.position.y,z-cam.position.z);
      if (dist>18 || dist<.72) continue;
      const size=clamp((18-dist)*.17)*clamp((dist-.72)*1.19)*.056;
      orient(x,y,z,Math.atan2(Math.cos(a),-Math.sin(.91*a)),size,.41*Math.cos(a*2));
      const beat=.42+.85*Math.sin(t*b.w*TAU+b.phase),dxWing=Math.cos(beat),dy=Math.sin(beat);
      for(const side of [-1,1]) {
        const w=dxWing*side;
        vertex(0,0,.19,b.color);vertex(.92*w,.92*dy,.72,b.color);vertex(w,dy,-.06,b.color);
        vertex(0,0,.19,b.color);vertex(w,dy,-.06,b.color);vertex(.57*w,.57*dy,-.60,b.color);
        vertex(0,0,.19,b.color);vertex(.57*w,.57*dy,-.60,b.color);vertex(0,0,-.34,b.color);
        vertex(.92*w,.92*dy,.72,rim);vertex(w,dy,-.06,rim);vertex(1.09*w,1.09*dy,.53,rim);
      }
      if(cursor>=vertices.length-72) break;
    }
  }
  const pollenGeo=new T.BufferGeometry(),seeds=new Float32Array(330*3);
  for(let i=0;i<seeds.length;++i) seeds[i]=rng()*18;
  pollenGeo.setAttribute('position',new T.BufferAttribute(seeds,3));
  const pollenMat=new T.ShaderMaterial({
    uniforms:{uTime:{value:0},uPixel:{value:1}},
    vertexShader:`
      uniform float uTime,uPixel;
      varying float brightness;
      void main(){
        float seed=position.y*1.99+position.z;
        vec3 drift=vec3(.11*uTime+.19*sin(seed+uTime*.68),
          .23*sin(seed+uTime*.72)-.057*uTime,.06*uTime+.21*cos(seed+uTime*.33));
        vec3 local=mod(position-cameraPosition+drift+9.,18.)-9.;
        float d=length(local);
        float pulse=.5+.5*sin(seed+uTime*.96);
        brightness=smoothstep(.86,2.8,d)*(1.-smoothstep(5.,9.,d))*(.13+.44*pulse*pulse);
        vec4 mv=viewMatrix*vec4(local+cameraPosition,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp((9.+4.*sin(seed))*uPixel/max(d,1.),1.1,5.);
      }`,
    fragmentShader:`
      varying float brightness;
      void main(){
        vec2 uv=gl_PointCoord-.5;
        float glow=1.-smoothstep(.0,.25,dot(uv,uv));
        gl_FragColor=vec4(1.,.844,.5,glow*brightness);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    transparent:true,depthWrite:false
  });
  const pollen=new T.Points(pollenGeo,pollenMat);
  pollen.name='Rain garden | Pollen'; pollen.frustumCulled=false;
  pollen.onBeforeRender=(renderer)=>{
    pollenMat.uniforms.uPixel.value=clamp(renderer.domElement.height/980,.67,1.7);
  };
  scene.add(pollen);
  animate((t,dt,cam)=>{
    cursor=0;
    if(ctx.hour!==2){birds(t,cam); if(ctx.seasonU.value<1.5&&ctx.climate?.shower<.62)insects(t,cam)}
    mesh.visible=cursor>0;
    geometry.setDrawRange(0,cursor/3);
    if(cursor) {
      pos.clearUpdateRanges(); col.clearUpdateRanges();
      pos.addUpdateRange(0,cursor); col.addUpdateRange(0,cursor);
      pos.needsUpdate=col.needsUpdate=true;
    }
    pollenMat.uniforms.uTime.value=t;
  });
}
