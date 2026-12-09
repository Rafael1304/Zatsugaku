import type { SeriesDef } from '../../_lib/match'

export default {
  series: 'Black Clover',
  prompts: [
    {
      id: 'bc-blackbulls',
      text: 'Name a member of the Black Bulls',
      answers: [
        [1, 'Asta'],
        [1, 'Yami Sukehiro', 'Yami'],
        [1, 'Noelle Silva', 'Noelle'],
        [2, 'Luck Voltia', 'Luck'],
        [2, 'Magna Swing', 'Magna'],
        [2, 'Finral Roulacase', 'Finral'],
        [2, 'Charmy Pappitson', 'Charmy'],
        [3, 'Vanessa Enoteca', 'Vanessa'],
        [3, 'Gauche Adlai', 'Gauche'],
        [3, 'Grey'],
        [3, 'Gordon Agrippa', 'Gordon'],
        [3, 'Zora Ideale', 'Zora'],
        [3, 'Secre Swallowtail', 'Secre'],
        [3, 'Nacht Faust', 'Nacht'],
        [4, 'Henry Legolant', 'Henry'],
      ],
    },
    {
      id: 'bc-squads',
      text: 'Name one of the Magic Knight squads',
      answers: [
        [1, 'Black Bulls', 'Black Bull'],
        [1, 'Golden Dawn'],
        [2, 'Crimson Lion Kings', 'Crimson Lion', 'Crimson Lions'],
        [2, 'Blue Rose Knights', 'Blue Rose'],
        [3, 'Silver Eagles', 'Silver Eagle'],
        [3, 'Purple Orcas', 'Purple Orca'],
        [3, 'Coral Peacocks', 'Coral Peacock'],
        [4, 'Green Mantis', 'Green Mantises'],
        [4, 'Aqua Deer', 'Aqua Deers'],
      ],
    },
  ],
} satisfies SeriesDef
