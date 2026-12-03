import { useState } from "react";
import { UserRound } from "lucide-react";
import aegirPortrait from "../../content/classes/aegir-class-portrait.json";
import portraits from "../../content/classes/portraits.json";
import starterPortraits from "../../content/home-starters.json";
export function ClassAsset({
  id,
  name,
  compact = false,
  eager = false,
}: {
  id?: string;
  name: string;
  compact?: boolean;
  eager?: boolean;
}) {
  const modernWarrior = id === "class-warrior-beast-warrior-pumpkin-lord-warlord"
    ? starterPortraits.find((a) => a.classId === "warrior-beast-warrior-pumpkin-lord-warlord")?.portrait
    : undefined;
  const editorial = id === aegirPortrait.id;
  const asset = editorial ? aegirPortrait : modernWarrior ?? portraits.find((a) => a.id === id);
  const [failed, setFailed] = useState(false);
  return (
    <div
      className={`class-art ${compact ? "class-art-compact" : ""}`}
      style={editorial ? { gridTemplateRows: "minmax(0, 1fr)" } : undefined}
    >
      {asset && !failed ? (
        <img
          key={asset.imagePath}
          className="class-character-art"
          src={asset.imagePath}
          alt={editorial ? name : `${name} — AdventureQuest Worlds`}
          width={asset.width}
          height={asset.height}
          style={{maxWidth:asset.width,maxHeight:asset.height}}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        <div
          className="class-portrait-pending"
          role="img"
          aria-label={`${name}: portrait chưa xác minh`}
        >
          <UserRound size={compact ? 24 : 48} aria-hidden="true" />
          <small>Portrait đang đối chiếu</small>
        </div>
      )}
    </div>
  );
}
