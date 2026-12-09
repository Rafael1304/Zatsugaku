import type { SeriesDef } from '../_lib/match'

// Each series file default-exports a SeriesDef. Add new files here.
import naruto from './series/naruto'
import onepiece from './series/one-piece'
import bleach from './series/bleach'
import dragonball from './series/dragon-ball'
import hxh from './series/hunter-x-hunter'
import jjk from './series/jujutsu-kaisen'
import mha from './series/my-hero-academia'
import demonslayer from './series/demon-slayer'
import blackclover from './series/black-clover'
import fma from './series/fullmetal-alchemist'
import yyh from './series/yu-yu-hakusho'
import souleater from './series/soul-eater'
import dgrayman from './series/d-gray-man'
import blueexorcist from './series/blue-exorcist'
import fireforce from './series/fire-force'
import gintama from './series/gintama'
import kenshin from './series/rurouni-kenshin'
import toriko from './series/toriko'
import sds from './series/seven-deadly-sins'
import reborn from './series/katekyo-hitman-reborn'
import mix from './series/shounen-mix'

export const SERIES: SeriesDef[] = [
  naruto, onepiece, bleach, dragonball, hxh, jjk, mha, demonslayer, blackclover, fma,
  yyh, souleater, dgrayman, blueexorcist, fireforce, gintama, kenshin, toriko, sds, reborn,
  mix,
]

export interface BankPrompt {
  id: string
  series: string
  text: string
  def: import('../_lib/match').PromptDef
}

export const BANK: BankPrompt[] = SERIES.flatMap((s) =>
  s.prompts.map((p) => ({ id: p.id, series: s.series, text: p.text, def: p })),
)
