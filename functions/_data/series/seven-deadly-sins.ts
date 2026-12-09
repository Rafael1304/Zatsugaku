import type { SeriesDef } from '../../_lib/match'

export default {
  series: 'Seven Deadly Sins',
  prompts: [
    {
      id: 'sds-characters',
      text: 'Name a Seven Deadly Sins character',
      answers: [
        [1, 'Meliodas'],
        [1, 'Elizabeth Liones', 'Elizabeth'],
        [1, 'Ban'],
        [1, 'Diane'],
        [1, 'King', 'Harlequin', 'Harlequin King'],
        [1, 'Escanor'],
        [1, 'Hawk'],
        [2, 'Gowther'],
        [2, 'Merlin'],
        [3, 'Hendrickson'],
        [3, 'Dreyfus'],
        [3, 'Gilthunder'],
        [3, 'Howzer'],
        [3, 'Griamore'],
        [3, 'Jericho'],
        [3, 'Margaret Liones', 'Margaret'],
        [4, 'Ludociel'],
        [4, 'Veronica Liones', 'Veronica'],
        [4, 'Zeldris'],
        [4, 'Estarossa'],
      ],
    },
    {
      id: 'sds-commandments',
      text: 'Name a member of the Ten Commandments',
      answers: [
        [1, 'Estarossa'],
        [2, 'Zeldris'],
        [3, 'Galand'],
        [3, 'Melascula'],
        [3, 'Monspeet'],
        [3, 'Derieri'],
        [4, 'Drole'],
        [4, 'Gloxinia'],
        [4, 'Fraudrin'],
        [4, 'Meliodas', 'Meliodas Demon King'],
      ],
    },
  ],
} satisfies SeriesDef
