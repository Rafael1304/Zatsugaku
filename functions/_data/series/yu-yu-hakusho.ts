import type { SeriesDef } from '../../_lib/match'

export default {
  series: 'Yu Yu Hakusho',
  prompts: [
    {
      id: 'yyh-demons',
      text: 'Name a Yu Yu Hakusho character who is a demon',
      answers: [
        [1, 'Hiei'],
        [1, 'Kurama', 'Youko Kurama', 'Yoko Kurama', 'Shuichi Minamino'],
        [2, 'Toguro', 'Younger Toguro'],
        [2, 'Yusuke Urameshi', 'Yusuke'],
        [3, 'Karasu'],
        [3, 'Jin', 'Jin the Wind Master'],
        [3, 'Chu'],
        [3, 'Rinku'],
        [3, 'Touya'],
        [3, 'Suzuki'],
        [3, 'Mukuro'],
        [3, 'Yomi'],
        [3, 'Raizen'],
        [3, 'Bui'],
        [4, 'Shishiwakamaru'],
        [4, 'Gouki'],
        [4, 'Zeru'],
        [4, 'Rando'],
      ],
    },
    {
      id: 'yyh-attacks',
      text: 'Name a Spirit Detective attack or technique',
      answers: [
        [1, 'Spirit Gun', 'Rei Gun', 'Reigun'],
        [2, 'Rose Whip', 'Whip of Roses'],
        [2, 'Spirit Sword', 'Rei Ken'],
        [2, 'Dragon of the Darkness Flame', 'Kokuryuha', 'Black Dragon Wave'],
        [3, 'Spirit Wave', 'Rei Ha'],
        [3, 'Spirit Shotgun', 'Shotgun', 'Rei Gan'],
        [3, 'Sword of the Darkness Flame', 'Darkness Flame Sword'],
        [4, 'Jagan', 'Evil Eye', 'Jagan Eye'],
        [4, 'Spirit Gun Shotgun'],
        [4, 'Rose Whip Lash'],
      ],
    },
  ],
} satisfies SeriesDef
