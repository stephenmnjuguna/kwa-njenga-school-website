const fs = require('node:fs');
const path = require('node:path');
process.env.PW_TEST_SCREENSHOT_NO_FONTS_READY = '1';
const { chromium } = require('C:/Users/steph/AppData/Roaming/npm/node_modules/@playwright/cli/node_modules/playwright-core');
const phase = process.argv[2];
if (!['before', 'after'].includes(phase)) throw Error('Expected before or after');
const root = 'F:/WebProjects/website-visual-research/kwa-spacing-refinement';
const out = path.join(root, phase);
const routes = ['/', '/contact', '/learning/ecde', '/learning/primary', '/learning/junior-school', '/our-school', '/school-life'];
(async () => {
 fs.mkdirSync(out, {recursive:true}); fs.mkdirSync(path.join(root,'comparison'),{recursive:true});
 console.log('Launching installed Edge');
 const browser = await chromium.launch({headless:true,executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',timeout:180000});
 console.log('Edge ready');
 const results=[], errors=[];
 try {
 const page=await browser.newPage({reducedMotion:'reduce'}); page.setDefaultTimeout(20000); page.on('pageerror',e=>errors.push(e.message));
 for(const width of [1440,390]) {
 await page.setViewportSize({width,height:width===390?844:900});
 for(const route of routes) {
 const name=route==='/'?'home':route.slice(1).replaceAll('/','-');
 const response=await page.goto('http://127.0.0.1:5173'+route,{waitUntil:'domcontentloaded',timeout:90000}); await page.locator('h1').waitFor();
 await page.evaluate(async()=>{for(const img of document.images)img.loading='eager';await Promise.all([...document.images].map(img=>Promise.race([img.decode().catch(()=>{}),new Promise(r=>setTimeout(r,5000))])));await Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,5000))]);});
 for(let y=0;y<await page.evaluate(()=>document.documentElement.scrollHeight);y+=700){await page.evaluate(y=>scrollTo(0,y),y);await page.waitForTimeout(35);}
 await page.waitForTimeout(250);await page.evaluate(()=>scrollTo(0,0));
 const data=await page.evaluate(()=>{
 const props=['display','paddingTop','paddingBottom','marginTop','marginBottom','rowGap','columnGap','minHeight','height','alignItems','alignSelf','justifyContent','fontSize','lineHeight','gridTemplateColumns'];
 const measure=el=>{const r=el.getBoundingClientRect(),s=getComputedStyle(el);return {selector:el.id?'#'+el.id:el.className,tag:el.tagName,x:r.x,y:r.y+scrollY,width:r.width,height:r.height,css:Object.fromEntries(props.map(p=>[p,s[p]]))};};
 const selectors='main > section, .site-footer, .welcome-grid, .welcome-copy, .welcome-photo, .stage-card, .stage-content, .stage-copy, .learning-heading, .life-heading, .life-stories, .life-chess, .life-story-copy, .news-featured, .news-copy, .page-hero-grid, .page-hero .school-image, .breadcrumb, .practice-heading, .practice-layout, .practice-notes, .topic-grid, .visit-contact-grid, .visit-contact-copy, .visit-contact-title, .visit-contact-intro, .visit-contact-details, .visit-contact-links, .visit-map-panel, .visit-map-view, .visit-map-info, .visit-map-actions';
 return {height:document.documentElement.scrollHeight,overflow:document.documentElement.scrollWidth>innerWidth,sections:[...document.querySelectorAll('main > section, .site-footer')].map(measure),elements:[...document.querySelectorAll(selectors)].map(measure),text:document.querySelector('main').innerText,links:[...document.querySelectorAll('main a')].map(a=>[a.textContent,a.getAttribute('href')]),images:[...document.images].filter(i=>!i.closest('.visit-map-tiles')).map(i=>({src:i.currentSrc,loaded:i.complete&&i.naturalWidth>0})),fonts:[...document.fonts].map(f=>({family:f.family,status:f.status}))};
 });
 results.push({route,width,status:response.status(),...data});
 await page.screenshot({path:path.join(out,`${width}-${name}.png`),fullPage:true,timeout:20000});
 if(route==='/'||route==='/contact')for(const selector of route==='/'?['#welcome','#learning','#school-life','#community','#visit']:['.visit-contact']){const el=page.locator(selector);if(await el.count())await el.screenshot({path:path.join(out,`${width}-${name}-${selector.replace(/^[.#]/,'')}.png`),timeout:20000});}
 fs.writeFileSync(path.join(out,'measurements.json'),JSON.stringify({results,errors},null,2));console.log(`${phase}: ${width} ${name} ${data.height}px overflow=${data.overflow}`);
 }
 }
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
