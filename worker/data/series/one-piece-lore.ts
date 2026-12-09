import type { SeriesDef } from '../../lib/match'

export default {
  series: "One Piece",
  prompts: [
    {
      id: "op-straw-hats",
      text: "Name a member of the Straw Hat Pirates",
      answers: [
        [1, "Monkey D. Luffy", "Luffy", "Monkey D Luffy"],
        [1, "Roronoa Zoro", "Zoro"],
        [1, "Nami"],
        [2, "Usopp", "Sogeking"],
        [2, "Sanji", "Black Leg Sanji"],
        [2, "Tony Tony Chopper", "Chopper"],
        [2, "Nico Robin", "Robin"],
        [3, "Franky", "Cutty Flam"],
        [3, "Brook", "Soul King"],
        [3, "Jinbe", "Jimbei"],
      ],
    },
  ],
} satisfies SeriesDef
