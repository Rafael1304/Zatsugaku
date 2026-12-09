import type { SeriesDef } from '../../_lib/match'

export default {
  series: 'Soul Eater',
  prompts: [
    {
      id: 'se-weapons',
      text: 'Name a weapon from Soul Eater (human weapons count)',
      answers: [
        [1, 'Soul Eater Evans', 'Soul Eater', 'Soul'],
        [1, 'Tsubaki Nakatsukasa', 'Tsubaki'],
        [2, 'Liz Thompson', 'Liz'],
        [2, 'Patti Thompson', 'Patti'],
        [2, 'Ragnarok'],
        [2, 'Spirit Albarn', 'Spirit'],
        [3, 'Excalibur'],
        [3, 'Marie Mjolnir', 'Marie'],
        [3, 'Giriko'],
        [4, 'Fire', 'Thunder'],
        [4, 'Kilik Lunge'],
      ],
    },
    {
      id: 'se-villains',
      text: 'Name a witch, kishin or main villain from Soul Eater',
      answers: [
        [1, 'Asura'],
        [1, 'Medusa'],
        [1, 'Arachne'],
        [2, 'Eruka Frog', 'Eruka'],
        [2, 'Crona'],
        [3, 'Mabaa'],
        [3, 'Mizune'],
        [3, 'Free'],
        [3, 'Mosquito'],
        [4, 'Noah'],
        [4, 'Justin Law', 'Justin'],
        [4, 'Medusa Gorgon'],
      ],
    },
  ],
} satisfies SeriesDef
