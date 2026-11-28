import { useEffect, useState } from "react";
import { Sword, Sigma, Shield, Waves, Flame } from "lucide-react";
import type { ClassSkill } from "../../types/classes";
const conceptIcons = { slash: Sword, equation: Sigma, covenant: Shield, migration: Waves, extinction: Flame };
export function SkillIcon({
  skill,
  eager = false,
}: {
  skill: ClassSkill;
  eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const a = skill.iconAsset;
  const conceptImage = skill.conceptImage;
  useEffect(() => setFailed(false), [a?.imagePath, conceptImage]);
  const usable =
    a?.verificationStatus === "verified" &&
    a.usageStatus === "approved_noncommercial" &&
    a.skillId === skill.id &&
    a.classId === skill.classId;
  const ConceptIcon = skill.conceptIcon && conceptIcons[skill.conceptIcon];
  return (
    <span className="ability-icon" data-skill-id={skill.id}>
      {conceptImage && !failed ? (
        <img src={conceptImage} alt={skill.name} width={256} height={256}
          style={{ border: 0, objectFit: "contain" }}
          loading={eager ? "eager" : "lazy"} decoding="async"
          onError={() => setFailed(true)} />
      ) : usable && !failed ? (
        <img
          key={a.imagePath}
          src={a.imagePath}
          alt={skill.name}
          width={a.width}
          height={a.height}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : ConceptIcon ? (
        <span className="ability-icon-pending" role="img" aria-label={skill.name}>
          <ConceptIcon size={20} aria-hidden="true" />
        </span>
      ) : (
        <span
          className="ability-icon-pending"
          role="img"
          aria-label={`${skill.name}: icon chưa xác minh`}
        >
          ?
        </span>
      )}
    </span>
  );
}
