import type { SeriesDef } from '../../lib/match'

// Broad prompt: any valid character counts; the more obscure, the rarer the tier.
export default {
  series: "Mashle: Magic and Muscles",
  prompts: [
    {
      id: "mashle-characters",
      text: "Name a Mashle: Magic and Muscles character",
      answers: [
        [1, "Mash Burnedead", "Mash"],
        [1, "Finn Ames", "Finn"],
        [1, "Lance Crown", "Lance"],
        [2, "Dot Barrett", "Dot"],
        [2, "Lemon Irvine", "Lemon"],
        [2, "Rayne Ames", "Rayne"],
        [2, "Abel Walker", "Abel"],
        [2, "Margarette Macaron", "Margarette"],
        [2, "Wahlberg Baigan", "Wahlberg"],
        [2, "Innocent Zero", "Zero"],
        [3, "Orter Madl", "Orter"],
        [3, "Domina Dwarf", "Dwarf"],
        [3, "Regro Burnedead", "Regro"],
        [3, "Ryoh Grantz", "Grantz"],
        [3, "Cell War"],
      ],
    },
  ],
} satisfies SeriesDef
