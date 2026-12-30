import {chromium} from "playwright-core";
import {pathToFileURL} from "node:url";
import assert from "node:assert/strict";
const browser=await chromium.launch({headless:true,channel:'chrome'});
const p=await browser.newPage({viewport:{width:844,height:390},deviceScaleFactor:2});
const errors=[];
p.on('pageerror',e=>errors.push(e.message));
p.on('console',m=>{if(m.type()==='error') errors.push(m.text())});
await p.addInitScript(()=>{
  const audio = window.AudioContext;
  window.AudioContext=class extends audio {
    constructor(opts){super(opts);window.recordingContext=this}
  };
  document.addEventListener('load',e=>{
    if(e.target.tagName==='SCRIPT'&&e.target.src.endsWith('birthday.config.js')){
      birthday.name='Rosalind';
      birthday.age='18';
      birthday.colors.cake='#b084df';
      birthday.letter.paragraphs=Array(8).fill(birthday.letter.paragraphs).flat();
      birthday.flowerTypes=['daisy'];
      birthday.colors.flowers=['#efd3ff'];
      birthday.speed=10;
    }
  },true);
});
const speed=n=>p.evaluate(n=>birthday.speed=n,n);
const wait=s=>p.waitForFunction(name=>document.querySelector('#film').dataset.scene===name,s,{timeout:20000});
const pause=t=>p.waitForTimeout(t);
const snap=n=>p.screenshot({path:`qa-${n}.png`});
async function fps(frames) {
  return await p.evaluate(async count=>{
    const deltas=[];
    let start=await new Promise(requestAnimationFrame),last=start;
    for(let i=0;i<count;i++){
      const t=await new Promise(requestAnimationFrame);
      deltas.push(t-last);last=t;
    }
    return {fps:Math.round(1000*count/(last-start)),p95:deltas.sort((a,b)=>a-b)[Math.floor(count*.95)]};
  },frames);
}
try{
  await p.goto(pathToFileURL("..\\Birthday\\index.html").href);
  assert.equal(await p.evaluate(()=>birthday.name),'Rosalind');
  assert.ok(await p.evaluate(()=>!window.recordingContext));
  await wait('blow');
  await pause(270);await speed(1);
  assert.ok(await p.evaluate(()=>!window.recordingContext));
  await snap("age");
  console.log("Age, colors and audio opt-in",await p.title(),await p.locator('#targets').innerHTML().then(s=>s.slice(0,87)));
  await speed(12);
  await p.getByRole("button",{name:"Blow out candle 8"}).press("Enter");
  await p.getByRole("button",{name:"Blow out candle 1"}).press("Space");
  assert.equal(await p.evaluate(()=>window.recordingContext?.state),'running');
  await wait('cut');
  await p.getByRole("button",{name:'Cut the cake'}).press('Enter');
  await wait('bite');
  await p.getByRole("button",{name:'Press the cake to take a bite'}).focus();
  await speed(1);
  for(let i=0;i<6;i++) await p.keyboard.press("Space");
  await wait('handkerchief');await speed(12);
  await wait('seal'); await pause(180);
  await speed(1);
  await p.setViewportSize({width:360,height:760});
  await pause(600);
  const box=await p.locator("#seal").boundingBox();
  assert.ok(box.x>0 && box.x+box.width<360 && box.y>0 && box.y+box.height<760);
  await p.locator('#seal').focus();
  await p.keyboard.press("Enter");
  assert.equal(await p.locator('#film').getAttribute("data-scene"),'seal');
  let near=false;
  for(let i=0;i<20&&!near;i++){
    await p.keyboard.press("ArrowUp");
    near=await p.locator('#stamp').evaluate(e=>e.classList.contains('near'));
  }
  assert.ok(near);
  await speed(8);await p.keyboard.press("Enter");
  await wait('reading');await pause(690);await speed(1);
  console.log("HD portrait reading",await fps(55));
  const writing=p.locator("#writing");
  assert.ok(await writing.evaluate(e=>e.scrollHeight>e.clientHeight+200));
  await writing.focus();
  await p.keyboard.press("End");
  await pause(620);
  assert.ok(await writing.evaluate(e=>e.scrollTop>e.scrollHeight-e.clientHeight-8));
  await snap('long');
  await speed(12);
  await p.locator("#finished").press("Enter");
  await wait("flowers");
  await speed(3);await pause(980);await speed(0.19);
  console.log("HD portrait flowers",await fps(45));
  await speed(2);
  await wait("full-bloom");await speed(0.07);
  await p.setViewportSize({width:844,height:390});
  await pause(350);
  const uncovered=await p.locator("#garden").evaluate(c=>{
    let n=0;const px=c.getContext('2d').getImageData(0,0,c.width,c.height).data;
    for(let i=3;i<px.length;i+=4) n+=px[i]<255;
    return n;
  });
  console.log("After rotation, non-opaque pixels:",uncovered);
  assert.equal(uncovered,0);
  await speed(9);await wait("video");await pause(510);
  assert.equal(await p.locator("#memories").evaluate(v=>v.paused),false);
  assert.deepEqual(errors,[]);
}finally{
  await browser.close();
}
