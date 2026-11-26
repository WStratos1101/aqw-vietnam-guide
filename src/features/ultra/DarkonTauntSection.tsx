/** Move Darkon's existing Tactical Inspection out of Monster Stats and into Taunt. */
import { DarkonTacticalInspection } from "./DarkonTacticalInspection";
import "./darkon-taunt-v9.css";
import { useBossPhase } from "./BossPhaseInspection";
import { phaseSystemFor } from "../../lib/boss-phases";
export function DarkonTauntSection() {
  const { phaseId } = useBossPhase();
  const system = phaseSystemFor("darkon-the-conductor");
  if (!system) return null;
  const phase = system.phases.find(p => p.id === phaseId) || system.phases[0];
  return <section className="ultra-section ultra-reveal boss-taunt darkon-taunt-moved" aria-labelledby="darkon-taunt-moved-title">
    <p className="ultra-eyebrow">TEAM COORDINATION / DARKON THE CONDUCTOR</p>
    <h2 id="darkon-taunt-moved-title">Taunt</h2>
    <DarkonTacticalInspection phase={phase} />
  </section>;
}
