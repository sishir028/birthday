import { createCanvas, Path2D } from "@napi-rs/canvas";
import { writeFileSync } from "node:fs";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { resolve } from "node:path";

const W = 1920, H = 1080, horizon = 682, moonX = 994, moonY = 249;
const {sin, cos, PI, abs, min, max, exp, sqrt, atan2, floor} = Math;
const TAU = PI*2;
const clamp = v => min(1,max(0,v));
const lerp = (a,b,t) => a+(b-a)*t;
const smooth = x => x*x*(3-2*x);
const step = (v,a,b) => smooth(clamp((v-a)/(b-a)));
let seed=7117;
function rand(){seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)/4294967296}
const grid=Float32Array.from({length:256*256},()=>2*rand()-1);
const n=(x,y)=>grid[(x&255)+((y&255)<<8)];
function noise(x,y) {
  const a=floor(x),b=floor(y),u=smooth(x-a),v=smooth(y-b);
  return lerp(lerp(n(a,b),n(a+1,b),u),lerp(n(a,b+1),n(a+1,b+1),u),v);
}
function fbm(x,y,count=6) {
  let f=0, k=.53;
  for(let i=0;i<count;i++){
    f+=k*noise(x,y);
    const t=x*1.72+y*1.21;
    y=y*1.72-x*1.21;x=t;k*=.53;
  }
  return f;
}
const ctx=(w=W,h=H)=>createCanvas(w,h).getContext("2d");
const hex=s=>s.match(/../g).map(x=>parseInt(x,16));
function ramp(...keys) {
  const stops=keys.map(([v,h])=>[v,hex(h)]);
  return p=>{
    let j=1;
    while(j<stops.length-1 && p>stops[j][0])j++;
    const a=stops[j-1],b=stops[j];
    return a[1].map((v,i)=>lerp(v,b[1][i],clamp((p-a[0])/(b[0]-a[0]))));
  };
}
function stops(grad,list) {
  for(const [v,c] of list)grad.addColorStop(v,c);return grad;
}
function fill(ctx, color, path) {ctx.fillStyle=color;ctx.fill(new Path2D(path))}
function stroke(ctx,color,w,path) {ctx.lineWidth=w;ctx.strokeStyle=color;ctx.stroke(new Path2D(path))}
function oval(ctx,x,y,w,h,col) {
  ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,TAU);ctx.fill();
}
function light(ctx,x,y,r,colors){
  ctx.fillStyle=stops(ctx.createRadialGradient(x,y,0,x,y,r),colors);ctx.fillRect(x-r,y-r,2*r,2*r);
}
function makeOrb() {
  const c=ctx(128,128);
  light(c,64,64,64,[[0,"#fffad7"],[.075,"#ffecaf"],[.17,"#ffbb57b8"],[.4,"#ff842b3d"],[.64,"#ff632e12"],[1,"#ff453400"]]);
  return c.canvas;
}
const orb=makeOrb();
function dot(c,x,y,size,alpha=1) {
  c.globalAlpha=alpha;
  c.drawImage(orb,x-size,y-size,2*size,2*size);c.globalAlpha=1;
}

const sky=ctx(W,horizon);
const base=sky.createImageData(W,horizon);
function atmosphere() {
  const gradient=ramp([0,"090d29"],[.16,"1b1c48"],[.39,"4a326b"],[.56,"86517f"],[.78,"e18583"],[.916,"ffb474"],[1,"f5ab79"]);
  for(let y=0;y<horizon;y++){
    const p=y/horizon;
    const row=gradient(p);
    for(let x=0;x<W;x++){
      const r=(x-moonX)/W,nx=x/356,ny=y/220;
      const nebula=exp(-((y-0.347*x+81)**2)/44018);
      const mist=fbm(nx*3+3,ny*6+1,6);
      const lake=exp(-(((p-.884)*3)**2+(r*4.3)**2));
      let red=row[0]+lake*38,green=row[1]+lake*47,blue=row[2]+lake*23;
      const way=(1+1.12*mist)*nebula*(1-p)**2;
      red+=way*41;green+=way*27;blue+=way*44;
      const cl=fbm(nx*1.3+9,ny*4+31+noise(nx*2,ny)*.77,7)+.24*fbm(nx*5,ny*11)+.29*abs(2*r);
      const cloud=step(cl,.13,.6)*step(p,.08,.44)*(1-.77*exp(-(((p-.36)*6)**2+(r*9)**2)));
      const silk=(.4+mist)*exp(-((p-.49)**2)*4);
      const rim = cloud*(1-step(cl,.23,.63))*step(p,.18,.67);
      const haze=exp(-((p-.88)**2)*18)*fbm(nx*.6+38,ny*7+12)*.63;
      const shade=(1-.15*(r*2)**2);
      const d=(rand()+rand()-1)*3.8+mist*3.3;
      const at=4*(x+W*y);
      base.data[at]=shade*(red+28*silk+rim*132-cloud*44+40*haze)+d;
      base.data[at+1]=shade*(green+9*silk+rim*64-cloud*30+44*haze)+d;
      base.data[at+2]=shade*(blue+22*silk+rim*49-cloud*22+64*haze)+d;
      base.data[at+3]=255;
    }
  }
  sky.putImageData(base,0,0);
  for(let i=0;i<4480;i++){
    const x=rand()*W,y=rand()*545;
    const a=(1-step(y,250,545))*(1-step(Math.hypot(x-moonX,y-moonY),105,0));
    const size=0.18+rand()**5*1.1;
    sky.globalAlpha=a*(rand()*.67+.28);
    oval(sky,x,y,size,size,rand()<.48?"#ffd8ac":"#f4f2ff");
    if(size>1.05)dot(sky,x,y,size*6,a*.36);
  }
  sky.globalAlpha=1;
  sky.globalCompositeOperation="screen";
  light(sky,moonX,moonY,416,[[0,"#fff7b0ed"],[.18,"#ffbc76b9"],[.41,"#ff8e6e59"],[1,"#fb748800"]]);
  sky.globalCompositeOperation="source-over";
  light(sky,moonX,moonY,108,[[0,"#fffef1"],[.62,"#ffeabbec"],[.7,"#ffca7db2"],[.89,"#ffb96316"],[1,"#ffba6900"]]);
  oval(sky,moonX,moonY,72,72,"#fffade");
  sky.save();
  sky.beginPath();sky.arc(moonX,moonY,71,0,TAU);sky.clip();
  for(let i=0;i<675;i++){
    const x=moonX+(rand()-.5)*149,y=moonY+(rand()-.5)*153;
    const d=fbm(x/46,y/48);
    if(d>-.04)oval(sky,x,y,rand()**2*14,rand()**2*11,`rgba(230,154,88,${.035+rand()*.032})`);
  }
  sky.restore();
  for(let i=0;i<40;i++){
    const x=moonX+(rand()>.5?-1:1)*(56+rand()*184);
    const y=moonY+26+rand()*86;
    sky.globalAlpha=.08;
    oval(sky,x,y,rand()*129,rand()**3*5,"#ffe3bd");
  }
  sky.globalAlpha=1;
}

const villages=[];
function mountains() {
  const tones=["#b26b80","#834d70","#54395f","#372849","#211b39","#12132c"];
  const fogs=["#fdaf8e","#d88788","#ac6783","#704469","#473050","#1b1735"];
  tones.forEach((tone,i)=>{
    const tops=new Float32Array(W);
    const floorY=548+35*i;
    const rSeed=45.6+32*i;
    for(let x=0;x<W;x++){
      const side=abs((x/W-.5)*2);
      const noisy=fbm(x/300,rSeed,8)+0.33*fbm(x/144,rSeed+5);
      const ragged=0.5*abs(fbm(x/166,rSeed-2,7));
      const slope=side**1.28*(132+16*i);
      const peak=(noisy-ragged)*(82+side*123);
      tops[x]=floorY-slope+(0.51+0.49*side)*peak+24*sin(x/390+i*3.7)+12*cos(x/70+i*1.06);
    }
    sky.fillStyle=stops(sky.createLinearGradient(0,Math.min(...tops),0,horizon),[[0,tone],[.38,tone],[1,fogs[i]]]);
    sky.beginPath();
    sky.moveTo(0,horizon);
    for(let x=0;x<W;x++)sky.lineTo(x,tops[x]);
    sky.lineTo(W,horizon);sky.fill();
    for(let x=0;x<W;x+=2) {
      const q=tops[x];
      if(i<3) {
        const side=step(tops[Math.max(x-12,0)]-tops[Math.min(x+12,W-1)],-14,10);
        sky.fillStyle=`rgba(255,185,136,${(.013+rand()*.028)*side})`;
        sky.beginPath();sky.moveTo(x,q);sky.lineTo(x+5,q+2);
        sky.lineTo(x-lerp(9,42,rand()),q+lerp(16,85,rand()));sky.fill();
      }
      if(i>=3) {
        const size=(3+rand()**3*18)*(i-2)*.55;
        sky.fillStyle=tone;
        sky.beginPath();sky.moveTo(x,q-size);
        for(let n=1;n<=4;n++){
          sky.lineTo(x-(size*n*.05),q-size+n*.25*size);
          sky.lineTo(x+size*.012,q-size+n*.18*size);
        }
        sky.lineTo(x-2,q+6);sky.lineTo(x+size*.21,q+2);sky.lineTo(x,q-size);sky.fill();
      }
    }
    if(i>=3 && i<=5) {
      for(let k=0;k<10;k++){
        const cx=rand()*W;
        for(let j=0;j<120;j++){
          const x=Math.round(cx+(rand()+rand()-1)*190);
          if(x<3||x>W-3) continue;
          const y=lerp(tops[x]+8,horizon,rand()**.64);
          if(y>horizon-1 || y<560 || x>858 && x<1079 && rand()<.89)continue;
          const size=(rand()**3*10+1)*(i-2)/2.4;
          if (size>5) {
            sky.fillStyle="#311c37";
            const h=rand()*6+2;
            sky.fillRect(x-4,y-h,8,h+1);
            sky.beginPath();sky.moveTo(x-6,y-h);sky.lineTo(x+4,y-h-3);sky.lineTo(x+6,y-h);sky.fill();
          }
          dot(sky,x,y,size,.62+rand()*.36);
          if(size>3.6&&y>655) villages.push({x,y,r:size,a:rand()*TAU});
        }
      }
    }
  });
  sky.fillStyle="#18132e";sky.fillRect(0,horizon-2,W,2);
}

function paperLantern() {
  const c=ctx(384,416);c.translate(192,208);
  light(c,0,7,184,[[0,"#ffcc4ed4"],[.18,"#ff8b29a3"],[.53,"#fa561936"],[1,"#ff2d1500"]]);
  const body=stops(c.createLinearGradient(0,-70,0,63),[[0,"#e75626"],[.1,"#f88027"],[.42,"#ffae35"],[.79,"#ffed78"],[1,"#ffaf24"]]);
  const silhouette="M-51 -54C-47 -65 40 -69 50 -56Q57 -50 54 -33L40 55Q0 71 -39 55L-54 -34Q-56 -48 -51 -54Z";
  fill(c,body,silhouette);
  c.save();c.clip(new Path2D(silhouette));
  const grain=stops(c.createLinearGradient(-55,0,55,0),[[0,"#c92b1f9c"],[.12,"#e9401559"],[.2,"#ffe19e37"],[.4,"#ffe8a136"],[.77,"#fff29e23"],[1,"#c137258d"]]);
  c.fillStyle=grain;c.fillRect(-58,-69,120,145);
  for(let i=0;i<1350;i++){
    c.strokeStyle=i%2?"#97342a29":"#fff4a830";
    c.beginPath();c.moveTo(rand()*112-56,rand()*135-67);
    const x=rand()*112-56,y=rand()*135-67;
    c.moveTo(x,y);c.lineTo(x+rand()*5-2.5,y+rand()*7-4);c.stroke();
  }
  for(const x of [-38,-18,19,38]){
    c.beginPath();c.moveTo(x,-66);c.quadraticCurveTo(x*1.24,-32,x*.75,63);c.strokeStyle="#af331c40";c.lineWidth=.75;c.stroke();
  }
  light(c,-4,33,85,[[0,"#fffef6ff"],[.24,"#fff9c9"],[.6,"#ffdf698c"],[1,"#ffd34800"]]);
  c.restore();
  oval(c,0,54,39,7,"#a02e17");
  oval(c,0,54,37,5.7,"#ffac29");
  oval(c,0,54,15,3.9,"#fff8b2");
  stroke(c,"#ffc23b",1.5,"M-39 55Q2 68 39 55");
  light(c,0,49,51,[[0,"#fffddb"],[.35,"#ffce42a1"],[1,"#ff922800"]]);
  return c.canvas;
}

function boat() {
  const c=ctx(560,280);c.translate(280,222);
  const ink="#100f23";
  // Two silhouettes, shoulders touching, seen from behind.
  fill(c,ink,"M-78 -21Q-75 -80 -65 -86L-43 -97L-43 -112L-17 -111L-17 -99L6 -88Q17 -76 25 -21Z");
  fill(c,ink,"M-53 -122C-56 -152 -18 -154 -10 -138Q-5 -121 -13 -103L-29 -95Q-45 -97 -53 -122");
  fill(c,ink,"M-53 -121L-59 -132L-55 -128L-55 -141L-52 -137Q-43 -153 -26 -150L-34 -153Q-10 -155 -7 -137L-3 -141L-7 -129L-11 -118L-40 -120Z");
  stroke(c,"#77374c",1.6,"M-68 -81Q-59 -88 -44 -92M-53 -124Q-58 -143 -38 -147");
  fill(c,ink,"M-8 -21L-2 -78Q0 -85 14 -88L18 -112L37 -109L44 -87Q65 -82 70 -69L83 -21Z");
  fill(c,"#161123","M-1 -112C-2 -151 39 -146 44 -120Q46 -109 47 -91Q52 -72 70 -66Q60 -61 48 -65C49 -56 39 -41 43 -34Q25 -43 20 -58Q-3 -59 1 -85Q4 -94 -1 -112");
  stroke(c,"#462334",2,"M3 -126Q13 -149 39 -130M32 -123Q40 -99 30 -75Q28 -56 40 -51");
  stroke(c,"#82474e",1.8,"M23 -139Q45 -137 45 -110Q46 -81 61 -71");
  fill(c,"#171126","M-34 -82Q-13 -98 13 -90Q-3 -85 -10 -70Z");
  for(let i=0;i<9;i++){
    c.strokeStyle=i%2?"#171329":"#2e1a30";
    c.lineWidth=1.1;
    c.beginPath();c.moveTo(42,-118);c.bezierCurveTo(49+rand()*9,-87,36+rand()*28,-69,60+rand()*24,-59+rand()*22);c.stroke();
  }
  fill(c,ink,"M-189 -66Q-105 -27 54 -38Q153 -39 177 -73C163 -32 150 -14 126 -4Q71 8 -129 -1Q-163 -18 -189 -66Z");
  stroke(c,"#ffbb73",1.7,"M-188 -66Q-105 -27 54 -38Q153 -39 177 -73");
  stroke(c,"#45304a",2,"M-165 -40Q-61 -13 126 -27");
  stroke(c,"#8f4540",2,"M-180 -53Q-136 -35 -91 -34M109 -34Q160 -48 172 -67");
  stroke(c,ink,4,"M65 -39L223 8");
  fill(c,ink,"M159 -13L170 -14L242 7L238 14Z");
  for(const x of [-132,121]){
    const y=x<0?-52:-54;
    c.fillStyle="#391b29";c.fillRect(x-10,y-18,20,27);
    c.fillStyle="#ffce77";c.fillRect(x-7,y-16,14,20);
    dot(c,x,y-5,61);
    c.fillStyle="#512634";c.fillRect(x-9,y-19,19,2);
  }
  return c.canvas;
}

atmosphere();
mountains();
const lamp=paperLantern(), canoe=boat();
const twinkles=Array.from({length:138},()=>({x:rand()*W,y:rand()*452,size:rand()**2*10+3,phase:TAU*rand()}));
const lanterns=Array.from({length:192},(_,i)=>{
  const k=rand()**2;
  return {x:rand()*W,y:487+rand()*172,travel:104+rand()*(i<151?337:638),size:i<151?2+10*k:13+rand()**2*28,
    tilt:rand()*4,phase:rand(),alpha:rand()*.36+.58};
});
for(const [x,y,d,sz,phase] of [[204,625,530,87,.44],[1655,690,670,73,.55],[699,588,376,40,.44],
  [1224,556,417,38,.17],[803,581,260,23,.24],[608,528,462,52,.82],[1376,520,330,48,.86],
  [355,534,407,57,.34],[1125,609,401,26,.48],[1888,768,852,131,.43],[499,692,665,83,.12]]){
  lanterns.push({x,y,travel:d,size:sz,alpha:1,phase,tilt:rand()*4});
}
lanterns.sort((a,b)=>a.size-b.size);
const ripples=Array.from({length:3010},()=>({x:rand()*W,y:rand(),a:rand(),r:rand()**2}));
const flares=Array.from({length:95},()=>({x:rand()*W,y:285+rand()*844,a:rand(),r:rand()**3}));
const waterveil=stops(sky.createLinearGradient(0,horizon,0,H),[[0,"#57386526"],[.6,"#1d143653"],[1,"#060d26b9"]]);
const scene=ctx(),screen=ctx(),upper=ctx(W,horizon),surface=ctx(),reflected=ctx();

function lantern(c,x,y,r,angle,opacity) {
  if(opacity<.005)return;
  c.save();c.translate(x,y);c.rotate(angle);c.globalAlpha=opacity;
  c.drawImage(lamp,-r*1.92,-r*2.08,3.84*r,4.16*r);c.restore();
}
function rowMirror(c,source,y0,y1,origin,amp,t) {
  for(let y=y0;y<y1;y++){
    const depth=(y-y0)/(y1-y0);
    const q=(.06+depth**1.31)*amp;
    const dx=(sin(y*.39-t*3)+sin(y*1.84+t*4)+.63*sin(y*.091-t*2))*q;
    const dy=(sin(y*.167+t*2)+.68*sin(y*.92-t*3)+.31*cos(y*.61+t*3))*q*.93;
    const from=max(0,min(origin-1,Math.round(origin-(y-y0)-dy)));
    c.drawImage(source,0,from,W,1,dx-24,y,W+48,1);
  }
}
function frame(t) {
  const a=t*TAU;
  upper.drawImage(sky.canvas,0,0);
  upper.globalCompositeOperation="screen";
  for(const p of twinkles) {
    const k=.4+.38*sin(p.phase+a*3);
    dot(upper,p.x,p.y,p.size,k);
    if(p.size>11) {
      upper.globalAlpha=k*.8;
      oval(upper,p.x,p.y,.61,p.size*.46,"#fff1ad");
      oval(upper,p.x,p.y,p.size*.33,.65,"#fffae1");
      upper.globalAlpha=1;
    }
  }
  for(let k=0;k<3;k++){
    const progress=(t+.07+k*.346)%1;
    if(progress>.113)continue;
    const p=progress/.113;
    const x=[1750,1060,835][k]-p*527, y= [61,26,65][k]+p*230;
    upper.globalAlpha=sin(PI*p)**2;
    const tail=stops(upper.createLinearGradient(x,y,x+180,y-77),[[0,"#fff9c8"],[1,"#ffe79b00"]]);
    upper.beginPath();upper.moveTo(x,y);upper.lineTo(x+180,y-77);upper.strokeStyle=tail;upper.lineWidth=1.7;upper.stroke();
    dot(upper,x,y,16,sin(PI*p));
  }
  upper.globalCompositeOperation="source-over";
  for(const p of lanterns) {
    const progress=(t+p.phase)%1;
    const x=p.x+(6+p.size*.58)*sin(a+p.tilt)+23*(progress-.5);
    const y=p.y-progress*p.travel;
    const free=step(Math.hypot(x-moonX,y-moonY),78,160);
    const alpha=p.alpha*step(progress,0,.141)*step(1-progress,0,.18)*free*(.95+.05*sin(a*7+p.x));
    lantern(upper,x,y,p.size*(1-.26*progress),.13*sin(a*2+p.tilt)+.08*cos(a+p.x),alpha);
  }
  scene.drawImage(upper.canvas,0,0);
  rowMirror(scene,upper.canvas,horizon,H,horizon,13,a);
  scene.fillStyle=waterveil;scene.fillRect(0,horizon,W,H-horizon);
  for(const v of villages){
    const p=sin(a*2+v.a);
    const y=horizon+3+randFixed(v.x)*36;
    scene.globalAlpha=.19+.124*p;
    for (let j=0;j<6;j++) {
      oval(scene,v.x+sin(j*v.x+a*2)*2.5,y+j*3,2.55+1.55*cos(j*29+v.x+a),.87,"#ffb477");
    }
    scene.globalAlpha=1;
  }
  for(const p of ripples) {
    const v=(p.y+.013*sin(a*2+5*p.y+p.a*2))**1.38;
    const y=horizon+v*(H-horizon);
    const x=p.x+(v*16+2)*sin(a+p.a*13);
    const wave=sin(a*3+p.a*49)*.5+.5;
    const spread=exp(-(((moonX-10-x)/(58+188*v))**2));
    const length=(1+p.r*11)*(1+v*2.1);
    scene.globalAlpha=(.04+p.r*.26)*(.35+.65*wave);
    oval(scene,x,y,length,.41+v*(.65+p.a),p.a<.52?"#130d27":spread>.47?"#ffd09c":"#bf8cb3");
    if(p.a<.4) {
      scene.globalAlpha=spread*(wave*.64+.22)*(.35+.65*p.r);
      oval(scene,x,y,length*.66,.47+v*1.13,"#fff0b0");
    }
  }
  scene.globalAlpha=1;
  const xBoat=947+10*cos(a),yBoat=863+1.9*sin(3*a);
  surface.clearRect(0,0,W,H);
  surface.save();surface.translate(xBoat,yBoat);surface.rotate(.014*sin(a*3+.27));surface.scale(.84,.84);
  surface.drawImage(canoe,-280,-222);surface.restore();
  reflected.clearRect(0,0,W,H);
  rowMirror(reflected,surface.canvas,Math.round(yBoat)-3,Math.round(yBoat)+170,Math.round(yBoat)+1,16,a);
  scene.globalAlpha=.59;scene.drawImage(reflected.canvas,0,0);scene.globalAlpha=1;
  for(let i=0;i<9;i++) {
    const phase=(t+i/9)%1;
    scene.globalAlpha=.32*(1-phase);
    scene.strokeStyle=i%3?"#ffbb8b":"#2b2141";
    scene.lineWidth=i%2?1.6:1;
    scene.beginPath();scene.ellipse(xBoat,yBoat+1,119+phase*233,4+phase*30,0,0,TAU);scene.stroke();
  }
  scene.globalAlpha=1;scene.drawImage(surface.canvas,0,0);
  for(const [x,y,s,k] of [[190,986,28,.4],[404,877,18,3],[1488,898,20,2.3],[1636,821,15,1],[687,773,12,2.2],[1324,752,9,1.6],[1232,971,22,1.5],[599,940,23,1.1],[1722,1032,38,.9]]) {
    const xx=x+s*.88*sin(a+k),yy=y+1.5*cos(a*3+k);
    lantern(scene,xx,yy,s,-.036*sin(a*3+k),1);
    scene.globalAlpha=.53;
    for(let j=0;j<12;j++) {
      scene.globalAlpha=(.54+.16*sin(j+a*4))*(1-j/12);
      oval(scene,xx+sin(j*a+k)*4,yy+s*(.58+j*.18),s*.21*(1+.4*cos(j+a*2)),s*.084,"#ffad41");
    }
    scene.globalAlpha=1;
  }
  for(const p of flares){
    const phase=TAU*p.a;
    const x=p.x+36*cos(a+phase),y=p.y+45*sin(2*a+phase*2.3);
    const alpha=(.51+.49*cos(phase+3*a))**1.3;
    dot(scene,x,y,5+p.r*35,alpha*.76);
  }
  const vignette=stops(scene.createRadialGradient(W*.5,H*.46,250,W*.5,H*.5,W*.608),[[0,"#080b2000"],[.68,"#0b081a10"],[1,"#0308228c"]]);
  scene.fillStyle=vignette;scene.fillRect(0,0,W,H);
  const scale=1.012+0.009*(1-cos(a));
  screen.drawImage(scene.canvas,(1-scale)*W/2+6*sin(a),(1-scale)*H/2,W*scale,H*scale);
  return screen.canvas;
}
function randFixed(x){return abs(sin(471*x+343))%1}

if (!process.argv.includes("--encode")) {
  const c=frame(0);
  writeFileSync("lanterns-preview.jpg",c.toBuffer("image/jpeg",96));
  writeFileSync("lanterns-mid.jpg",frame(.52).toBuffer("image/jpeg",94));
} else {
  const fps=30, length=14;
  const encoder=spawn(resolve("node_modules\\@ffmpeg-installer\\win32-x64\\ffmpeg.exe"),[
    "-hide_banner","-loglevel","error","-y","-f","rawvideo","-pixel_format","rgba","-video_size",`${W}x${H}`,"-framerate",String(fps),
    "-i","pipe:0","-an","-vcodec","libx264","-pix_fmt","yuv420p","-preset","slow","-crf","21","-maxrate","3500k","-bufsize","4800k",
    "-movflags","+faststart","-metadata","title=A Lake Full of Wishes",resolve("film-optimized.mp4")
  ],{stdio:["pipe","ignore","inherit"]});
  const done=once(encoder,"close");
  for(let i=0;i<length*fps;i++) {
    const bytes=frame(i/(length*fps)).data();
    if(!encoder.stdin.write(bytes))await once(encoder.stdin,"drain");
    if (i%90===0) console.log("frame",i);
  }
  encoder.stdin.end();
  const [code]=await done;
  if(code)throw Error(`encoder failed with exit ${code}`);
}
