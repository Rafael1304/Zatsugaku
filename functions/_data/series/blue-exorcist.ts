import type { SeriesDef } from '../../_lib/match'

export default {
  series: 'Blue Exorcist',
  prompts: [
    {
      id: 'be-exorcists',
      text: 'Name a True Cross Academy student, teacher or exorcist',
      answers: [
        [1, 'Rin Okumura', 'Rin'],
        [1, 'Yukio Okumura', 'Yukio'],
        [2, 'Shiemi Moriyama', 'Shiemi'],
        [2, 'Ryuji Suguro', 'Suguro', 'Bon'],
        [2, 'Renzo Shima', 'Shima'],
        [2, 'Shura Kirigakure', 'Shura'],
        [2, 'Mephisto Pheles', 'Mephisto'],
        [2, 'Shiro Fujimoto', 'Fujimoto'],
        [3, 'Konekomaru Miwa', 'Konekomaru'],
        [3, 'Izumo Kamiki', 'Izumo'],
        [3, 'Arthur Auguste Angel', 'Arthur Angel', 'Arthur'],
        [3, 'Igor Neuhaus', 'Neuhaus'],
        [4, 'Takara Tadashi'],
      ],
    },
    {
      id: 'be-demons',
      text: 'Name a demon from Blue Exorcist',
      answers: [
        [1, 'Satan'],
        [1, 'Mephisto Pheles', 'Mephisto', 'Samael'],
        [2, 'Amaimon'],
        [2, 'Kuro'],
        [3, 'Behemoth'],
        [3, 'Ukobach'],
        [4, 'Astaroth'],
        [4, 'Iblis'],
        [4, 'Egyn'],
        [5, 'Lucifer'],
      ],
    },
  ],
} satisfies SeriesDef
