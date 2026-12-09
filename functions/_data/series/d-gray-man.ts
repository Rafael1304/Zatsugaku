import type { SeriesDef } from '../../_lib/match'

export default {
  series: 'D.Gray-man',
  prompts: [
    {
      id: 'dgm-blackorder',
      text: 'Name a member of the Black Order',
      answers: [
        [1, 'Allen Walker', 'Allen'],
        [1, 'Lenalee Lee', 'Lenalee'],
        [1, 'Yu Kanda', 'Kanda', 'Kanda Yu'],
        [2, 'Lavi'],
        [2, 'Komui Lee', 'Komui'],
        [3, 'Miranda Lotto', 'Miranda'],
        [3, 'Arystar Krory', 'Krory', 'Krory III'],
        [3, 'Cross Marian', 'General Cross', 'Marian Cross'],
        [3, 'Bookman'],
        [4, 'Noise Marie', 'Marie'],
        [4, 'Daisya Barry', 'Daisya'],
        [4, 'Froi Tiedoll', 'Tiedoll', 'General Tiedoll'],
        [4, 'Klaud Nine', 'Klaud'],
        [4, 'Howard Link', 'Link'],
        [4, 'Johnny Gill', 'Johnny'],
        [4, 'Reever Wenhamb', 'Reever'],
        [4, 'Jerry'],
        [5, 'Toma'],
        [5, 'Chaoji Han', 'Chaoji'],
      ],
    },
    {
      id: 'dgm-noah',
      text: 'Name a member of the Noah Family',
      answers: [
        [1, 'Tyki Mikk', 'Tyki'],
        [1, 'Road Kamelot', 'Road', 'Rhode'],
        [1, 'Millennium Earl', 'The Millennium Earl', 'Earl'],
        [2, 'Jasdero', 'Jasdevi'],
        [2, 'Devit'],
        [3, 'Lulubell'],
        [3, 'Sheryl Kamelot', 'Sheryl'],
        [3, 'Skin Boliik', 'Skin'],
        [3, 'Wisely Kamelot', 'Wisely'],
        [4, 'Fiddler'],
      ],
    },
  ],
} satisfies SeriesDef
