import type { SeriesDef } from '../../lib/match'

// Broad prompt: any valid character counts; the more obscure, the rarer the tier.
export default {
  series: "Sakamoto Days",
  prompts: [
    {
      id: "sakamoto-days-characters",
      text: "Name a Sakamoto Days character",
      answers: [
        [1, "Taro Sakamoto", "Sakamoto", "Taro"],
        [1, "Shin Asakura", "Shin"],
        [1, "Lu Xiaotang", "Lu"],
        [2, "Aoi Sakamoto", "Aoi"],
        [2, "Hana Sakamoto", "Hana"],
        [2, "Heisuke Mashimo", "Mashimo"],
        [2, "Nagumo"],
        [2, "Osaragi"],
        [2, "Slur"],
        [2, "Gaku Kashima", "Gaku"],
      ],
    },
  ],
} satisfies SeriesDef
