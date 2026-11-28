import summaries from '../content/route-summaries.json';
import aegir from '../content/classes/aegir-concept.json';
export const findClass=(slug:string)=>slug === aegir.slug
  ? aegir
  : summaries.classes.find(c=>c.slug===slug||c.aliases.includes(slug));
export const findBoss=(slug:string)=>summaries.bosses.find(b=>b.slug===slug);
