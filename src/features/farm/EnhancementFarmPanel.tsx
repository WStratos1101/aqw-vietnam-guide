import { useEffect, useRef, type ReactNode } from "react";
import type { FarmV2Item, FarmV2RouteData, FarmTask } from "../../types/farm-v2";
import profiles from "./enhancement-farm-v9.generated.json";
import registryData from "../../content/farm/quest-workflows.generated.json";
import "./enhancement-farm-v9.css";

type Row = {name:string; quantity:number|null; source?:string|null; map?:string|null; monster?:string|null};
type Profile = {name:string; slot:string; quest:string|null; npc:string|null; map:string|null; requirements:string[]; owned:string[]; rows:Row[]; notes:string[]; source:string|null};
const records = profiles as unknown as Record<string, Profile>;
const registry = registryData as unknown as {quests?:Record<string,FarmTask>};
const norm = (s: string) => s.normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'").replace(/[^\p{L}\p{N}]/gu,'');
const uniq = (ss:string[]) => [...new Set(ss.filter(Boolean))];
export function getEnhancementFarmV9(item:FarmV2Item,route?:FarmV2RouteData):Profile|undefined {
  if(records[item.id])return records[item.id];
  // New entries not covered by the verified Forge overlay use only actual local route data.
  if(!/enhancement/i.test([item.category,item.subtype,item.id].join(' ')) && !/^(?:enhancement|enh)[-_:]/i.test(item.id) && !/\/(?:forge-(?:weapon|helmet|cape)-enhancements|awe-enhancements)(?:[#?]|$)/i.test(item.wikiUrl||''))return undefined;
  const tasks=[...(route?.farmTasks||[]),...(route?.questFinishIds||[]).map(id=>registry.quests?.[id]).filter((q):q is FarmTask=>!!q),...(route?.questWorkflowIds||[]).map(id=>registry.quests?.[id]).filter((q):q is FarmTask=>!!q)];
  const task=tasks.find(t=>!!route?.questReward&&!!t.quest&&norm(t.quest)===norm(route.questReward)) || (tasks.filter(t=>t.quest).length===1?tasks.find(t=>t.quest):undefined);
  const unlock = route?.enhancementUnlock;
  const unlockRequirements = [
    ...(unlock?.level != null ? [`Level ${unlock.level}`] : []),
    ...(unlock?.rank ? [unlock.rank] : []),
    ...(unlock?.prerequisites || []),
  ];
  const rows=(task?.rows||route?.directMaterials||[]).filter(r=>r.usage!=="owned");
  return {name:item.name,slot:item.subtype||"",quest:route?.questReward||task?.quest||null,npc:task?.npc||route?.npc||null,map:task?.map||route?.mapCommand||null,requirements:uniq([...unlockRequirements,...(item.prerequisites||[]).map(p=>p.value),...(route?.prerequisites||[]).map(p=>p.value),...(task?.requirements||[]),...(task?.preconditions||[])]),owned:uniq([...(task?.ownedItems||[]).map(i=>i.name),...(task?.rows||[]).filter(r=>r.usage==="owned").map(r=>r.name)]),rows:rows.map(r=>({name:r.name,quantity:r.quantity,source:r.requiredQuest||r.sourceName||r.sourceDetails?.map(d=>d.requiredQuest||d.kind).filter(Boolean).join('; ')||null,map:r.map||r.sourceDetails?.map(d=>d.mapJoin).filter(Boolean).join('; ')||null,monster:r.monster||r.sourceDetails?.map(d=>d.monster).filter(Boolean).join('; ')||null})),notes:[],source:task?.source||unlock?.source||null};
}
function itemHref(id:string){return `/farm?item=${encodeURIComponent(id)}&farm-tab=guide`;}
function ItemLink({name,items}:{name:string;items:FarmV2Item[]}) {
  const target=norm(name.replace(/\s*\(Class\)\s*$/i,''));
  const candidates=items.filter(item=>[item.name,item.originalName].some(n=>typeof n==='string'&&norm(n.replace(/\s*\(Class\)\s*$/i,''))===target));
  // Exact, unique matches only; do not create arbitrary slugs from display names.
  const match=candidates.length===1?candidates[0]:null;
  return match?<a className="aqw-enh-v9-link" data-native-navigation href={itemHref(match.id)}>{name}</a>:<>{name}</>;
}
function Table({rows,items,guide}:{rows:Row[];items:FarmV2Item[];guide:boolean}) {
  return <div className="aqw-enh-v9-table" role="region" aria-label="Bảng nguyên liệu" tabIndex={0}><table><thead><tr><th>Nguyên liệu</th><th>Số lượng</th>{guide&&<><th>Nguồn / Quái</th><th>Map</th></>}</tr></thead><tbody>{rows.map((r,i)=><tr key={`${r.name}:${i}`}><td><ItemLink name={r.name} items={items}/></td><td>{r.quantity==null?'Chưa xác minh':r.quantity.toLocaleString('vi-VN')}</td>{guide&&<><td>{r.source||'Chưa xác minh'}{r.monster&&<small>{r.monster}</small>}</td><td>{r.map?<code>{r.map}</code>:'Chưa xác minh'}</td></>}</tr>)}</tbody></table></div>;
}
export function EnhancementFarmPanelV9({profile,items,mode}:{profile:Profile;items:FarmV2Item[];mode:'materials'|'guide'}) {
  return <div className="aqw-enh-v9-panel">
    {mode==='guide'&&<><div className="aqw-enh-v9-block"><h3>{profile.quest?`Quest: ${profile.quest}`:'Điều kiện mở Enhancement'}</h3><div className="aqw-enh-v9-facts">{profile.npc&&<p><b>NPC:</b> {profile.npc}</p>}{profile.map&&<p><b>Map:</b> <code>{profile.map}</code></p>}</div><h4>Điều kiện mở khóa nhiệm vụ</h4>{profile.requirements.length||profile.owned.length?<ul>{profile.requirements.map((r,i)=><li key={i}>{r}</li>)}{profile.owned.map((name,i)=><li key={`owned-${i}`}>Cần sở hữu <ItemLink name={name} items={items}/> trong inventory (không tiêu hao).</li>)}</ul>:<p>Chưa có điều kiện được xác minh trong dữ liệu.</p>}</div></>}
    <div className="aqw-enh-v9-block"><h3>{mode==='guide'?'Nguyên liệu cần farm':'Nguyên liệu cần nộp'}</h3>{profile.rows.length?<Table rows={profile.rows} items={items} guide={mode==='guide'}/>:<p>{profile.name==='Hearty'?'Không cần nộp nguyên liệu cho quest rèn riêng.':'Chưa có danh sách nguyên liệu được xác minh.'}</p>}{mode==='guide'&&profile.notes.length>0&&<div className="aqw-enh-v9-notes">{profile.notes.map((note,i)=><p key={i}>{note}</p>)}</div>}</div>
  </div>;
}
/** Keep the existing effect and per-level stat renderer; no duplicate stat database. */
export function EnhancementStatsV9({children,itemId}:{children:ReactNode;itemId:string}) {
  const root=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const host=root.current;if(!host)return;
    const outer=host.querySelector('details');
    if(outer && !outer.querySelector(':scope > summary')?.textContent?.includes('Chỉ số theo cấp')){outer.open=true;outer.dataset.aqwEnhV9Outer='true';}
    // The existing renderer contains the verified enhancement detail and stat table.
    // Hide only its acquisition metadata, description and source rows, not inner stat disclosures.
    // Hide external source links in this view only. Their original data is retained.
    for(const a of Array.from(host.querySelectorAll('a')))if(/Nguồn hiệu ứng|Bảng chỉ số AQW Wiki|Xem Wiki|Xem cơ chế/i.test(a.textContent||''))a.hidden=true;
    const body=host.querySelector('.aqw-cp-body');
    if(body)for(const el of Array.from(body.children)){
      if(!(el instanceof HTMLElement))continue;
      const t=el.textContent||'';
      if(el.matches('dl,.fv31-wiki-fields,a') || /^(?:Nguồn hiệu ứng|Nguồn chỉ số|Mô tả|Nơi nhận|Phương thức\s*\/)/i.test(t.trim())) {
        if(!/Hiệu ứng Enhancement|Chỉ số theo cấp/.test(t))el.hidden=true;
      }
    }
  },[itemId]);
  return <div ref={root} className="aqw-enh-v9-stats">{children}</div>;
}
