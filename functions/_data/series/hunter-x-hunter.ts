import type { SeriesDef } from '../../_lib/match'

export default {
  series: 'Hunter x Hunter',
  prompts: [
    {
      id: 'hxh-troupe',
      text: 'Name a member of the Phantom Troupe',
      answers: [
        [1, 'Chrollo Lucilfer', 'Chrollo', 'Kuroro Lucilfer', 'Kuroro'],
        [1, 'Hisoka', 'Hisoka Morow'],
        [2, 'Feitan'],
        [2, 'Phinks'],
        [2, 'Machi'],
        [2, 'Nobunaga', 'Nobunaga Hazama'],
        [2, 'Uvogin', 'Ubogin'],
        [3, 'Franklin'],
        [3, 'Shalnark'],
        [3, 'Shizuku'],
        [3, 'Pakunoda', 'Pakunoda Pakunoda'],
        [4, 'Bonolenov'],
        [4, 'Kortopi'],
        [4, 'Kalluto', 'Kalluto Zoldyck'],
      ],
    },
    {
      id: 'hxh-chimeraants',
      text: 'Name a Chimera Ant',
      answers: [
        [1, 'Meruem', 'King Meruem', 'The King'],
        [1, 'Neferpitou', 'Pitou'],
        [2, 'Shaiapouf', 'Pouf'],
        [2, 'Menthuthuyoupi', 'Youpi'],
        [3, 'Cheetu'],
        [3, 'Rammot'],
        [3, 'Welfin'],
        [3, 'Colt'],
        [3, 'Pike'],
        [4, 'Bloster'],
        [4, 'Ikalgo'],
        [4, 'Zazan'],
        [4, 'Leol'],
      ],
    },
  ],
} satisfies SeriesDef
