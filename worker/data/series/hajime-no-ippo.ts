import type { SeriesDef } from '../../lib/match'

// Broad prompt: any valid character counts; the more obscure, the rarer the tier.
export default {
  series: "Hajime no Ippo",
  prompts: [
    {
      id: "hajime-no-ippo-characters",
      text: "Name a Hajime no Ippo character",
      answers: [
        [1, "Ippo Makunouchi", "Ippo"],
        [1, "Mamoru Takamura", "Takamura"],
        [1, "Genji Kamogawa", "Kamogawa"],
        [1, "Masaru Aoki", "Aoki"],
        [1, "Tatsuya Kimura", "Kimura"],
        [2, "Ichiro Miyata", "Miyata"],
        [2, "Ryo Mashiba", "Mashiba"],
        [2, "Takeshi Sendo", "Sendo"],
        [2, "Eiji Date", "Date"],
        [2, "Kumi Mashiba", "Kumi"],
        [2, "Manabu Itagaki", "Itagaki"],
        [2, "Jason Ozuma", "Ozuma"],
        [3, "Kaneda"],
        [3, "Volg Zangief", "Zangief"],
        [3, "Ryuhei Sawamura", "Sawamura"],
        [3, "Bryan Hawk", "Hawk"],
        [3, "Kazuki Sanada", "Sanada"],
        [3, "Yoshio Nekota", "Nekota"],
        [3, "Ryuichi Hayami", "Hayami"],
        [4, "Umezawa Hiroshi", "Umezawa"],
        [4, "Ippo's Mother", "Hiroko Makunouchi"],
      ],
    },
  ],
} satisfies SeriesDef
