import unittest

from simulate import Combat, Corruption, coefficient, phase_for


class SimulationTest(unittest.TestCase):
    def test_corruption_cap_refresh_and_expiry(self):
        state = Corruption()
        for at in range(22):
            state.change(at, 1)
        self.assertEqual(state.get(26.99), 20)
        self.assertEqual(state.get(27), 0)
        self.assertEqual(phase_for(state.get(27)), 0)

    def test_corruption_is_caster_owned_across_targets_and_multihit(self):
        combat = Combat()
        combat.corruption.change(0, 6)
        combat.cast(4, 0, ("boss", "add"))
        self.assertEqual([row["phase"] for row in combat.rows], ["Physical", "Physical"])
        self.assertEqual(combat.corruption.get(0), 7)
        self.assertEqual(combat.self_buffs.get("equation-break", 0), 1)
        self.assertEqual([combat.targets[key].auras.get("erosion", 0) for key in ("boss", "add")], [1, 1])
        combat.kill_target("boss")
        combat.cast(1, .35, ("add",))
        self.assertEqual(combat.rows[-1]["phase"], "Hybrid")
        self.assertEqual(combat.corruption.get(.35), 8)

    def test_humanity_miss_and_insufficient_cast(self):
        combat = Combat({"hit": 0})
        combat.cast(1, 0)
        self.assertEqual(combat.humanity, 24)
        self.assertEqual(combat.corruption.get(0), 0)
        combat.humanity = 1
        self.assertFalse(combat.cast(5, .35))
        self.assertEqual(combat.humanity, 1)
        self.assertEqual(combat.ready[5], 0)

    def test_homeland_elegy_reduces_self_and_refreshes(self):
        combat = Combat()
        combat.corruption.change(0, 20)
        combat.humanity = 5
        self.assertFalse(combat.use_homeland_elegy(1))
        combat.humanity = 4
        self.assertTrue(combat.use_homeland_elegy(1))
        self.assertEqual((combat.humanity, combat.corruption.get(6.99)), (14, 15))
        self.assertEqual(combat.corruption.get(7), 0)
        combat.humanity = 0
        self.assertFalse(combat.use_homeland_elegy(30.99))
        combat.corruption.change(30, 4)
        self.assertTrue(combat.use_homeland_elegy(31))
        self.assertEqual((combat.humanity, combat.corruption.stacks, combat.corruption.end), (10, 0, 0))

    def test_nuke_formula_clamps_and_insight_multiplier(self):
        reference = {0: 0, 1: .2, 2: .8, 4: 3.2, 5: 5, 6: 7.2, 8: 12.8,
                     10: 20, 12: 28.8, 14: 39.2, 15: 45, 16: 51.2, 18: 64.8, 19: 72.2, 20: 80}
        for stacks, expected in reference.items():
            self.assertAlmostEqual(coefficient(stacks, 5), expected)
            self.assertAlmostEqual(coefficient(stacks, 6), expected * 1.15)
        self.assertEqual(coefficient(-1, 6), 0)
        self.assertAlmostEqual(coefficient(99, 99), 92)

    def test_hybrid_and_true_share_normalized_hybrid_base(self):
        for stacks, label, base in ((6, "Physical", 4000), (7, "Hybrid", 7000),
                                    (13, "Hybrid", 7000), (14, "True", 7000), (20, "True", 7000)):
            combat = Combat({"base_by_phase_0": 4000, "base_by_phase_1": 7000,
                             "base_by_phase_2": 9000})
            self.assertEqual(combat.hybrid_base(0, phase_for(stacks)), base)
            combat.corruption.change(0, stacks)
            combat.cast(5, 0)
            self.assertEqual(combat.rows[-1]["phase"], label)
            self.assertAlmostEqual(combat.rows[-1]["damage"], base * coefficient(stacks, 0))

    def test_true_damage_ignores_all_out_and_dr(self):
        for slot in (1, 5):
            damages = []
            for settings in ({}, {"outgoing": 1, "dr": .9}):
                combat = Combat(settings)
                combat.corruption.change(0, 20)
                combat.cast(slot, 0)
                damages.append(combat.rows[-1]["damage"])
            self.assertEqual(damages[0], damages[1])

    def test_penalty_and_erosion_apply_to_incoming_damage(self):
        combat = Combat({"incoming": 1000, "enemy_can_miss": False})
        combat.corruption.change(0, 20)
        self.assertAlmostEqual(combat.all_in(0, 20), .38)
        target = combat.target("boss", 0)
        for _ in range(6):
            target.auras.apply("erosion", 0)
        combat.advance(1)
        self.assertAlmostEqual(combat.incoming, 1000 * (1 + .38 - .16) * 0.64)

    def test_finisher_resolves_snapshot_consumption_and_ally_only(self):
        combat = Combat({"allies": [{"max_hp": 10000, "hp": 4000},
                                     {"max_hp": 10000, "hp": 4000, "decay": True}]})
        combat.cast(3, 0)
        target = combat.target("boss", .35)
        other = combat.target("add", .35)
        combat.corruption.change(.35, 20)
        for _ in range(6):
            combat.self_buffs.apply("predators-insight", .35)
            combat.self_buffs.apply("equation-break", .35)
            target.auras.apply("erosion", .35)
            target.auras.apply("preys-smell", .35)
        other.auras.apply("erosion", .35)
        combat.hp = 5000
        combat.humanity = 2
        combat.cast(5, .35)
        row = combat.rows[-1]
        self.assertEqual((row["pre"], row["insight"], row["erosion"], row["prey"], row["equation"]), (20, 6, 6, 6, 6))
        self.assertAlmostEqual(row["damage"], 552000)
        self.assertEqual(row["dot_scheduled"], 18000)
        self.assertEqual(row["ally_healing"], 1700)
        self.assertEqual(combat.hp, 5000)
        self.assertEqual((combat.humanity, row["post"], row["prey_after"], row["erosion_after"]), (25, 0, 0, 0))
        self.assertEqual(combat.self_buffs.get("equation-break", .35), 0)
        self.assertEqual(other.auras.get("erosion", .35), 1)
        self.assertEqual(combat.allies[0].recovery_stats(5.34), {"hitChance": .15, "critChance": .10})
        self.assertEqual(combat.allies[0].recovery_stats(5.35), {"hitChance": 0, "critChance": 0})
        self.assertEqual(combat.allies[1].hp, 4000)
        combat.advance(4.35)
        self.assertEqual(combat.dot_damage, 18000)
        self.assertEqual(len(combat.dot_ticks), 4)

    def test_dot_uses_only_target_auras_and_respects_shield(self):
        for prey, erosion in ((0, 0), (2, 0), (0, 3)):
            combat = Combat({"shield": 100, "shield_exponent": .5, "cap": 120})
            target = combat.target("boss", 0)
            for count, name in ((prey, "preys-smell"), (erosion, "erosion")):
                for _ in range(count):
                    target.auras.apply(name, 0)
            combat.self_buffs.apply("predators-insight", 0)
            combat.cast(5, 0)
            combat.advance(4)
            self.assertEqual(len(combat.dot_ticks), 4 if prey or erosion else 0)
            self.assertEqual(combat.dot_damage, 480 if prey or erosion else 0)

    def test_predator_buff_replaces_and_overlaps_rebuilt_insight(self):
        combat = Combat()
        combat.humanity = 2
        combat.corruption.change(0, 1)
        for _ in range(6):
            combat.self_buffs.apply("predators-insight", 0)
        combat.cast(5, 0)
        self.assertEqual(combat.humanity, 10)
        self.assertEqual(combat.predator_stats(0), {"critDamage": .24, "critChance": .12, "hitChance": .12})
        combat.cast(2, .35)
        self.assertEqual(combat.self_buffs.get("predators-insight", .35), 1)
        combat.cast(5, 8)
        self.assertEqual(combat.predator_stats(8), {"critDamage": .04, "critChance": .02, "hitChance": .02})
        combat.cast(5, 16)
        self.assertEqual(combat.predator_stats(22.99)["hitChance"], .02)
        self.assertEqual(combat.predator_stats(23)["hitChance"], 0)

    def test_overlapping_predator_stats_affect_damage_only_after_nuke(self):
        combat = Combat({"natural_hit": .60})
        for _ in range(6):
            combat.self_buffs.apply("predators-insight", 0)
        combat.cast(5, 0)
        combat.corruption.change(.35, 20)
        combat.self_buffs.apply("abyssal-precision", .35)
        for _ in range(6):
            combat.self_buffs.apply("predators-insight", .35)
        combat.cast(1, .35)
        # 86% Crit Chance, 238% Crit Damage, 87% Hit Chance including innate +15%.
        self.assertAlmostEqual(combat.rows[-1]["damage"], 6000 * 1.3 * (1 + .86 * 1.38) * .87)

    def test_finisher_captures_cast_start_even_if_corruption_expires_during_cast(self):
        combat = Combat({"cast_time": .2})
        combat.corruption.change(0, 20)
        combat.cast(5, 5.9)
        self.assertEqual(combat.rows[-1]["pre"], 20)
        self.assertEqual(combat.rows[-1]["t"], 6.1)
        self.assertEqual(combat.rows[-1]["damage"], 480000)
        self.assertEqual(combat.humanity, 25)

    def test_release_branches_damage_floor_and_bypasses(self):
        for stacks, kind, can_miss, expected in [
            (19, "normal", True, 500), (19, "normal", False, 1000),
            (20, "normal", True, 0), (20, "normal", False, 0),
            (20, "true", False, 1000), (19, "true", True, 1000), (20, "mechanic", True, 1000),
            (19, "mechanic", True, 1000),
            (20, "forced", False, 1000), (20, "wipe", False, 1000),
        ]:
            combat = Combat({"incoming": 1000, "incoming_type": kind, "enemy_can_miss": can_miss})
            combat.corruption.change(0, stacks)
            combat.cast(5, 0)
            self.assertEqual(combat.release_defense(1.99), (.5, 0) if stacks == 19 else (0, -10))
            self.assertEqual(combat.release_defense(2), (0, 0))
            combat.advance(1)
            self.assertEqual(combat.incoming, expected)
            self.assertEqual(combat.hp, 10000 - expected)

    def test_tidal_hit_consumption_rebuild_and_replacement(self):
        combat = Combat()
        self.assertTrue(combat.cast(1, 0))
        for _ in range(4):
            combat.self_buffs.apply("tidal-momentum", 0)
        combat.hp = 6000
        combat.cast(5, .35)
        self.assertEqual(combat.rows[-1]["tidal"], 5)
        self.assertEqual(combat.haste(.35), 0)
        self.assertGreater(combat.max_hp(.35), 10000)
        self.assertEqual(combat.hp, 6000)
        combat.cast(1, 1)
        self.assertEqual(combat.haste(1), .04)
        self.assertEqual(combat.tidal_end_stacks, 5)
        combat.self_buffs.apply("tidal-momentum", 8)
        combat.cast(5, 8.5)
        self.assertEqual(combat.tidal_end_stacks, 1)
        self.assertGreater(combat.max_hp(23.49), 10000)
        self.assertEqual(combat.max_hp(23.5), 10000)
        miss = Combat({"hit": 0, "forge_weapon": "Valiance"})
        miss.cast(1, 0)
        self.assertEqual(miss.self_buffs.get("tidal-momentum", 0), 0)
        self.assertEqual(miss.corruption.get(0), 0)
        self.assertEqual(miss.humanity, 24)

    def test_migration_buffs_at_3_and_6_and_survive_consumption(self):
        for stacks in (2, 3, 5, 6):
            combat = Combat()
            target = combat.target("boss", 0)
            for _ in range(stacks):
                target.auras.apply("preys-smell", 0)
            combat.cast(4, 0)
            self.assertEqual(combat.self_buffs.get("abyssal-precision", 0), int(stacks >= 3))
            self.assertEqual(combat.self_buffs.get("advanced-hit-chance", 0), int(stacks == 6))
            combat.cast(5, .35)
            self.assertEqual(target.auras.get("preys-smell", .35), 0)
            self.assertEqual(combat.self_buffs.get("advanced-hit-chance", 5.99), int(stacks == 6))
            self.assertEqual(combat.self_buffs.get("advanced-hit-chance", 6), 0)

    def test_shared_burden_refreshes_only_on_allies_even_on_miss(self):
        combat = Combat({"hit": 0, "incoming": 1000, "ally_incoming": 1000,
                         "allies": [{"max_hp": 20000, "hp": 20000}]})
        combat.cast(3, 0)
        combat.cast(3, 4)
        ally = combat.allies[0]
        self.assertEqual(ally.auras.get("shared-burden", 7.99), 1)
        self.assertEqual(ally.auras.get("shared-burden", 8), 0)
        self.assertEqual(combat.self_buffs.get("shared-burden", 4), 0)
        combat.advance(9)
        self.assertAlmostEqual(combat.incoming, 6 * 820 + 3000)
        self.assertAlmostEqual(ally.damage_taken, 6 * 1100 + 3000)

    def test_auto_protects_last_two_humanity_and_resumes(self):
        for remaining in (0, 1, 2):
            combat = Combat({"initial_humanity": remaining, "forge_weapon": "Valiance"})
            self.assertFalse(combat.cast(1, 0))
            self.assertEqual((combat.humanity, combat.damage, combat.rows), (remaining, 0, []))
            self.assertEqual(combat.ready[1], 0)
            self.assertEqual(combat.corruption.get(0), 0)
            self.assertEqual(combat.self_buffs.get("tidal-momentum", 0), 0)
            self.assertEqual(combat.forge_until, 0)
        combat = Combat({"initial_humanity": 3})
        self.assertTrue(combat.cast(1, 0))
        self.assertEqual(combat.humanity, 2)
        self.assertFalse(combat.cast(1, 1))
        self.assertTrue(combat.cast(5, 1))
        self.assertEqual(combat.humanity, 10)
        self.assertTrue(combat.cast(1, 1.35))
        self.assertEqual(combat.humanity, 9)

    def test_manual_builder_can_spend_reserved_humanity(self):
        combat = Combat({"initial_humanity": 2})
        self.assertTrue(combat.cast(2, 0))
        self.assertFalse(combat.cast(5, .35))
        self.assertTrue(combat.cast(4, .35))
        self.assertFalse(combat.cast(3, .70))
        self.assertEqual(combat.humanity, 0)

    def test_finisher_recovery_branches_and_bounds(self):
        for initial, stacks, after in ((2, 0, 0), (2, 1, 10), (2, 19, 10),
                                       (2, 20, 25), (25, 0, 23), (25, 19, 25)):
            with self.subTest(initial=initial, stacks=stacks):
                combat = Combat({"initial_humanity": initial})
                combat.corruption.change(0, stacks)
                self.assertTrue(combat.cast(5, 0))
                self.assertEqual((combat.rows[-1]["pre"], combat.humanity, combat.corruption.get(0)),
                                 (stacks, after, 0))

    def test_finisher_miss_spends_humanity_without_on_hit_effects(self):
        combat = Combat({"initial_humanity": 2, "cast_time": .2,
                         "blocked_windows": ((.1, 1),)})
        combat.corruption.change(0, 20)
        combat.self_buffs.apply("predators-insight", 0)
        target = combat.target("boss", 0)
        target.auras.apply("erosion", 0)
        self.assertTrue(combat.cast(5, 0))
        self.assertFalse(combat.rows[-1]["hit"])
        self.assertEqual((combat.humanity, combat.damage, combat.corruption.get(.2)), (0, 0, 20))
        self.assertFalse(combat.pending_dot)
        self.assertEqual(combat.release_defense(.2), (0, 0))
        self.assertEqual(combat.self_buffs.get("predators-insight", .2), 1)
        self.assertEqual(target.auras.get("erosion", .2), 1)
        self.assertTrue(combat.use_homeland_elegy(.35))
        self.assertEqual((combat.humanity, combat.corruption.get(.35)), (10, 15))

    def test_erosion_caps_and_refreshes_at_six_per_target(self):
        combat = Combat({"effective_hit": 1})
        for i in range(8):
            combat.cast(4, 2.5 * i, ("boss", "add") if i < 7 else ("boss",))
        self.assertEqual(combat.corruption.get(17.5), 8)
        for key, expiration in (("boss", 21.5), ("add", 19)):
            aura = combat.target(key, 17.5).auras
            self.assertEqual(aura.get("erosion", expiration - .01), 6)
            self.assertEqual(aura.get("erosion", expiration), 0)


if __name__ == "__main__":
    unittest.main()
