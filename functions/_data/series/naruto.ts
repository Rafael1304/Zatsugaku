import type { SeriesDef } from '../../_lib/match'

// Answer tuples: [tier, canonical name, ...aliases]. Tier 1 = most obvious ... 5 = deepest cut.
export default {
  series: 'Naruto',
  prompts: [
    {
      id: 'naruto-akatsuki',
      text: 'Name a member of the Akatsuki',
      answers: [
        [1, 'Itachi Uchiha', 'Itachi'],
        [2, 'Pain', 'Pein', 'Nagato'],
        [2, 'Deidara'],
        [2, 'Kisame Hoshigaki', 'Kisame'],
        [2, 'Obito Uchiha', 'Obito', 'Tobi'],
        [2, 'Madara Uchiha', 'Madara'],
        [3, 'Sasori'],
        [3, 'Hidan'],
        [3, 'Kakuzu'],
        [3, 'Konan'],
        [3, 'Zetsu', 'Black Zetsu', 'White Zetsu'],
        [3, 'Orochimaru'],
        [4, 'Kabuto Yakushi', 'Kabuto'],
        [5, 'Yahiko'],
      ],
    },
    {
      id: 'naruto-sharingan',
      text: 'Name a character who has awakened the Sharingan',
      answers: [
        [1, 'Sasuke Uchiha', 'Sasuke'],
        [1, 'Itachi Uchiha', 'Itachi'],
        [1, 'Kakashi Hatake', 'Kakashi'],
        [2, 'Obito Uchiha', 'Obito', 'Tobi'],
        [2, 'Madara Uchiha', 'Madara'],
        [3, 'Shisui Uchiha', 'Shisui'],
        [3, 'Sarada Uchiha', 'Sarada'],
        [4, 'Fugaku Uchiha', 'Fugaku'],
        [4, 'Izuna Uchiha', 'Izuna'],
        [4, 'Danzo Shimura', 'Danzo'],
        [5, 'Indra Otsutsuki', 'Indra'],
      ],
    },
  ],
} satisfies SeriesDef
