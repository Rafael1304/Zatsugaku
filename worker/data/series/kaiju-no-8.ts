import type { SeriesDef } from '../../lib/match'

// Broad prompt: any valid character counts; the more obscure, the rarer the tier.
export default {
  series: "Kaiju No. 8",
  prompts: [
    {
      id: "kaiju-no-8-characters",
      text: "Name a Kaiju No. 8 character",
      answers: [
        [1, "Kafka Hibino", "Kafka", "Kaiju No 8", "Kaiju Number 8"],
        [1, "Reno Ichikawa", "Reno"],
        [1, "Mina Ashiro", "Mina"],
        [1, "Kikoru Shinomiya", "Kikoru"],
        [2, "Soshiro Hoshina", "Hoshina"],
        [2, "Isao Shinomiya", "Isao"],
        [2, "Haruichi Izumo", "Izumo"],
        [2, "Gen Narumi", "Narumi"],
        [2, "Kaiju No 9", "Number 9"],
        [2, "Kaiju No 10", "Number 10"],
      ],
    },
  ],
} satisfies SeriesDef
