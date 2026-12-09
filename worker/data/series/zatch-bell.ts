import type { SeriesDef } from '../../lib/match'

// Broad prompt: any valid character counts; the more obscure, the rarer the tier.
export default {
  series: "Zatch Bell!",
  prompts: [
    {
      id: "zatch-bell-characters",
      text: "Name a Zatch Bell! character",
      answers: [
        [1, "Zatch Bell", "Zatch", "Gash Bell", "Gash"],
        [1, "Kiyo Takamine", "Kiyo"],
        [2, "Tia"],
        [2, "Megumi Oumi", "Megumi"],
        [2, "Folgore"],
        [2, "Parco Folgore", "Parco"],
        [2, "Kolulu"],
        [2, "Sherry"],
        [2, "Naomi"],
        [2, "Li-en", "Lien"],
        [2, "Wonrei"],
        [2, "Kafk Sunbeam", "Kafk"],
        [2, "Dufaux"],
        [3, "Zeno"],
        [3, "Rops"],
        [3, "Zofis"],
        [3, "Ponygon"],
        [3, "Gustav"],
        [3, "Faudo", "Fango"],
        [3, "Riya"],
        [3, "Nuboro"],
        [4, "Cherish"],
        [4, "Dr Riddles", "Riddles"],
        [4, "Gofure"],
        [4, "Reycom"],
        [4, "Vino"],
        [4, "Zeon"],
      ],
    },
  ],
} satisfies SeriesDef
