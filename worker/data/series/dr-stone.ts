import type { SeriesDef } from '../../lib/match'

// Broad prompt: any valid character counts; the more obscure, the rarer the tier.
export default {
  series: "Dr. Stone",
  prompts: [
    {
      id: "dr-stone-characters",
      text: "Name a Dr. Stone character",
      answers: [
        [1, "Senku Ishigami", "Senku"],
        [1, "Taiju Oki", "Taiju"],
        [1, "Yuzuriha Ogawa", "Yuzuriha"],
        [1, "Tsukasa Shishio", "Tsukasa"],
        [2, "Chrome"],
        [2, "Kohaku"],
        [2, "Gen Asagiri", "Gen"],
        [2, "Ryusui Nanami", "Ryusui"],
        [2, "Kaseki"],
        [2, "Suika"],
        [2, "Ruri"],
        [2, "Magma"],
        [2, "Ginro"],
        [2, "Kinro"],
        [2, "Xeno"],
        [2, "Stanley Snyder", "Stanley"],
        [3, "Hyoga"],
        [3, "Ukyo Saionji", "Ukyo"],
        [3, "Nikki"],
        [3, "Yo"],
        [3, "Kirisame"],
        [3, "Francois"],
        [3, "Byakuya Ishigami", "Byakuya"],
        [3, "Lillian Weinberg", "Lillian"],
        [3, "Amaryllis"],
        [3, "Mozu"],
        [3, "Joel"],
        [3, "Carlos"],
        [3, "Moz"],
      ],
    },
  ],
} satisfies SeriesDef
