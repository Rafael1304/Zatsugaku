import type { SeriesDef } from '../../_lib/match'

export default {
  series: 'Demon Slayer',
  prompts: [
    {
      id: 'ds-hashira',
      text: 'Name a Hashira (current or former)',
      answers: [
        [1, 'Giyu Tomioka', 'Giyu'],
        [1, 'Shinobu Kocho', 'Shinobu'],
        [1, 'Kyojuro Rengoku', 'Rengoku'],
        [1, 'Tengen Uzui', 'Tengen'],
        [1, 'Mitsuri Kanroji', 'Mitsuri'],
        [1, 'Muichiro Tokito', 'Muichiro'],
        [2, 'Sanemi Shinazugawa', 'Sanemi'],
        [2, 'Gyomei Himejima', 'Gyomei'],
        [2, 'Obanai Iguro', 'Obanai'],
        [3, 'Kanae Kocho', 'Kanae'],
        [4, 'Sakonji Urokodaki', 'Urokodaki'],
        [4, 'Shinjuro Rengoku', 'Shinjuro'],
        [5, 'Jigoro Kuwajima', 'Jigoro'],
      ],
    },
    {
      id: 'ds-kizuki',
      text: 'Name one of the Twelve Kizuki (Upper or Lower Moon)',
      answers: [
        [1, 'Akaza'],
        [1, 'Doma', 'Douma'],
        [1, 'Kokushibo'],
        [1, 'Daki'],
        [1, 'Gyutaro'],
        [2, 'Rui'],
        [2, 'Enmu'],
        [2, 'Hantengu'],
        [3, 'Gyokko'],
        [3, 'Kyogai'],
        [3, 'Nakime'],
        [4, 'Wakuraba'],
        [4, 'Rokuro'],
        [4, 'Mukago'],
      ],
    },
  ],
} satisfies SeriesDef
