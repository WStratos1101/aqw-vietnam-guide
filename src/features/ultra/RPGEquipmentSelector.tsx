import { EquipmentTitle } from './EquipmentTitle';
import {isharmlaEquipmentFor} from './isharmla-equipment';
import challengeEquipment from '../../content/challenges/equipment.json';
import {useEffect,useRef,useState,type ReactNode} from 'react';
import {ChevronLeft,ChevronRight,Swords,Shield,Shirt,Package} from 'lucide-react';
import assets from '../../data/aqw-assets.json';
import type {EquipmentRoute} from '../../types/ultra';
import {equipmentFilters,equipmentCategory,equipmentCategoryLabel,selectEquipment} from '../../lib/equipment-category.mjs';
import {equipmentFor,EquipmentStatStrip,MaterialRequirements} from './EquipmentMetadata';

function EquipmentArtwork({route,thumbnail=false,bossSlug}:{route:EquipmentRoute;thumbnail?:boolean;bossSlug?:string}){
 const [failed,setFailed]=useState(false);
 const editorialArtwork=isharmlaEquipmentFor(bossSlug,route.itemName)?.artwork;
 const asset=assets.find(a=>a.assetId===route.image&&a.verificationStatus==='verified'&&a.usageStatus==='approved'&&a.imagePath)||challengeEquipment.assets.find(a=>a.id===route.image&&a.verificationStatus==='verified'&&a.usageStatus==='approved')||(editorialArtwork?.id===route.image?editorialArtwork:undefined);
 const category=equipmentCategory(route.category),Icon=category==='weapon'?Swords:category==='armor'?Shirt:category==='helm'||category==='cape'?Shield:Package;
 return asset&&!failed?<img src={asset.imagePath!} alt={thumbnail?'':route.itemName} width={asset.width||320} height={asset.height||320} loading={thumbnail?'lazy':'eager'} decoding="async" onError={()=>setFailed(true)}/>:<span className="equipment-type-fallback" role={thumbnail?undefined:'img'} aria-label={thumbnail?undefined:route.itemName}><Icon size={thumbnail?28:80} aria-hidden="true"/></span>;
}
// AQWVNC ISHARMLA V10.8 — Vietnamese display names only.
// Canonical itemName is intentionally preserved for recipes, IDs and saved progress.
function isharmlaV108DisplayName(name: string, bossSlug?: string): string {
  if (!bossSlug || !/ishar/i.test(bossSlug)) return name;
  switch (name) {
    case "Unnamed Aegir's Hunter Greatsword":
      return "Greatsword of Aegir's Unnamed Hunter";
    case "Unnamed Aegir's Hunter":
      return "Aegir's Unnamed Hunter";
    default:
      return name;
  }
}

export function RPGEquipmentSelector({routes,renderDetails,bossSlug}:{routes:EquipmentRoute[];renderDetails:(route:EquipmentRoute)=>ReactNode;bossSlug?:string}){
 const [filter,setFilter]=useState('all'),[selectedId,setSelectedId]=useState<string|undefined>(routes[0]?.id);
 const strip=useRef<HTMLDivElement>(null);
 const {choices,selected}=selectEquipment(routes,filter,selectedId);
 const [edges,setEdges]=useState({start:true,end:false});
 useEffect(()=>{setSelectedId(selected?.id);},[selected?.id]);
 useEffect(()=>{const el=strip.current,button=el?.querySelector<HTMLButtonElement>('[aria-pressed="true"]');if(el&&button)el.scrollTo({left:button.offsetLeft-el.offsetLeft-(el.clientWidth-button.clientWidth)/2,behavior:'instant'});},[filter,selected?.id]);
 useEffect(()=>{
  const el=strip.current;if(!el)return;
  const update=()=>setEdges({start:el.scrollLeft<2,end:el.scrollLeft+el.clientWidth>=el.scrollWidth-2});
  update();el.addEventListener('scroll',update,{passive:true});const observer=new ResizeObserver(update);observer.observe(el);
  return()=>{el.removeEventListener('scroll',update);observer.disconnect();};
 },[filter,choices.length]);
 const move=(direction:number)=>{const el=strip.current;if(el)el.scrollBy({left:direction*el.clientWidth*.8,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});};
 const item=selected&&equipmentFor(selected.itemName, bossSlug);

 const selectedTitle=selected && isharmlaV108DisplayName(selected.itemName,bossSlug);
 return <div className="rpg-equipment-selector">
  <div className="challenge-filters equipment-type-filters" role="group" aria-label="Loại trang bị">{equipmentFilters.map(f=><button key={f.id} aria-pressed={filter===f.id} onClick={()=>setFilter(f.id)}>{f.label}</button>)}</div>
  {selected?<>
   <div className="equipment-strip-navigation">
    <button className="equipment-strip-arrow" aria-label="Trang bị trước" disabled={edges.start} onClick={()=>move(-1)}><ChevronLeft size={18}/></button>
    <div className="equipment-selection-strip ultra-equipment-gallery" ref={strip} role="group" aria-label="Chọn trang bị" key={filter}>
     {choices.map(route=><button className={`equipment-thumbnail ultra-equipment-choice ${selected.id===route.id?'selected':''}`} key={route.id} title={isharmlaV108DisplayName(route.itemName,bossSlug)} aria-label={isharmlaV108DisplayName(route.itemName,bossSlug)} aria-pressed={selected.id===route.id} onClick={()=>setSelectedId(route.id)}><EquipmentArtwork key={route.image} route={route} bossSlug={bossSlug} thumbnail/></button>)}
    </div>
    <button className="equipment-strip-arrow" aria-label="Trang bị tiếp theo" disabled={edges.end} onClick={()=>move(1)}><ChevronRight size={18}/></button>
   </div>
   <div className="equipment-selection-meta"><span>SELECTED EQUIPMENT</span><span>{choices.findIndex(r=>r.id===selected.id)+1} / {choices.length}</span></div>
   <div className="rpg-equipment-preview" key={selected.id} data-equipment-id={selected.canonicalId||selected.id}>
    <div className="equipment-large-art"><EquipmentArtwork key={selected.image} route={selected} bossSlug={bossSlug}/></div>
    <div className="equipment-selected-content">
     <p className="equipment-selected-type">{equipmentCategoryLabel(item?.equipmentType||selected.category)}{selected.group==='empowered'?' · EMPOWERED':''}</p>
     <h3 className="equipment-selected-title" title={selectedTitle}><EquipmentTitle name={selectedTitle ?? selected.itemName}/></h3>
     <EquipmentStatStrip name={selected.itemName} bossSlug={bossSlug}/>
     <MaterialRequirements name={selected.itemName} bossSlug={bossSlug}/>
     {renderDetails(selected)}
    </div>
   </div>
  </>:<p className="ultra-empty" role="status">Không có trang bị thuộc loại này.</p>}
 </div>;
}
