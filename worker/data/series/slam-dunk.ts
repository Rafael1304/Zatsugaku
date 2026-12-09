import type { SeriesDef } from '../../lib/match'

// Broad prompt: any valid character counts; the more obscure, the rarer the tier.
export default {
  series: "Slam Dunk",
  prompts: [
    {
      id: "slam-dunk-characters",
      text: "Name a Slam Dunk character",
      answers: [
        [1, "Hanamichi Sakuragi", "Sakuragi"],
        [1, "Kaede Rukawa", "Rukawa"],
        [1, "Takenori Akagi", "Akagi"],
        [1, "Hisashi Mitsui", "Mitsui"],
        [1, "Ryota Miyagi", "Miyagi"],
        [2, "Haruko Akagi", "Haruko"],
        [2, "Kiminobu Kogure", "Kogure"],
        [2, "Anzai"],
        [2, "Yohei Mito", "Mito"],
        [2, "Kenji Fujima", "Fujima"],
        [2, "Akira Sendoh", "Sendoh"],
        [2, "Nobunaga Kiyota", "Kiyota"],
        [2, "Shinichi Maki", "Maki"],
        [3, "Soichiro Jin", "Jin"],
        [3, "Hikoichi Aida", "Hikoichi"],
        [3, "Ayako"],
        [3, "Eiji Sawakita", "Sawakita"],
        [3, "Hanagata Toru", "Hanagata"],
        [3, "Jun Uozumi", "Uozumi"],
        [3, "Kicchou Fukuda", "Fukuda"],
        [3, "Hiroaki Koshino", "Koshino"],
        [3, "Ikegami"],
        [4, "Uekusa"],
        [4, "Noma"],
        [4, "Takamiya"],
        [4, "Okusu"],
        [4, "Yasuda"],
        [4, "Kakuta"],
        [4, "Ishii"],
        [4, "Kuwata Tomoya", "Kuwata"],
      ],
    },
  ],
} satisfies SeriesDef
