import { Compass } from "lucide-react";
import { loreRegions, loreRegionHref, type LoreRegion } from "../content/lore-regions";
import atlasCanon from "../content/lore-atlas-canon.json";
import "../styles/lore-atlas.css";

export function LoreAtlas() {
  const pins = loreRegions.filter(region => region.x !== null && region.y !== null);
  return (
    <section className="chapter lore-atlas" id="ban-do-lore" aria-labelledby="lore-atlas-title">
      <div className="section-heading lore-atlas-heading">
        <h2 id="lore-atlas-title">Vùng đất Lore.</h2>
        <p>Vượt qua những cánh rừng cổ, những vương quốc chìm trong bóng tối và những vùng đất chưa từng đặt chân tới. Mỗi miền đất của Lore đều mang một câu chuyện đang chờ được kể.</p>
      </div>
      <div className="lore-map-frame">
        <div className="lore-map-top"><Compass size={20} aria-hidden="true" /><span>WORLD MAP · LORE</span><small>Chạm vào biểu tượng vùng đất để khám phá</small></div>
        <div className="lore-fixed-stage" data-lore-map-mode="fixed">
            <img className="lore-fixed-image" src="/art/aqw-world-map-official.webp" alt="World Map gốc trong AdventureQuest Worlds" width={2048} height={1230} loading="lazy" draggable={false}/>
            {pins.map(region => (
              <a key={region.slug} className="lore-fixed-pin" href={loreRegionHref(region)}
                style={{left:region.x+"%",top:region.y+"%"}}
                data-lore-pin={region.slug} aria-label={"Khám phá "+region.name} title={region.name}>
                <span className="lore-fixed-tooltip" aria-hidden="true">{region.name}</span>
              </a>
            ))}
        </div>
        <div className="lore-map-caption">World Map trong game AQW · © Artix Entertainment · Chọn vùng đất để mở biên niên sử.</div>
      </div>
      <details className="lore-map-directory">
        <summary>Danh sách vùng đất ({loreRegions.length})</summary>
        <div className="lore-region-grid">
          {loreRegions.map(region=><a className="lore-region-card" key={region.slug} href={loreRegionHref(region)} data-lore-region={region.slug}>
            <span><strong>{region.name}</strong><small>{region.description}</small></span>
          </a>)}
        </div>
      </details>

    </section>
  );
}

export function LoreRegionCanon({ slug }: { slug: string }) {
  if (!Object.hasOwn(atlasCanon, slug)) return null;
  const chapter = atlasCanon[slug as keyof typeof atlasCanon];
  return (
    <section className="guide-topic" id="lore-region-canon">
      <h2>{chapter.title}</h2>
      {chapter.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      {"artwork" in chapter && (
        <figure>
          <img src={chapter.artwork.path} alt={chapter.artwork.caption} width={chapter.artwork.width}
            height={chapter.artwork.height} loading="lazy" />
          <figcaption><a href={chapter.artwork.source}>{chapter.artwork.caption}</a> · {chapter.artwork.credit}</figcaption>
        </figure>
      )}
      <ul className="resource-links">
        {chapter.sources.map((source) => (
          <li key={source.url}><a href={source.url}>{source.title}</a></li>
        ))}
        {"related" in chapter ? chapter.related.map(link =>
          <li key={link.url}><a href={link.url}>{link.title}</a></li>
        ) : <li><a href="/cot-truyen/the-13-lords-of-chaos-saga#canon-breakstone-chiral-valley">Biên niên sử 13 Lords of Chaos</a></li>}
      </ul>
    </section>
  );
}

export function hasLoreRegionCanon(slug: string) {
  return Object.hasOwn(atlasCanon, slug);
}

export function LoreRegionPage({region}:{region:LoreRegion}) {
  return <main id="main" className="lore-region-page" data-lore-region-page={region.slug}>
    <a href="/#ban-do-lore" className="plain-link">← Trở về bản đồ Lore</a>
    <h1>{region.name}</h1>
    <p className="lore-region-intro">{region.description}</p>
    {hasLoreRegionCanon(region.slug) ? <LoreRegionCanon slug={region.slug} /> : (
      <p>Nội dung đang được cập nhật.</p>
    )}
  </main>;
}
