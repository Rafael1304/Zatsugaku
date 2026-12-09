import type { SeriesDef } from '../../_lib/match'

export default {
  series: 'Toriko',
  prompts: [
    {
      id: 'toriko-characters',
      text: 'Name a Toriko character',
      answers: [
        [1, 'Toriko'],
        [1, 'Komatsu'],
        [2, 'Coco'],
        [2, 'Sunny'],
        [2, 'Zebra'],
        [3, 'Rin'],
        [3, 'Setsuno', 'Setsuna'],
        [3, 'Tommyrod'],
        [3, 'Starjun'],
        [3, 'Ichiryu'],
        [3, 'Mansam'],
        [4, 'Midora'],
        [4, 'Grinpatch', 'Chef Grinpatch'],
        [4, 'Teppei'],
        [4, 'Joa'],
        [4, 'Acacia'],
        [4, 'Terry Cloth', 'Terry'],
        [4, 'Cherry'],
        [4, 'Jirou', 'Jiro'],
      ],
    },
  ],
} satisfies SeriesDef
