import type { SeriesDef } from '../../_lib/match'

export default {
  series: 'Fire Force',
  prompts: [
    {
      id: 'ff-company8',
      text: 'Name a member of Special Fire Force Company 8',
      answers: [
        [1, 'Shinra Kusakabe', 'Shinra'],
        [1, 'Arthur Boyle', 'Arthur'],
        [2, 'Maki Oze', 'Maki'],
        [2, 'Iris'],
        [2, 'Tamaki Kotatsu', 'Tamaki'],
        [2, 'Akitaru Obi', 'Obi'],
        [3, 'Takehisa Hinawa', 'Hinawa'],
        [3, 'Vulcan Joseph', 'Vulcan'],
        [4, 'Hibana'],
      ],
    },
    {
      id: 'ff-notcompany8',
      text: 'Name a Fire Force character who is NOT in Company 8',
      answers: [
        [1, 'Sho Kusakabe', 'Sho'],
        [1, 'Benimaru Shinmon', 'Shinmon'],
        [2, 'Joker'],
        [2, 'Princess Hibana', 'Hibana'],
        [3, 'Haumea'],
        [3, 'Rekka Hoshimiya', 'Rekka'],
        [4, 'Burns', 'Captain Burns'],
        [4, 'Charon'],
        [4, 'Inca'],
      ],
    },
  ],
} satisfies SeriesDef
