import type { SeriesDef } from '../../lib/match'

// Broad prompt: any valid character counts; the more obscure, the rarer the tier.
export default {
  series: "Dragon Quest: The Adventure of Dai",
  prompts: [
    {
      id: "dragon-quest-dai-characters",
      text: "Name a Dragon Quest: The Adventure of Dai character",
      answers: [
        [1, "Dai"],
        [1, "Popp"],
        [1, "Maam"],
        [1, "Hadlar", "Hadler"],
        [1, "Baran"],
        [2, "Soara"],
        [2, "Flazzard", "Frazzard"],
        [2, "Crocodine"],
        [2, "Hyunckel"],
        [2, "Zaboera"],
        [2, "Killvern", "Kill Vearn", "Vearn"],
        [2, "Mistoburn", "Mist Bern"],
        [2, "Leona"],
        [2, "Avan"],
        [2, "Matoriv"],
        [2, "Gome-chan", "Gome"],
        [3, "Brass"],
        [3, "Chiu"],
        [3, "Hym"],
      ],
    },
  ],
} satisfies SeriesDef
