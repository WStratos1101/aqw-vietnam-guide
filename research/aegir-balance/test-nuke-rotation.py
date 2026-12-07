import json
import unittest

from nuke_rotation import Rotation, measure, run_rotation
from simulate import CFG, ROOT, Combat


class AutoRotationTest(unittest.TestCase):
    def setUp(self):
        self.rotations = json.loads((ROOT / "nuke-rotation.json").read_text())["rotations"]
        self.scenario = CFG["scenarios"]["reference"]

    def test_automatic_start_and_window_consistency(self):
        for export in self.rotations.values():
            policy = Rotation(**export["policy"])
            early = run_rotation(15, policy, self.scenario)
            late = run_rotation(120, policy, self.scenario)
            first = early.rows[0]
            self.assertEqual((first["cast"], first["skill"]), (0., 1))
            self.assertEqual((first["humanity_before"], first["humanity_after"]), (25, 24))
            self.assertEqual(early.rows, [row for row in late.rows if row["t"] <= 15])
            self.assertEqual(late.rows, export["casts"])
            self.assertEqual(measure(120, late), export["windows"]["120"])

    def test_separate_rotations_maximize_single_hit_and_sustained_damage(self):
        nuke = self.rotations["nuke"]["windows"]["120"]
        dps = self.rotations["dps"]["windows"]["120"]
        first = nuke["finishers"][0]
        self.assertEqual((first["pre"], first["insight"], first["prey"], first["erosion"]), (20, 6, 6, 6))
        self.assertAlmostEqual(first["damage"], 552000)
        self.assertAlmostEqual(first["dot_scheduled"], 18000)
        self.assertGreater(dps["dps"], nuke["dps"])
        self.assertEqual(dps["depleted_casts"], 0)
        self.assertGreater(len(dps["finishers"]), len(nuke["finishers"]))

    def test_missed_manual_actions_can_exhaust_then_recover(self):
        failed = Combat({**self.scenario, "initial_humanity": 1, "effective_hit": 0})
        self.assertTrue(failed.cast(3, 0))
        self.assertFalse(failed.rows[-1]["hit"])
        self.assertEqual(failed.humanity, 0)
        recovery_start = {**self.scenario, "initial_humanity": failed.humanity, "item_ready_at": 6}
        combat = run_rotation(60, Rotation(**self.rotations["dps"]["policy"]), recovery_start)
        recovery = combat.item_uses[0]
        self.assertEqual((recovery["t"], recovery["humanity_before"], recovery["humanity_after"]), (6, 0, 10))
        self.assertEqual(recovery["post"], 0)
        self.assertTrue(any(row["skill"] == 5 and row["t"] > recovery["t"] for row in combat.rows))



if __name__ == "__main__":
    unittest.main()
