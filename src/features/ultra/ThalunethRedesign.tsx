import { bossPresentation } from "../../lib/boss-names";
import { ThalunethV10Battle } from "./ThalunethV10Battle";
import type { CSSProperties } from "react";
import { ArrowLeft } from "lucide-react";
import type { UltraBoss } from "../../types/ultra";
import dossier from "../../content/ultra/thaluneth-presentation";
import balance from "../../content/ultra/thaluneth-v10-balance.json";
import { BossPhaseProvider } from "./BossPhaseInspection";
import { BossOfficialTitle } from "./BossOfficialTitle";
import { BossRecommendations } from "./BossRecommendations";
import { Asset } from "./Asset";
import { Equipment } from "./Equipment";
import { THALUNETH_EQUIPMENT_ROUTES } from "./thaluneth-equipment";
import { CopyCommand } from "../Interactions";
import "./thaluneth-redesign.css";

export function ThalunethRedesign({ boss }: { boss: UltraBoss }) {
  const theme = bossPresentation(boss.slug);
  return <BossPhaseProvider key={boss.slug}>
    <main id="main" className="ultra-codex ultra-detail thaluneth-v6 thaluneth-v7"
      style={{
        "--boss-accent-dark": theme?.dark, "--boss-accent-light": theme?.light,
        "--boss-accent-secondary-dark": theme?.darkSecondary, "--boss-accent-secondary-light": theme?.lightSecondary,
      } as CSSProperties}>
      <div className="ultra-back-row">
        <button type="button" className="ultra-back" onClick={() => {
          history.pushState(null, "", "/ultra-boss");
          window.dispatchEvent(new PopStateEvent("popstate"));
          window.scrollTo(0,0);
        }}><ArrowLeft size={18} /> Quay lại</button>
        <span>Ultra Boss Codex</span>
      </div>

      <section className="ultra-hero" aria-labelledby="boss-name">
        <BossOfficialTitle preserveCase name={boss.subtitle || boss.name} eyebrow="ADVENTURE QUEST WORLD / WEEKLY BOSS CODEX" />
        <div className="ultra-hero-copy">
          <p className="ultra-subtitle">{boss.name}</p>
          {dossier.detail.storyDescription.split("\n\n").map(paragraph => (
            <p className="ultra-description thaluneth-lore" key={paragraph}>{paragraph}</p>
          ))}
          <details className="thaluneth-dialogue">
            <summary>Lời thoại của Thalu’neth</summary>
            {[...dossier.detail.bossDialogue, { id: "zone", ...balance.mechanics.zone.dialogue }].map(line => (
              <blockquote key={line.id}><p lang="en">{line.en}</p><p>{line.vi}</p></blockquote>
            ))}
          </details>
          <dl className="ultra-hero-meta">
            <div><dt>Map</dt><dd>{boss.location}</dd></div>
            <div><dt>Mở khóa</dt><dd>{boss.accessRequirements[0]}</dd></div>
            <div><dt>Quest</dt><dd>{dossier.rewardExchange.questName} · Weekly</dd></div>
            <div><dt>Reset</dt><dd>Quest tuần · Thứ Sáu, 12:01 AM EST theo giờ server trong cẩm nang</dd></div>
          </dl>
          <CopyCommand command={boss.joinCommand} />

        </div>
        <div className="ultra-hero-art">
          <div className="ultra-portrait-frame"><Asset id={boss.images.portrait} eager label={boss.subtitle || boss.name} /></div>
          <span className="ultra-art-caption">{boss.subtitle || boss.name}</span>
        </div>
      </section>

      <ThalunethV10Battle boss={boss} />

      <div className="ish-v7-equipment"><Equipment boss={{ ...boss, equipmentRoutes: THALUNETH_EQUIPMENT_ROUTES }} title="TRANG BỊ ENDGAME" headingId="ish-v7-equipment-heading" /></div>
      <BossRecommendations currentSlug={boss.slug} />
    </main>
  </BossPhaseProvider>;
}
