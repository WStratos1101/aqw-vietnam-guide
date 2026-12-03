import type { ClassLoadout } from "../../types/team-assignments";

export type SkillReference = number | string;
export type RotationStep = SkillReference
  | { kind: "optional"; skill: number }
  | { kind: "repeat"; times: number; skills: number[] };
type ComboMode = "sequence" | "loop" | "spam" | "priority";
export type RotationPresentation = {
  prebuff: number[];
  classConsumable?: { name: string; image: string; summary: string };
  combos: { steps: RotationStep[]; mode: ComboMode; label?: string;
    cooldown?: { skill: number; then: number[]; source: string } }[];
  notes: { skill?: SkillReference; label?: string; text: string; taunt?: boolean;
    useScroll?: boolean; tauntCycle?: { skill: number; skillCooldown: string; scrollCooldown: string } }[];
  warnings?: string[];
};

const skillList = String.raw`[2-5](?:(?:\s*[-→/,]\s*|\s+(?:và\s+)?)[2-5])*`;
const prebuff = new RegExp(String.raw`^pre[- ]?buff\s*(?:với\s+)?(?:skill\s+)?(${skillList})(?=$|[,. ;])`, "i");
const opening = new RegExp(String.raw`^(?:combo\s*(?:mở đầu\s*)?(?:[:=]|với|bằng)?\s*|mở đầu\s*(?:với|bằng|:)?\s*|dùng\s+|sử dụng\s+)(${skillList})(?=$|[,. (;])`, "i");
const followingCombo = new RegExp(String.raw`^\s*(?:sau đó(?:\s+thì)?\s+)?(?:l[ặậ]p lại\s+(?:rotation\s+|combo\s+)?|(?:(?:chỉ|thì)\s+)?spam\s+(?:skill\s+)?)(${skillList})(?=$|[,. (;])`, "i");
const compoundToken = String.raw`(?:[2-5]|\([2-5]\)|\[${skillList}\]\s*×\d+)`;
const compoundRun = String.raw`${compoundToken}(?:\s*[-→]\s*${compoundToken})*`;
const compoundOpening = new RegExp(String.raw`^(?:(?:dùng|sử dụng)\s+)?combo\s*:?\s*(${compoundRun})(?=$|[., (;])`, "i");
const phaseOneRun = new RegExp(String.raw`^(Phase 1: Riêng Phase này không sử dụng skill 4, thay vào đó dùng)\s+(${compoundRun})(?=$|[., (;])`, "i");
const cooldownUse = new RegExp(String.raw`^sau đó(?:\s+thì)?\s+dùng\s+(${skillList})\s+`, "i");
const cooldownFollow = new RegExp(String.raw`^đến khi(?: nào)?\s+(?:skill\s+)?([2-5])\s+(?:CD(?: xong)?|hồi xong)\s+thì\s+(?:(?:ngay(?: lập tức| lặp tức))\s+)?dùng\s+(${skillList})(?=$|[,. ;])`, "i");
const focusCycle = /^Cách loop Focus\/Taunt: Dùng skill ([2-5]) đầu tiên, đến khi CD được gần (\d+\/\d+) thì dùng SoE, canh CD SoE gần đến (\d+\/\d+) mới dùng lại \1\. Sau đó cứ lập lại\.$/i;
const numbers = (text: string) => (text.match(/[2-5]/g) ?? []).map(Number);
const clean = (text: string) => text.trim().replace(/^[,.;:\s]+/, "").trim();
const slot = (capture: string) => Number(capture.match(/[2-5]/)?.[0]);
const oneLine = (text: string) => text.replace(/^→\s*/, "").trim();

function compoundSteps(run: string): RotationStep[] {
  return Array.from(run.matchAll(/\[([^\]]+)\]\s*×(\d+)|\(([2-5])\)|([2-5])/g), (entry) => {
    if (entry[1]) return { kind: "repeat", skills: numbers(entry[1]), times: Number(entry[2]) };
    if (entry[3]) return { kind: "optional", skill: Number(entry[3]) };
    return Number(entry[4]);
  });
}

export function inlineSkillRuns(text: string) {
  const runs = [];
  let end = 0;
  // A written action followed by an arrow or hyphen run identifies skill slots.
  // Leave percentages, fractions, unqualified numbers and condition text in place.
  const explicitRun = /(?:dùng(?: lại)?|xài|spam|skill|mở đầu(?: với)?|combo)\s+(?:skill\s+)?([2-5](?:\s*[-→]\s*[2-5])+)(?=$|[\s.,;)])/gi;
  for (const match of text.matchAll(explicitRun)) {
    const from = match.index + match[0].length - match[1].length;
    runs.push({ text: text.slice(end, from) }, { steps: numbers(match[1]) });
    end = from + match[1].length;
  }
  return [...runs, { text: text.slice(end) }];
}

function situational(text: string): RotationPresentation["notes"][number] {
  const cycle = text.match(focusCycle);
  if (cycle) {
    return { text, taunt: true, tauntCycle: { skill: Number(cycle[1]), skillCooldown: cycle[2], scrollCooldown: cycle[3] } };
  }
  const taunt = /\b(?:taunt|taunter|SoE)\b|Scroll of Enrage|\bFocus\b/i.test(text)
    && /giữ|dùng|luân phiên|đảm nhận|thực hiện|phối hợp|bàn giao|dự phòng|so le|loop|hồi|ngưng|trống|đè/i.test(text);
  if (taunt) return { text, taunt, useScroll: /\bSoE\b|Scroll of Enrage/i.test(text) };
  const heal = text.match(/(?:heal|hồi máu)\s*(?:skill\s*)?([2-5])\b|(?:skill\s*|dùng(?:\s+lại)?\s+)([2-5])\b[^.!;]{0,25}(?:heal|hồi máu)/i);
  if (heal) return { skill: slot(heal[0]), label: "Heal", text };
  const response = text.match(/(?:skill\s+([2-5])|(?:dừng|giữ lại|chỉ dùng|dùng lại|ngừng dùng)\s+([2-5]))\b/i);
  return response ? { skill: slot(response[0]), text } : { text };
}

export function presentLoadout(choice: Pick<ClassLoadout, "abbreviation" | "instructions">): RotationPresentation {
  const presentation: RotationPresentation = { prebuff: [], combos: [], notes: [] };
  const abbreviations = choice.abbreviation.toLowerCase().split(/[^a-z0-9]+/);
  for (const instruction of choice.instructions) {
    if (/^Potion(?:\/Scroll)?:/i.test(instruction)) continue;
    let rest = oneLine(instruction);
    const actor = instruction.startsWith("→") ? rest.match(/^([A-Za-z]+(?:(?:\/|,\s*|\s+và\s+)[A-Za-z]+)*)\s+/i) : null;
    const ownActor = actor?.[1].toLowerCase().split(/\/|,\s*|\s+và\s+/).some((name) => abbreviations.includes(name));
    if (ownActor && actor) rest = rest.slice(actor[0].length);
    const prep = rest.match(prebuff);
    if (prep && !presentation.prebuff.length) {
      presentation.prebuff = numbers(prep[1]);
      rest = clean(rest.slice(prep[0].length));
    }
    const explicitCombo = rest.match(/[,.;]\s*(?:sau đó\s+)?(?=(?:dùng\s+|sử dụng\s+)?combo\b|mở đầu\b)/i);
    if (explicitCombo?.index !== undefined) {
      presentation.notes.push(situational(rest.slice(0, explicitCombo.index)));
      rest = rest.slice(explicitCombo.index + explicitCombo[0].length);
    }

    const branch = rest.match(phaseOneRun);
    const compound = rest.match(compoundOpening);
    if (branch) {
      presentation.combos.push({ steps: compoundSteps(branch[2]), mode: "sequence", label: "Phase 1 · không dùng skill 4" });
      rest = clean(rest.slice(branch[0].length));
    } else if (compound && /[[(]/.test(compound[1]) && !/^\s*[-→>×]/.test(rest.slice(compound[0].length))) {
      presentation.combos.push({ steps: compoundSteps(compound[1]), mode: "sequence" });
      rest = clean(rest.slice(compound[0].length));
    }
    // Project only simple, explicit runs. Keep branching, grouped repeats and optional slots as source text.
    const start = rest.replace(/^(?:dùng|sử dụng)\s+combo\s*:?\s*/i, "combo ");
    const sequence = start.match(opening);
    const suffix = sequence ? start.slice(sequence[0].length) : "";
    if (sequence && (numbers(sequence[1]).length > 1 || /^mở đầu/i.test(start)) &&
      !/^\s*(?:[-/×>–]|hoặc\b|\[|\(\s*[2-5]|khi\b|nếu\b|trước khi\b|để(?:\s|$))/i.test(suffix)) {
      presentation.combos.push({ steps: numbers(sequence[1]), mode: "sequence",
        label: /mở đầu/i.test(sequence[0]) ? "Mở đầu" : undefined });
      rest = clean(suffix);
    }
    const follow = rest.match(followingCombo);
    if (follow && !/^\s*(?:[-/×>–]|hoặc\b|\[)/.test(rest.slice(follow[0].length))) {
      const mode = /spam/i.test(follow[0]) ? "spam" : "loop";
      const condition = clean(rest.slice(follow[0].length));
      const conditional = /^(?:đến khi|khi|nếu|trừ|để)|\(nếu/i.test(condition);
      const cd = condition.match(cooldownFollow);
      if (cd && !/^\s*(?:[-/×>–]|hoặc\b|\[)/.test(condition.slice(cd[0].length))) {
        presentation.combos.push({
          steps: numbers(follow[1]), mode, cooldown: { skill: Number(cd[1]), then: numbers(cd[2]), source: rest },
        });
        rest = clean(condition.slice(cd[0].length));
      } else if (!conditional) {
        presentation.combos.push({ steps: numbers(follow[1]), mode });
        rest = condition;
      } else {
        presentation.notes.push({ ...situational(rest), skill: numbers(follow[1])[0], label: mode === "spam" ? "SPAM" : "LOOP" });
        rest = "";
      }
    }
    const next = rest.match(cooldownUse);
    const nextCondition = next && rest.slice(next[0].length).match(cooldownFollow);
    if (next && nextCondition) {
      presentation.combos.push({
        steps: numbers(next[1]), mode: "priority",
        cooldown: { skill: Number(nextCondition[1]), then: numbers(nextCondition[2]), source: rest },
      });
      rest = clean(rest.slice(next[0].length + nextCondition[0].length));
    }
    if (rest) presentation.notes.push(situational(rest));
  }
  if (presentation.notes.some((note) => note.taunt && /wipe|cả team.*chết|chết.*cả team/i.test(note.text))) {
    presentation.warnings = ["Nguy cơ mất đội hình. Kiểm tra phân công trong Loop Taunt trước trận."];
  }
  return presentation;
}

export function presentPhaseRotation(sequence: string[], notes: string, openingPhase: boolean, classId: string): RotationPresentation {
  const prep = notes.match(/\bpre[- ]?buff\s*(?:với\s+)?((?:[2-5])(?:(?:\s*[-→/,]\s*|\s+và\s+)[2-5])*)/i);
  let text = prep ? clean(notes.replace(prep[0], "")) : notes;
  if (prep) text = text.replace(/^Thay PCM ở Team 3:\s*;/, "Thay PCM ở Team 3.");
  const contextual = /archpaladin|paladin-chronomancer|arcana-invoker/.test(classId);
  const priority = /lightcaster/.test(classId);
  const verifiedOpening = openingPhase && /paladin-chronomancer|arcana-invoker/.test(classId);
  // Keep alternate or reactive patterns as source text when they have no fixed run.
  const steps = contextual && !verifiedOpening ? [] : sequence.map(Number);
  if (steps.length && !priority) {
    const run = steps.join(String.raw`\s*→\s*`);
    text = text.replace(new RegExp(String.raw`(?:\b(?:mở|dùng)\s+|^)${run}(?=\s*[;,.])`, "i"), "").replace(/\s+([,;])/g, "$1");
    text = clean(text);
  }
  if (priority) text = text.replace(/^dùng chính 2\/3\/5[,;]\s*/i, "");
  const commands = text.split(/(?<=[.!?])\s+(?=[A-ZÀ-Ỹ])|;\s*/).map(clean).filter(Boolean);
  return {
    prebuff: prep && openingPhase ? numbers(prep[1]) : [],
    combos: steps.length ? [{ steps, mode: priority ? "priority" : "sequence", label: verifiedOpening ? "Mở đầu" : undefined }] : [],
    notes: commands.map(situational),
  };
}
