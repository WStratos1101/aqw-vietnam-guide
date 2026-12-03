import { thalunethEquipmentFor, ThalunethMaterialRequirements, THALUNETH_EQUIPMENT_SOURCE } from "./thaluneth-equipment";
import challengeEquipment from '../../content/challenges/equipment.json';
import {ArrowRight,Package,Shield,Swords} from 'lucide-react';
import metadata from '../../content/ultra/equipment.json';
import recovery from '../../content/ultra/recovery.json';
import {MaterialTree} from './MaterialTree';
import type {MaterialNode} from '../../lib/material-requirements.mjs';
export interface EndgameEquipment {materialTree?:MaterialNode;id:string;name:string;image:string|null;category?:string;equipmentType?:'weapon'|'armor'|'helm'|'helmet'|'cape'|'pet'|'unknown';levelRequirement:number|null;damageBoost:{value:number;targetType:string;source:string}|null;boostStatus?:'verified'|'none'|'unknown';weaponDamageRange?:{minimum:number;maximum:number;classification:string;officialRangeCategory:string|null;source:string;verifiedAt:string};weaponStability:'stable'|'normal'|'unstable'|'unknown';baseDamage:string|null;materialRequirements:{itemId:string;name:string;quantity:number;source:string}[];source:string|null;lastVerified:string|null}
export const equipmentId=(name:string)=>name.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'-').replace(/^-|-$/g,'');
const isRecord = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);
const nullableString = (v: unknown) => v === null || typeof v === 'string';
function isEquipment(v: unknown): v is EndgameEquipment {
 if (!isRecord(v)) return false;
 const boost = v.damageBoost;
 return typeof v.id === 'string' && typeof v.name === 'string' && nullableString(v.image)
  && (v.levelRequirement === null || typeof v.levelRequirement === 'number')
  && (boost === null || (isRecord(boost) && typeof boost.value === 'number' && typeof boost.targetType === 'string' && typeof boost.source === 'string'))
  && ['stable','normal','unstable','unknown'].some(s => s === v.weaponStability)
  && nullableString(v.baseDamage) && nullableString(v.source) && nullableString(v.lastVerified)
  && Array.isArray(v.materialRequirements) && v.materialRequirements.every(m => isRecord(m) && typeof m.itemId === 'string' && typeof m.name === 'string' && typeof m.quantity === 'number' && typeof m.source === 'string');
}
export function equipmentFor(name:string, bossSlug?:string):EndgameEquipment|undefined {
 const custom = thalunethEquipmentFor(bossSlug, name);
 if (custom) return {
  id: equipmentId(custom.name), name: custom.name, image: custom.artwork?.id ?? null, category: custom.category,
  equipmentType: custom.stable ? 'weapon' : 'armor', levelRequirement: custom.level,
  damageBoost: { value: custom.boost.value, targetType: custom.boost.targetType, source: THALUNETH_EQUIPMENT_SOURCE },
  weaponStability: custom.stable ? 'stable' : 'unknown', baseDamage: custom.baseDamage ?? null,
  materialRequirements: custom.materials.map(m => ({ ...m, source: THALUNETH_EQUIPMENT_SOURCE })),
  source: THALUNETH_EQUIPMENT_SOURCE, lastVerified: null,
 };
 const aliases: Record<string,string> = { ...metadata.aliases, ...recovery.equipmentAliases };
 const entities: Record<string,unknown> = { ...metadata.entities, ...recovery.equipment, ...challengeEquipment.entities };
 const result = entities[equipmentId(aliases[name] || name)];
 return isEquipment(result) ? result : undefined;
}
export function EquipmentStatStrip({name,bossSlug}:{name:string;bossSlug?:string}) {
 const item=equipmentFor(name,bossSlug), range=item?.weaponDamageRange;
 const custom=thalunethEquipmentFor(bossSlug,name);
 const stability=range
  ? `${range.minimum}–${range.maximum} · ${range.classification==='unknown'?'Chưa xác minh':range.classification.toUpperCase()}`
  : custom?.stable ? `${item?.baseDamage ? `${item.baseDamage} • ` : ''}STABLE` : 'Chưa xác minh';
 return <dl className="weapon-stat-strip">
  <div><dt><Shield size={12}/>Level lock</dt><dd>{item?.levelRequirement==null?'Chưa xác minh':`LV. ${item.levelRequirement}`}</dd></div>
  <div><dt><Swords size={12}/>Damage boost</dt><dd>{item?.damageBoost?`+${item.damageBoost.value}% ${item.damageBoost.targetType}`:item?.boostStatus==='none'?'Không':'Chưa xác minh'}</dd></div>
  {item?.equipmentType==='weapon'&&<div><dt>Weapon range / stability</dt><dd>{stability}</dd></div>}
 </dl>;
}
export const WeaponStatStrip=EquipmentStatStrip;
export function MaterialRequirements({name,bossSlug}:{name:string;bossSlug?:string}){if(thalunethEquipmentFor(bossSlug,name))return <ThalunethMaterialRequirements bossSlug={bossSlug} name={name}/>;const e=equipmentFor(name),materials=e?.materialRequirements??[],tree=e?.materialTree;return <details className="material-requirements"><summary>Nguyên liệu cần thiết<span aria-hidden="true">⌄</span></summary>{tree?<MaterialTree tree={tree} scope={e!.id}/>:materials.length?<ul className="equipment-materials">{materials.map(m=><li key={m.itemId}><Package size={15} aria-hidden="true"/><span>{m.name}</span><strong>×{m.quantity.toLocaleString('vi-VN')}</strong></li>)}</ul>:<p className="material-pending">Đang xác minh nguyên liệu.</p>}</details>;}
export function EquipmentProgressionPath({bossId}:{bossId:string}){const path=metadata.progressionPaths.find(p=>p.bosses.includes(bossId));if(!path || path.id === "time-inn")return null;return <nav className="equipment-progression-path" aria-label="Lộ trình tổng quan">{path.steps.map((name,i)=><span key={name}>{i>0&&<ArrowRight size={14} aria-hidden="true"/>}<strong>{name}</strong></span>)}</nav>;}
