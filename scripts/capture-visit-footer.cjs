const {chromium}=require('C:/Users/steph/AppData/Roaming/npm/node_modules/@playwright/cli/node_modules/playwright-core');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'});
 try{
 const page=await browser.newPage();
 for(const width of [1440,390]){
  await page.setViewportSize({width,height:900});
  await page.goto('http://127.0.0.1:4177/',{waitUntil:'domcontentloaded'});
  await page.addStyleTag({content:'.site-header { position: relative !important; top: auto !important; } .skip-link:not(:focus) { visibility: hidden !important; }'});
  await page.locator('#visit').scrollIntoViewIfNeeded();
  await page.locator('#visit img').evaluateAll(images=>Promise.all(images.map(img=>img.decode().catch(()=>{}))));
  const clip=await page.evaluate(()=>{const visit=document.querySelector('#visit').getBoundingClientRect();const footer=document.querySelector('footer').getBoundingClientRect();return {x:0,y:visit.top+scrollY,width:innerWidth,height:footer.bottom-visit.top};});
  await page.screenshot({path:`docs/consolidation-qa/${width}-visit-map-footer.png`,clip,fullPage:true});
 }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});

