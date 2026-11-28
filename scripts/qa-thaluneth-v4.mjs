import assert from 'node:assert/strict';
import { runQa, inspectPage } from './qa-runtime.mjs';
await runQa('thaluneth-v4', async ({browser,base,result,dir,expect})=>{
 for(const width of [1440,375]){
  const page=await browser.newPage({viewport:{width,height:900}});
  const errors=[];page.on('pageerror',error=>errors.push(error.message));
  try{
   const directory={route:'/ultra-boss',width,status:'running'};result.cases.push(directory);
   await page.goto(base+directory.route);
   await page.getByRole('button',{name:'Weekly Boss',exact:true}).click();
   const card=page.locator('a.ultra-boss-card[href="/ultra-boss/ultra-thaluneth"]');
   await expect(card).toHaveCount(1);await expect(card.getByRole('heading')).toHaveText("Thalu’neth the Firstborn");
   await expect(card).toContainText('WEEKLY BOSS');
   await page.screenshot({path:`${dir}/directory-${width}.png`,fullPage:true});
   await page.getByRole('button',{name:'Daily Boss',exact:true}).click();await expect(card).toHaveCount(0);
   directory.status='passed';
   const detail={route:'/ultra-boss/ultra-thaluneth',width,status:'running'};result.cases.push(detail);
   await page.goto(base+detail.route);
   await expect(page.getByRole('heading',{level:1})).toHaveText(/Thalu’neth the Firstborn/i);
   await expect(page.locator('main')).toContainText('/join ultrathaluneth');
   await expect(page.locator('.enemy-status')).toContainText('10.000.000');
   for (const phase of ['Abyssal Chorus','Tidal Calamity']) {
    await page.getByRole('group',{name:'Chọn phase boss'}).getByRole('button',{name:new RegExp(phase,'i')}).click();
    await page.locator('.monster-selector').getByRole('button',{name:/Drowned Choir/}).click();
    await expect(page.locator('.enemy-status')).toContainText('300.000');
   }
   await expect(page.locator('main')).toContainText('18 giây');
   await expect(page.locator('main')).not.toContainText(/Fan Concept/i);
   const bossImage=page.locator('.ultra-hero-art img');
   await expect(bossImage).toHaveAttribute('src','/art/ultra/thaluneth-the-firstborn.png');
   await expect.poll(()=>bossImage.evaluate(img=>img.complete&&img.naturalWidth===2620)).toBe(true);
   const choirImage=page.locator('.enemy-status img');
   await expect(choirImage).toHaveAttribute('src','/art/ultra/drowned-choir.png');
   const diagnostics=await inspectPage(page);assert.equal(diagnostics.overflow,false);assert.deepEqual(errors,[]);
   await page.screenshot({path:`${dir}/detail-${width}.png`,fullPage:true});
   detail.status='passed';
  }finally{await page.close();}
 }
},{outputDir:'artifacts/qa/thaluneth-v4/browser'});
