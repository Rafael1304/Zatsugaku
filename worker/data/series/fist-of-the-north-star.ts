import type { SeriesDef } from '../../lib/match'

// Broad prompt: any valid character counts; the more obscure, the rarer the tier.
export default {
  series: "Fist of the North Star",
  prompts: [
    {
      id: "fist-of-the-north-star-characters",
      text: "Name a Fist of the North Star character",
      answers: [
        [1, "Kenshiro", "Ken"],
        [1, "Raoh"],
        [1, "Toki"],
        [2, "Jagi"],
        [2, "Rei"],
        [2, "Shin"],
        [2, "Yuria"],
        [2, "Souther"],
        [2, "Fudo"],
        [2, "Mamiya"],
        [2, "Bat"],
        [2, "Lin"],
        [2, "Shu"],
        [2, "Hyo"],
        [2, "Kaioh"],
        [2, "Rihaku"],
        [2, "Ryuken"],
        [2, "Juza"],
        [2, "Uighur"],
        [2, "Falco"],
        [3, "Heart"],
        [3, "Jackal"],
        [3, "Ein"],
        [3, "Han"],
        [3, "Shachi"],
        [3, "Gouzan"],
        [3, "Shura"],
        [4, "Zeed"],
      ],
    },
  ],
} satisfies SeriesDef
