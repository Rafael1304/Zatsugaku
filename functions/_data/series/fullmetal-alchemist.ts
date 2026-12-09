import type { SeriesDef } from '../../_lib/match'

export default {
  series: 'Fullmetal Alchemist',
  prompts: [
    {
      id: 'fma-statealchemists',
      text: 'Name a State Alchemist',
      answers: [
        [1, 'Edward Elric', 'Ed', 'Edward', 'Fullmetal Alchemist'],
        [1, 'Roy Mustang', 'Mustang', 'Flame Alchemist'],
        [2, 'Alex Louis Armstrong', 'Armstrong', 'Alex Armstrong'],
        [2, 'Shou Tucker', 'Tucker', 'Sewing Life Alchemist'],
        [3, 'Solf J Kimblee', 'Kimblee', 'Zolf Kimblee', 'Crimson Alchemist'],
        [3, 'Tim Marcoh', 'Marcoh', 'Crystal Alchemist'],
        [4, 'Basque Grand', 'Iron Blood Alchemist'],
        [5, 'Isaac McDougal', 'Freezing Alchemist'],
        [5, 'Berthold Hawkeye'],
      ],
    },
    {
      id: 'fma-places',
      text: 'Name a place in the world of Fullmetal Alchemist',
      answers: [
        [1, 'Amestris'],
        [1, 'Xing'],
        [1, 'Resembool'],
        [2, 'Central City', 'Central'],
        [2, 'Ishval', 'Ishbal'],
        [2, 'Liore'],
        [2, 'Fort Briggs', 'Briggs'],
        [3, 'Creta'],
        [3, 'Drachma'],
        [3, 'Aerugo'],
        [3, 'Xerxes'],
        [3, 'Rush Valley'],
        [3, 'East City'],
        [4, 'Youswell'],
        [4, 'Dublith'],
        [4, 'North City'],
        [4, 'South City'],
      ],
    },
  ],
} satisfies SeriesDef
