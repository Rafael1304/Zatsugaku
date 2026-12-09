import type { SeriesDef } from '../../lib/match'

// Broad prompt: any valid character counts; the more obscure, the rarer the tier.
export default {
  series: "Dandadan",
  prompts: [
    {
      id: "dandadan-characters",
      text: "Name a Dandadan character",
      answers: [
        [1, "Momo Ayase", "Momo"],
        [1, "Ken Takakura", "Okarun", "Ken"],
        [1, "Turbo Granny", "Seiko Ayase", "Seiko"],
        [2, "Aira Shiratori", "Aira"],
        [2, "Jiji"],
        [2, "Vamola"],
        [2, "Serpo"],
        [2, "Kinta Sakata", "Kinta"],
        [2, "Rokuro"],
        [2, "Flatwoods Monster", "Flatwoods"],
        [2, "Evil Eye"],
        [3, "Acrobatic Silky", "Silky"],
        [3, "Acrobatic"],
        [3, "Dover Demon", "Dover"],
        [3, "Sadako"],
      ],
    },
  ],
} satisfies SeriesDef
