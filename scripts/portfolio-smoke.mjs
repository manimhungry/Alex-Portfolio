import assert from "node:assert/strict";
import { chromium } from "playwright";
const base=process.env.PORTFOLIO_TEST_URL || "http://127.0.0.1:3000";
const routes=["/","/projects","/projects/ex-vivo","/projects/nordson","/projects/robotics","/experience","/experience/leica","/about"];
const videos=["/Test.mp4","/Action.mp4","/IMG_6773.mp4","/nordson-100-dispense.mp4"];
for(let i=0;i<60;i++){try{if((await fetch(base)).ok)break;}catch{}if(i===59)throw Error("Local server did not start");await new Promise(r=>setTimeout(r,1000));}
const browser=await chromium.launch({headless:true});
const errors=[];
try {
 for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
   const page=await browser.newPage({viewport});
   page.on("pageerror",e=>errors.push(e.message));
   for(const route of routes){
     const response=await page.goto(base+route,{waitUntil:"domcontentloaded"});
     assert.equal(response?.status(),200,route);
     assert.equal(await page.locator("main").count(),1,route+" main");
     assert.equal(await page.locator("h1").count(),1,route+" h1");
     const width=await page.evaluate(()=>({doc:document.documentElement.scrollWidth,viewport:window.innerWidth}));
     if(width.doc>width.viewport+2)errors.push(route+" horizontal overflow at "+viewport.width+": "+JSON.stringify(width));
     const links=await page.locator("a[href]").evaluateAll(items=>items.map(a=>a.getAttribute("href")).filter(Boolean));
     for(const link of links){if(link.startsWith("/")&&!link.startsWith("//")&&!/\.(?:pdf|png|jpe?g|webp|mp4|mov)$/i.test(link)){const [path]=link.split("#");if(!routes.includes(path))errors.push(route+" unknown route "+link);}}
     console.log("Route OK",viewport.width,route);
   }
   await page.close();
 }
 const pdf=await fetch(base+"/Resume.pdf",{method:"HEAD"});assert.equal(pdf.status,200,"Resume");
 for(const src of videos){const response=await fetch(base+src,{method:"HEAD"});assert.equal(response.status,200,src+" HTTP status");assert.match(response.headers.get("content-type")||"",/video\/mp4|application\/octet-stream/i,src+" MIME");console.log("Video asset OK",src);}
 const page=await browser.newPage();
 for(const route of ["/projects/nordson","/projects/robotics"]){
   await page.goto(base+route,{waitUntil:"domcontentloaded"});
   await page.locator("details").evaluateAll(nodes=>nodes.forEach(node=>node.open=true));
   for(const video of await page.locator("video").all()){
     const src=await video.locator("source").getAttribute("src");
     try{
       await video.scrollIntoViewIfNeeded();
       await video.evaluate(v=>{v.muted=true;return v.play()});
       await page.waitForFunction(s=>[...document.querySelectorAll("video")].some(v=>v.querySelector("source")?.getAttribute("src")===s&&v.currentTime>0.1),src,{timeout:15000});
       await video.evaluate(v=>v.pause());
       console.log("Playback OK",src);
     }catch(e){errors.push("Video playback: "+src+" "+e.message);}
   }
 }
 await page.close();
} finally {await browser.close();}
assert.equal(errors.length,0,errors.join("\n"));
console.log("Portfolio smoke tests passed.");
