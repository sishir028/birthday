import { chromium } from "playwright-core";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import assert from "node:assert/strict";

const file = resolve(process.env.FILM || "..\\Birthday\\index.html");
const browser = await chromium.launch({ channel: "chrome", headless: true });
const width = Number(process.env.W || 1366);
const height = Number(process.env.H || 830);
const prefix = process.env.PREFIX || "";
const until = process.env.UNTIL || "video";
const mobile = width < 600;
const page = await browser.newPage({
  viewport: {width,height}, deviceScaleFactor: Number(process.env.DPR || 1),
  hasTouch: mobile, isMobile: mobile
});
const errors = [];
const log = s => { errors.push(s); console.error(s); };
page.on("pageerror", e => log(e.stack));
page.on("console", e => {
  if (e.type()==="error") log(e.text());
  else if (e.type()!=="debug") console.log(e.text().slice(0, 280));
});
page.on("requestfailed", r => console.error(r.url().slice(0,120),r.failure()?.errorText));
await page.addInitScript(() => {
  window.visited = [];
  const observer = new MutationObserver(() => {
    const id = document.querySelector("#film")?.dataset.scene;
    if (id && window.visited.at(-1)!==id) {
      window.visited.push(id);
      console.log("chapter",id,Math.round(performance.now()));
    }
  });
  observer.observe(document, {subtree:true,attributes:true,attributeFilter:["data-scene"]});
});
const wait = async (scene) => page.waitForFunction(s => document.getElementById("film").dataset.scene===s, scene, {timeout:16000});
const speed = n => page.evaluate(n=>{birthday.speed=n}, n);
const pause = t => page.waitForTimeout(t);
const shoot = async label => {
  if (process.env.NO_SHOTS) return;
  await page.screenshot({path:`${prefix}${label}.png`, timeout:6000});
};
async function click(button) {
  const b = await button.boundingBox();
  assert.ok(b, "interaction is not available");
  if (mobile) await page.touchscreen.tap(b.x+b.width/2,b.y+b.height/2);
  else await page.mouse.click(b.x+b.width/2,b.y+b.height/2);
}
async function run() {
  await page.goto(pathToFileURL(file).href);
  console.log("initialized", await page.evaluate(()=>[innerWidth,innerHeight,document.getElementById("notice").textContent]));
  await wait("credits");
  await speed(6);
  if (!process.env.FAST) {
    await pause(1000);
    await speed(0.1);
    await shoot("intro");
  }
  await speed(10);
  await wait("blow");
  await speed(3);
  await pause(500);
  await speed(1);
  await shoot("cake");
  assert.equal(await page.locator("#targets button:visible").count(),2);
  if (until==="blow") return;
  const buttons = page.locator("#targets button:visible");
  await click(buttons.nth(0));
  await pause(956);
  await shoot("blown");
  await speed(process.env.FAST?12:4);
  await click(buttons.nth(0));
  await wait("cut");
  await pause(355);
  await speed(0.6);
  await shoot("knife");
  if (until==="cut") return;
  if(mobile) await click(buttons.first());
  else {
    await page.mouse.move(width*0.61,height*0.51);
    await page.mouse.down();
    await page.mouse.move(width*0.54,height*0.72,{steps:8});
    await page.mouse.up();
  }
  await speed(process.env.FAST?12:2);
  await wait("slicing");
  if (!process.env.FAST) {
    await pause(1570);
    await shoot("cut");
  }
  await wait("serve");
  if (!process.env.FAST) {
    await pause(820);
    await shoot("serve");
  }
  await speed(5);
  await wait("bite");
  await pause(255);
  await speed(process.env.FAST?6:1.3);
  await shoot("plate");
  if(until==="bite") return;
  for (let i=1;i<=6;i++) {
    await click(buttons.first());
    await pause(process.env.FAST?100:340);
    if (i<6 && !process.env.FAST) await shoot(`bite${i}`);
  }
  await wait("handkerchief");
  await speed(process.env.FAST?10:2);
  if(!process.env.FAST) {
    await pause(1210);
    await shoot("cloth");
  }
  await wait("fabric");
  if(!process.env.FAST) {
    await pause(891);
    await shoot("white");
  }
  if(until==="fabric") return;
  await speed(6);
  await wait("seal");
  await pause(300);
  await speed(1);
  await shoot("envelope");
  if(until==="seal") return;
  const stamp=page.locator("#stamp"), heart=page.locator("#seal");
  const middle=async locator => {const b=await locator.boundingBox();return {x:b.x+b.width/2,y:b.y+b.height/2}};
  async function seal(right) {
    const pos=await middle(heart);
    const aim=right?await middle(stamp):{x:pos.x-45,y:pos.y-13};
    if(mobile){
      const cd=await page.context().newCDPSession(page);
      const touch=async(type,touchPoints)=>cd.send("Input.dispatchTouchEvent",{type,touchPoints});
      await touch("touchStart",[pos]);
      for(let i=1;i<=8;i++)await touch("touchMove",[{x:pos.x+(aim.x-pos.x)*i/8,y:pos.y+(aim.y-pos.y)*i/8}]);
      await touch("touchEnd",[]);
      await cd.detach();
      return;
    }
    await page.mouse.move(pos.x,pos.y);
    await page.mouse.down();
    await page.mouse.move(aim.x,aim.y,{steps:12});
    await page.mouse.up();
  }
  await seal(false); await pause(710);
  assert.equal(await page.locator("#film").getAttribute("data-scene"),"seal");
  await seal(true);
  await wait("opening");
  if (!process.env.FAST){
    await pause(1540);
    await shoot("opening");
    await pause(600);
    await shoot("pull");
  } else await speed(6);
  await wait("reading");
  await speed(1);
  assert.equal(await page.locator("#finished").isVisible(),false);
  await pause(1800);
  assert.equal(await page.locator("#finished").isVisible(),false);
  await pause(1760);
  console.log("letter fit",await page.locator("#writing").evaluate(e=>[e.clientHeight,e.scrollHeight,getComputedStyle(e).fontSize]));
  await shoot("letter");
  if(until==="reading") return;
  await speed(3);
  await click(page.locator("#finished"));
  await wait("return");
  if (!process.env.FAST){await pause(1420); await shoot("return");}
  if(until==="return")return;
  await wait("flowers");
  await speed(0.8);
  await pause(850);
  const coverage=async ()=>page.evaluate(()=>{
    const c=document.querySelector("#garden");
    const ctx=c.getContext("2d");
    const px=ctx.getImageData(0,0,c.width,c.height).data;
    let total=0,uncovered=0;
    for(let i=3;i<px.length;i+=4){total+=px[i];uncovered+=px[i]<255}
    const v=document.querySelector('video');
    return {alpha:total/(c.width*c.height*255),uncovered,center:ctx.getImageData(c.width/2,c.height/2,1,1).data[3],time:v.currentTime,paused:v.paused};
  });
  console.log("first bloom",await coverage());
  await shoot("bud");
  await speed(1.5);
  await pause(1280);
  await shoot("sprouting");
  await wait("full-bloom");
  await speed(0.15);
  const full=await coverage();
  console.log("canopy",full);
  await shoot("garden");
  assert.equal(full.uncovered,0,"flowers should fully cover viewport");
  assert.ok(full.paused && full.time===0);
  await speed(1);
  await wait("reveal");
  await pause(2222);
  const part=await coverage();
  console.log("reveal",part);
  assert.ok(part.alpha>0 && part.alpha<1 && part.center===0 && part.time===0 && part.paused);
  await shoot("reveal");
  await speed(2);
  await wait("video");
  await pause(650);
  await shoot("video");
  const film=await page.locator('video').evaluate(v=>[v.currentTime,v.paused,v.videoWidth,v.videoHeight,v.loop,v.muted,v.controls]);
  console.log("playing",film);
  assert.ok(film[0]>0);
  assert.deepEqual(film.slice(1),[false,1920,1080,true,true,false]);
  assert.deepEqual(await page.evaluate(()=>window.visited),['credits','cake','candles','blow','knife','cut','slicing','serve','bite','handkerchief','fabric','envelope','seal','opening','reading','return','flowers','full-bloom','reveal','video']);
}

try {
  await run();
  console.log("visited:", await page.evaluate(()=>window.visited));
  assert.equal(await page.locator("#notice").textContent(), "");
  assert.equal(errors.length,0);
} catch (e) {
  await shoot("failure");
  console.error(await page.evaluate(()=>[window.visited,document.getElementById("notice")?.textContent]));
  throw e;
} finally {
  await browser.close();
}
