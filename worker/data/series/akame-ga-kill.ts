import type { SeriesDef } from '../../lib/match'

// Broad prompt: any valid character counts; the more obscure, the rarer the tier.
export default {
  series: "Akame ga Kill!",
  prompts: [
    {
      id: "akame-ga-kill-characters",
      text: "Name an Akame ga Kill! character",
      answers: [
        [1, "Tatsumi"],
        [1, "Akame"],
        [1, "Leone"],
        [1, "Mine"],
        [1, "Esdeath"],
        [2, "Bulat"],
        [2, "Lubbock"],
        [2, "Sheele"],
        [2, "Najenda"],
        [2, "Chelsea"],
        [2, "Kurome"],
        [2, "Wave"],
        [2, "Run"],
        [2, "Seryu Ubiquitous", "Seryu"],
        [2, "Koro"],
        [3, "Bols"],
        [3, "Dr Stylish", "Stylish"],
        [3, "Syura"],
        [3, "Susanoo"],
        [3, "Cosmina"],
        [3, "Honest"],
        [3, "Budo"],
        [3, "Ieyasu"],
        [3, "Sayo"],
        [3, "Izou"],
        [3, "Nyau"],
        [3, "Ran"],
        [3, "Daidara"],
        [3, "Zank"],
        [3, "Emperor Makoto", "Makoto"],
      ],
    },
  ],
} satisfies SeriesDef
