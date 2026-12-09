import type { SeriesDef } from '../../lib/match'

// Broad prompt: any valid character counts; the more obscure, the rarer the tier.
export default {
  series: "The Promised Neverland",
  prompts: [
    {
      id: "promised-neverland-characters",
      text: "Name a Promised Neverland character",
      answers: [
        [1, "Emma"],
        [1, "Norman"],
        [1, "Ray"],
        [1, "Isabella", "Mama"],
        [2, "Krone", "Sister Krone"],
        [2, "Don"],
        [2, "Gilda"],
        [2, "Anna"],
        [2, "Thoma"],
        [2, "Lannion"],
        [2, "Phil"],
        [2, "Conny"],
        [2, "Nat"],
        [2, "Zack"],
        [2, "Barbara"],
        [3, "Mujika"],
        [3, "Sonju"],
        [3, "Yuugo", "Yugo"],
        [3, "Lucas"],
        [3, "Ayshe"],
        [3, "Lord Bayon", "Bayon"],
        [3, "Peter Ratri", "Ratri"],
        [3, "Violet"],
        [3, "Jin"],
        [3, "Leslie"],
        [3, "Sandy"],
        [3, "Oliver"],
        [3, "Cislo"],
        [3, "Vincent"],
        [3, "Leuvis"],
      ],
    },
  ],
} satisfies SeriesDef
