import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { runQa, inspectPage } from './qa-runtime.mjs';
const offline = process.argv.includes('--production-offline');
const fullChromium = process.argv.includes('--full-chromium');
const productionRoot = path.resolve('dist');
async function serveProduction(route) {
 const requestPath = decodeURIComponent(new URL(route.request().url()).pathname);
 let file = path.resolve(productionRoot, '.' + requestPath);
 if (!file.startsWith(productionRoot + path.sep)) return route.fulfill({status:404,body:'Not found'});
 try {
  if ((await fs.stat(file)).isDirectory()) file = path.join(file, 'index.html');
  const mime = {'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.jpg':'image/jpeg'};
  await route.fulfill({status:200,contentType:mime[path.extname(file)]||'application/octet-stream',body:await fs.readFile(file)});
 } catch { await route.fulfill({status:404,body:'Not found'}); }
}
async function playwrightWithFullChromium() {
 const pw = await import('@playwright/test');
 return {...pw, chromium:{launch:options=>pw.chromium.launch({...options,channel:'chromium',timeout:45000})}};
}
const options = {
 outputDir:`artifacts/qa/isharmla-v107/${offline?'browser-production':'browser'}${process.env.AQW_BROWSER==='webkit'?'-webkit':''}${fullChromium?'-full-chromium':''}`,
 ...(offline ? {serverFactory:async()=>({url:'http://aqw.local',close:async()=>{}})} : {}),
 ...(fullChromium ? {playwrightFactory:playwrightWithFullChromium} : {}),
};
await runQa('isharmla-v107',async({browser,base,result,dir,expect})=>{
 for(const width of [1440,375]){
  const page=await browser.newPage({viewport:{width,height:900}});
  const item={width,status:'running'};result.cases.push(item);
  try{
   if (offline) await page.route('**/*',serveProduction);
   await page.goto(base+'/ultra-boss');
   await page.getByRole('button',{name:'Weekly Boss',exact:true}).click();
   await expect(page.locator('a.ultra-boss-card[href="/ultra-boss/ultra-isharmla"]')).toHaveCount(1);
   await page.goto(base+'/ultra-boss/ultra-isharmla');
   await expect(page.getByRole('heading',{level:1})).toHaveText(/Ishar'mla The Firstborn/i);
   await expect(page.locator('main')).toContainText('/join ultraIsharmla');
   const panel=page.locator('.ish-v7-equipment');
   const boxes=panel.getByRole('checkbox');
   await expect(boxes).toHaveCount(2);
   await expect(panel.locator('.equipment-materials')).toContainText('Seaborn Insignia');
   await expect(panel.locator('.ultra-route-heading')).toContainText('0 / 2');
   await boxes.nth(0).check();await expect(panel.locator('.ultra-route-heading')).toContainText('1 / 2');
   await boxes.nth(1).check();await expect(panel.locator('.ultra-route-heading')).toContainText('2 / 2');
   await boxes.nth(0).uncheck();
   await page.reload();await expect(panel.locator('.ultra-route-heading')).toContainText('1 / 2');
   await panel.getByRole('button',{name:"Unnamed Aegir's Hunter",exact:true}).click();
   await expect(boxes).toHaveCount(4);await expect(panel.locator('.ultra-route-heading')).toContainText('0 / 4');
   for(let i=0;i<4;i++)await boxes.nth(i).check();
   await expect(panel.locator('.ultra-route-heading')).toContainText('4 / 4');
   await page.reload();await panel.getByRole('button',{name:"Unnamed Aegir's Hunter",exact:true}).click();
   await expect(panel.locator('.ultra-route-heading')).toContainText('4 / 4');
   await expect(panel).not.toContainText("Thử thách Ishar'mla The Firstborn");
   assert.equal((await inspectPage(page)).overflow,false);
   const path=`${dir}/armor-${width}.png`;await page.screenshot({path,fullPage:true});result.screenshots.push(path);
   item.status='passed';
  }finally{await page.close();}
 }
},options);
