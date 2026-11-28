import assert from 'node:assert/strict';
import {runQa,inspectPage} from './qa-runtime.mjs';
const greatsword="Greatsword of Aegir Nameless Hunter",armor="Aegir Nameless Hunter";
const swordMaterials=['Deep Insignia×5','Nameless Sword Bag×1'];
const armorMaterials=['Endless Dream×1','Hopeless Life×1','Loneliness Soul×1','Pure Love×1'];
await runQa('thaluneth-ui-v107',async({browser,base,result,dir,expect})=>{
 for(const width of [1440,768,375])for(const theme of ['light','dark']){
  const page=await browser.newPage({viewport:{width,height:1000},reducedMotion:'reduce'});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  const item={width,theme,status:'running',phases:[]};result.cases.push(item);
  try{
   await page.goto(base+'/ultra-boss/ultra-thaluneth');
   await page.evaluate(t=>{document.documentElement.dataset.theme=t;localStorage.setItem('aqw-theme',t);},theme);
   const panel=page.locator('.ish-v7-equipment'),stats=panel.locator('.weapon-stat-strip'),materials=panel.locator('.material-requirements');
   const boxes=panel.getByRole('checkbox'),progress=panel.locator('.ultra-route-heading');
   await expect(stats).toBeVisible();await expect(materials).toBeVisible();
   await expect(stats.locator('dd')).toHaveText(['LV. 95','+51% All Damage','30-30 • STABLE']);
   await expect(materials.locator('li')).toHaveText(swordMaterials);
   assert.ok((await stats.boundingBox()).y < (await materials.boundingBox()).y);
   assert.ok((await materials.boundingBox()).y < (await progress.boundingBox()).y);
   const art=panel.locator('.equipment-large-art img');await expect(art).toBeVisible();
   await expect(art).toHaveAttribute('src','/images/aqw/thaluneth/unnamed-aegirs-hunter-greatsword-h01-a.png');
   await expect.poll(()=>art.evaluate(img=>img.complete&&img.naturalWidth>0)).toBe(true);
   assert.deepEqual(await art.evaluate(img=>({loaded:img.complete&&img.naturalWidth===2172&&img.naturalHeight===724,fit:getComputedStyle(img).objectFit})),{loaded:true,fit:'contain'});
   await expect(panel.locator('.equipment-large-art .equipment-type-fallback')).toHaveCount(0);
   await expect(boxes).toHaveCount(2);await expect(progress).toContainText('0 / 2');
   await boxes.nth(0).check();await expect(progress).toContainText('1 / 2');
   await boxes.nth(1).check();await expect(progress).toContainText('2 / 2');
   await boxes.nth(0).uncheck();await expect(progress).toContainText('1 / 2');
   await page.reload();await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);
   await expect(progress).toContainText('1 / 2');await expect(boxes.nth(0)).not.toBeChecked();await expect(boxes.nth(1)).toBeChecked();
   const swordShot=`${dir}/greatsword-${width}-${theme}.png`;await panel.screenshot({path:swordShot});result.screenshots.push(swordShot);
   await panel.getByRole('button',{name:armor,exact:true}).click();
   await expect(stats).toBeVisible();await expect(stats.locator('dd')).toHaveText(['LV. 80','+50% Chaos, Dragon, Elemental, Human, and Undead monsters']);
   await expect(materials).toBeVisible();await expect(materials.locator('li')).toHaveText(armorMaterials);
   await expect(boxes).toHaveCount(4);await expect(progress).toContainText('0 / 4');
   for(let i=0;i<4;i++){await boxes.nth(i).check();await expect(progress).toContainText(`${i+1} / 4`);}
   await boxes.nth(2).uncheck();await expect(progress).toContainText('3 / 4');
   await page.reload();await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);
   await expect(progress).toContainText('1 / 2');
   await panel.getByRole('button',{name:armor,exact:true}).click();await expect(progress).toContainText('3 / 4');
   for(let i=0;i<4;i++)if(i===2)await expect(boxes.nth(i)).not.toBeChecked();else await expect(boxes.nth(i)).toBeChecked();
   const armorShot=`${dir}/armor-${width}-${theme}.png`;await panel.screenshot({path:armorShot});result.screenshots.push(armorShot);
   await expect(panel).not.toContainText("Thử thách Thalu’neth the Firstborn");
   await expect(panel).not.toContainText('Chưa xác minh cách nhận trang bị');
   await expect(panel).not.toContainText('Insignia ×50');
   for(const [i,value] of [100,70,35].entries()){
    const transition=[70,35,0][i];
    await page.getByRole('group',{name:'Chọn phase boss',exact:true}).getByRole('button').nth(i).click();
    await expect(page.locator('.enemy-status-card.is-primary dl').first().locator('dd').first()).toHaveText('100');
    const meter=page.getByRole('meter');await expect(meter).toHaveAttribute('aria-valuemin','0');await expect(meter).toHaveAttribute('aria-valuemax','100');await expect(meter).toHaveAttribute('aria-valuenow',String(value));
    await expect(page.locator('.ish9-hp-labels b')).toHaveText(['0% HP','100% HP']);
    const data=await meter.evaluate(el=>{const fill=el.querySelector('span'),marker=el.querySelector('i'),rect=el.getBoundingClientRect();return {fillPercent:100*fill.getBoundingClientRect().width/rect.width,markerPercent:100*(marker.getBoundingClientRect().left-rect.left+1)/rect.width,fillColor:getComputedStyle(fill).backgroundColor,trackColor:getComputedStyle(el).backgroundColor};});
    assert.ok(Math.abs(data.fillPercent-value)<.3,JSON.stringify(data));assert.ok(Math.abs(data.markerPercent-transition)<.3,JSON.stringify(data));assert.notEqual(data.fillColor,data.trackColor);
    await expect(meter.locator('i')).toBeVisible();item.phases.push({value,transition,...data});
    const shot=`${dir}/phase-${i+1}-${width}-${theme}.png`;await page.locator('.ish9-phase-container').screenshot({path:shot});result.screenshots.push(shot);
   }
   item.diagnostics=await inspectPage(page);assert.equal(item.diagnostics.overflow,false);assert.deepEqual(errors,[]);item.status='passed';
  }catch(error){item.status='failed';throw error;}finally{await page.close();}
 }
 for(const slug of ['darkon-the-conductor','god-of-the-depths','ultra-speaker','ultra-nulgath','ultra-dage']){
  const page=await browser.newPage({viewport:{width:1440,height:1000}});const item={slug,status:'running'};result.cases.push(item);
  try{await page.goto(base+'/ultra-boss/'+slug);await expect(page.locator('.rpg-equipment-preview')).toHaveCount(1);await expect(page.locator('.rpg-equipment-preview .weapon-stat-strip')).toBeVisible();await expect(page.locator('.rpg-equipment-preview .material-requirements')).toBeVisible();await expect(page.locator('.equipment-large-art img[src*="thaluneth"]')).toHaveCount(0);item.status='passed';}catch(error){item.status='failed';throw error;}finally{await page.close();}
 }
},{outputDir:'artifacts/qa/thaluneth-ui-v107/browser'});
