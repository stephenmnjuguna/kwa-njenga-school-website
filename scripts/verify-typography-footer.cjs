const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('C:/Users/steph/AppData/Roaming/npm/node_modules/@playwright/cli/node_modules/playwright-core');
const out = process.env.QA_OUTPUT || 'docs/typography-footer-qa';
const checks = [];
const check = (name, pass, detail) => checks.push({name, pass, detail});
(async () => {
 fs.mkdirSync(out, {recursive:true});
 const browser = await chromium.launch({headless:true, executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'});
 try {
 const page = await browser.newPage();
 page.setDefaultTimeout(15000); page.setDefaultNavigationTimeout(30000); console.log('Browser ready');
 page.on('pageerror', e => check('Application error', false, e.message));
 const routes = ['/', '/contact', '/learning/primary', '/stories/reading-together'];
 for (const width of [1440,390,1100,768,320]) {
  await page.setViewportSize({width,height:900});
  for (const route of routes) {
   const name = `${width}-${route === '/' ? 'home' : route.slice(1).replaceAll('/','-')}`;
   const response = await page.goto(`http://127.0.0.1:4181${route}`, {waitUntil:'domcontentloaded'});
   await page.addStyleTag({content:'html {scroll-behavior:auto !important;}'});
   await page.evaluate(async () => {
    for(let y=0;y<document.documentElement.scrollHeight;y+=700) {window.scrollTo(0,y);await new Promise(r=>setTimeout(r,40));}
    await Promise.all([...document.images].map(img=>img.decode().catch(()=>{})));
   });
   await page.evaluate(()=>Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,8000))]));
   check(`${name}: HTTP`,response.status() === 200);
   check(`${name}: no overflow`,await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   check(`${name}: images`,await page.locator('main img').evaluateAll(imgs=>imgs.every(img=>img.complete&&img.naturalWidth>0)));
   check(`${name}: heading`,await page.locator('h1').count() === 1);
   check(`${name}: compact footer`,await page.locator('footer').evaluate(el=>!el.querySelector('a[href^="tel:"],a[href^="mailto:"]')&&el.querySelectorAll('nav a').length===4&&!el.textContent.includes('Nairobi')&&el.textContent.includes('©')));
   const captureStyle = [1440,390].includes(width) ? await page.addStyleTag({content:'.site-header {position:relative !important;top:auto !important;} .skip-link:not(:focus) {visibility:hidden !important;}'}) : null;
   if (route==='/' || route==='/contact') {
    const contact=page.locator('.visit-contact');
    check(`${name}: contact details`,await contact.locator('a[href="tel:+254702237633"]').count()===1&&await contact.locator('a[href="mailto:info@kwanjengaschool.ac.ke"]').count()===1&&await contact.locator('a[href="mailto:admissions@kwanjengaschool.ac.ke"]').count()===1&&await contact.locator('.visit-map-heading').innerText().then(t=>t.includes('Mukuru kwa Njenga')));
    check(`${name}: map imagery`,await page.locator('.visit-map-tiles img').evaluateAll(imgs=>imgs.length===9&&imgs.every(i=>i.complete&&i.naturalWidth>0)));
    check(`${name}: map actions`,await contact.locator('.visit-map-actions a').count()===2);
    check(`${name}: composition`,await contact.evaluate(el=>{const a=el.querySelector('.visit-contact-copy').getBoundingClientRect(), b=el.querySelector('.visit-map-panel').getBoundingClientRect();return innerWidth>780?b.left>a.right:b.top>=a.bottom;}));
    if ([1440,390].includes(width)&&route==='/') {
     await contact.scrollIntoViewIfNeeded();
     const clip=await page.evaluate(()=>{const a=document.querySelector('.visit-contact').getBoundingClientRect(), b=document.querySelector('footer').getBoundingClientRect();return {x:0,y:a.top+scrollY,width:innerWidth,height:b.bottom-a.top};});
     await page.screenshot({path:path.join(out,`${width}-contact-footer.png`),clip,fullPage:true});
    }
   }
   if([1440,390].includes(width)) {
    await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));
    await page.screenshot({path:path.join(out,`${name}.png`),fullPage:true});
   }
   if(captureStyle) await captureStyle.evaluate(el=>el.remove());
   console.log(name);
  }
 }
 await page.goto('http://127.0.0.1:4181/',{waitUntil:'domcontentloaded'});
 const links=await page.locator('.visit-contact-links a, footer nav a').evaluateAll(as=>as.map(a=>a.getAttribute('href')));
 for(const href of [...new Set(links)]) {
  if(href.startsWith('#')) {await page.goto('http://127.0.0.1:4181/',{waitUntil:'domcontentloaded'});check(`Anchor ${href}`,await page.locator(href).count()===1);continue;}
  await page.goto(`http://127.0.0.1:4181${href}`,{waitUntil:'domcontentloaded'});
  check(`Route ${href}`,await page.locator('h1').count()===1&&!await page.locator('h1').innerText().then(t=>t.includes('404')));
  if(href.includes('#')) check(`Target ${href}`,await page.locator(new URL(page.url()).hash).count()===1);
 }
 await page.goto('http://127.0.0.1:4181/contact',{waitUntil:'domcontentloaded'});
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.locator('.visit-contact-links a[href="#contact-map"]').click();
 check('Find us action',new URL(page.url()).hash==='#contact-map');
 await page.locator('footer a[href="#top"]').click();
 await page.waitForTimeout(1000);
 check('Back to top',await page.evaluate(()=>scrollY<5));
 await page.locator('.visit-phone').focus(); await page.keyboard.press('Tab');
 check('Contact keyboard focus',await page.locator('a[href^="mailto:info"]').evaluate(el=>el===document.activeElement&&getComputedStyle(el).outlineStyle!=='none'));
 await page.getByRole('button',{name:'Open menu',exact:true}).click(); await page.keyboard.press('Escape');
 check('Menu Escape focus',await page.getByRole('button',{name:'Open menu',exact:true}).evaluate(el=>el===document.activeElement));
 await page.emulateMedia({reducedMotion:'reduce'});
 check('Reduced motion',await page.locator('.visit-directions').evaluate(el=>getComputedStyle(el).transitionDuration==='0s'));
 } finally {await browser.close();fs.writeFileSync(path.join(out,'results.json'),JSON.stringify(checks,null,2));}
 const failures=checks.filter(c=>!c.pass);console.log(JSON.stringify({checks:checks.length,failures},null,2));if(failures.length)process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1;});



