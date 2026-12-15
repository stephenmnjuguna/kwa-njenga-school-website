const { chromium } = require('C:/Users/steph/AppData/Local/Temp/kwa-playwright/node_modules/playwright');
const fs=require('fs');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'});
 fs.mkdirSync('docs/blueprint-qa',{recursive:true}); const results=[];
 for(const width of [1440,1100,768,390,320]) {
 const page=await browser.newPage({viewport:{width,height:900}}); const errors=[];page.on('pageerror',e=>errors.push(e.message));
 for(const route of ['/','/our-school','/learning/ecde','/learning/primary','/learning/junior-school','/school-life','/stories','/contact']) {
 await page.goto('http://127.0.0.1:4173'+route); await page.locator('h1').waitFor();
 await page.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=700){scrollTo(0,y);await new Promise(r=>setTimeout(r,40));}scrollTo(0,0);});
 const data=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth+1,h1:document.querySelectorAll('h1').length,broken:[...document.querySelectorAll('main img')].filter(i=>i.complete&&!i.naturalWidth).map(i=>i.src)}));
 results.push({width,route,...data,errors:[...errors]});
 if([1440,390,320].includes(width)) await page.screenshot({path:`docs/blueprint-qa/${route==='/'?'home':route.slice(1).replaceAll('/','-')}-${width}.png`,fullPage:true,animations:'disabled'});
 }
 await page.goto('http://127.0.0.1:4173/');
 if(width===1440){await page.getByRole('button',{name:'Learning',exact:true}).click();await page.getByRole('link',{name:'Pre-Primary / ECDE',exact:true}).click();if(!page.url().endsWith('/learning/ecde'))throw Error('dropdown route');}
 if(width===390){await page.getByRole('button',{name:'Open menu'}).click();await page.screenshot({path:'docs/blueprint-qa/mobile-menu.png'});await page.keyboard.press('Escape');if(await page.getByRole('button',{name:'Open menu'}).evaluate(e=>e!==document.activeElement))throw Error('Escape focus');}
 await page.goto('http://127.0.0.1:4173/');await page.getByRole('button',{name:'Pause hero motion'}).click();if(!await page.locator('.hero-stage.is-paused').count())throw Error('pause');
 await page.emulateMedia({reducedMotion:'reduce'});if(await page.locator('.hero-shot-learning').isVisible())throw Error('reduced motion');await page.close();
 }
 fs.writeFileSync('docs/blueprint-qa/results.json',JSON.stringify(results,null,2));await browser.close();
 const failures=results.filter(r=>r.overflow||r.h1!==1||r.broken.length||r.errors.length);console.log(JSON.stringify({checks:results.length,failures},null,2));if(failures.length)process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1});
