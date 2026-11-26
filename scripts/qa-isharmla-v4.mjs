import assert from 'node:assert/strict';
import { runQa, inspectPage } from './qa-runtime.mjs';
await runQa('isharmla-v4', async ({browser,base,result,dir,expect})=>{
 for(const width of [1440,375]){
  const page=await browser.newPage({viewport:{width,height:900}});
  const errors=[];page.on('pageerror',error=>errors.push(error.message));
  try{
   const directory={route:'/ultra-boss',width,status:'running'};result.cases.push(directory);
   await page.goto(base+directory.route);
   await page.getByRole('button',{name:'Weekly Boss',exact:true}).click();
   const card=page.locator('a.ultra-boss-card[href="/ultra-boss/ultra-isharmla"]');
   await expect(card).toHaveCount(1);await expect(card.getByRole('heading')).toHaveText("Ultra Ishar'mla");
   await expect(card).toContainText('WEEKLY BOSS');
   await page.screenshot({path:`${dir}/directory-${width}.png`,fullPage:true});
   await page.getByRole('button',{name:'Daily Boss',exact:true}).click();await expect(card).toHaveCount(0);
   directory.status='passed';
   const detail={route:'/ultra-boss/ultra-isharmla',width,status:'running'};result.cases.push(detail);
   await page.goto(base+detail.route);
   await expect(page.getByRole('heading',{level:1})).toHaveText(/ISHAR'MLA THE FIRSTBORN/i);
   await expect(page.locator('main')).toContainText('/join ultraIsharmla');
   const phases=page.locator('.isharmla-encounter');
   for(const text of ['10.000.000','Ones — 5 giây','The Call — 5 giây','1 người — Trong Zone','3 người — Ngoài Zone','The peace before ×1','Seaborn Insigina ×5',"Ishar'mla, The Firstborn"])
    await expect(phases).toContainText(text);
   await expect(page.locator('main')).not.toContainText(/Fan Concept/i);
   await expect(page.locator('.ultra-hero-art .ultra-asset-placeholder')).toBeVisible();
   await expect(page.locator('.ultra-hero-art img')).toHaveCount(0);
   const diagnostics=await inspectPage(page);assert.equal(diagnostics.overflow,false);assert.deepEqual(errors,[]);
   await page.screenshot({path:`${dir}/detail-${width}.png`,fullPage:true});
   detail.status='passed';
  }finally{await page.close();}
 }
},{outputDir:'artifacts/qa/isharmla-v4/browser'});
