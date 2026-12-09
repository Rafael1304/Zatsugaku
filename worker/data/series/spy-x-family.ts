import type { SeriesDef } from '../../lib/match'

// Broad prompt: any valid character counts; the more obscure, the rarer the tier.
export default {
  series: "Spy x Family",
  prompts: [
    {
      id: "spy-x-family-characters",
      text: "Name a Spy x Family character",
      answers: [
        [1, "Anya Forger", "Anya"],
        [1, "Loid Forger", "Loid", "Twilight"],
        [1, "Yor Forger", "Yor", "Thorn Princess"],
        [1, "Bond Forger", "Bond"],
        [2, "Franky"],
        [2, "Sylvia Sherwood", "Sylvia", "Handler"],
        [2, "Yuri Briar", "Yuri"],
        [2, "Damian Desmond", "Damian"],
        [2, "Becky Blackbell", "Becky"],
        [2, "Fiona Frost", "Fiona", "Nightfall"],
        [2, "Henry Henderson", "Henderson"],
        [3, "Donovan Desmond", "Donovan"],
        [3, "Millie"],
        [3, "Sharon"],
        [3, "Camilla"],
        [3, "Daybreak"],
        [3, "Dominic"],
        [3, "Emile Elman", "Emile"],
        [3, "Ewen Egeburg", "Ewen"],
        [3, "Martha"],
        [3, "Bill Watkins", "Watkins"],
      ],
    },
  ],
} satisfies SeriesDef
