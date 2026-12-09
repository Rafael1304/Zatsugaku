import type { SeriesDef } from '../../lib/match'

// Broad prompt: any valid character counts; the more obscure, the rarer the tier.
export default {
  series: "Mob Psycho 100",
  prompts: [
    {
      id: "mob-psycho-100-characters",
      text: "Name a Mob Psycho 100 character",
      answers: [
        [1, "Shigeo Kageyama", "Mob"],
        [1, "Reigen Arataka", "Reigen"],
        [1, "Dimple"],
        [1, "Ritsu Kageyama", "Ritsu"],
        [2, "Teruki Hanazawa", "Teruki"],
        [2, "Tome Kurata", "Tome"],
        [2, "Tsubomi Takane", "Tsubomi"],
        [2, "Serizawa"],
        [2, "Touichirou Suzuki", "Suzuki"],
        [2, "Koyama"],
        [2, "Sho Suzuki", "Sho"],
        [2, "Mogami Keiji", "Mogami"],
        [3, "Toshiki Minegishi", "Minegishi"],
        [3, "Hatori"],
        [3, "Shimazaki"],
        [3, "Matsuo"],
        [3, "Onigawara"],
        [3, "Musashi"],
        [3, "Mezato"],
        [3, "Ichi Mezato", "Ichi"],
      ],
    },
  ],
} satisfies SeriesDef
