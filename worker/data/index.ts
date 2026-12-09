import type { SeriesDef, PromptDef } from '../lib/match'

// Each series file default-exports a SeriesDef. Add new files here.
import akameGaKill from './series/akame-ga-kill'
import animeCulture from './series/anime-culture'
import assassinationClassroom from './series/assassination-classroom'
import attackOnTitan from './series/attack-on-titan'
import battleTechniques from './series/battle-techniques'
import blackClover from './series/black-clover'
import bleach from './series/bleach'
import blueExorcist from './series/blue-exorcist'
import blueLock from './series/blue-lock'
import chainsawMan from './series/chainsaw-man'
import dGrayMan from './series/d-gray-man'
import dandadan from './series/dandadan'
import deathNote from './series/death-note'
import demonSlayer from './series/demon-slayer'
import drStone from './series/dr-stone'
import dragonBall from './series/dragon-ball'
import dragonBallLore from './series/dragon-ball-lore'
import dragonQuestDai from './series/dragon-quest-dai'
import fairyTail from './series/fairy-tail'
import fireForce from './series/fire-force'
import fistOfTheNorthStar from './series/fist-of-the-north-star'
import foodWars from './series/food-wars'
import fullmetalAlchemist from './series/fullmetal-alchemist'
import gintama from './series/gintama'
import haikyuu from './series/haikyuu'
import hajimeNoIppo from './series/hajime-no-ippo'
import hunterXHunter from './series/hunter-x-hunter'
import inuyasha from './series/inuyasha'
import jojosBizarreAdventure from './series/jojos-bizarre-adventure'
import jujutsuKaisen from './series/jujutsu-kaisen'
import kaijuNo8 from './series/kaiju-no-8'
import katekyoHitmanReborn from './series/katekyo-hitman-reborn'
import kurokosBasketball from './series/kurokos-basketball'
import magi from './series/magi'
import mashle from './series/mashle'
import mobPsycho100 from './series/mob-psycho-100'
import myHeroAcademia from './series/my-hero-academia'
import naruto from './series/naruto'
import narutoLore from './series/naruto-lore'
import onePiece from './series/one-piece'
import onePieceLore from './series/one-piece-lore'
import promisedNeverland from './series/promised-neverland'
import rurouniKenshin from './series/rurouni-kenshin'
import saintSeiya from './series/saint-seiya'
import sakamotoDays from './series/sakamoto-days'
import sevenDeadlySins from './series/seven-deadly-sins'
import shamanKing from './series/shaman-king'
import shounenArchetypes from './series/shounen-archetypes'
import shounenMix from './series/shounen-mix'
import shounenPowers from './series/shounen-powers'
import slamDunk from './series/slam-dunk'
import soulEater from './series/soul-eater'
import spyXFamily from './series/spy-x-family'
import tokyoRevengers from './series/tokyo-revengers'
import toriko from './series/toriko'
import yuGiOh from './series/yu-gi-oh'
import yuYuHakusho from './series/yu-yu-hakusho'
import zatchBell from './series/zatch-bell'

export const SERIES: SeriesDef[] = [
  akameGaKill, animeCulture, assassinationClassroom, attackOnTitan, battleTechniques, blackClover, bleach, blueExorcist, blueLock, chainsawMan, dGrayMan, dandadan, deathNote, demonSlayer, drStone, dragonBall, dragonBallLore, dragonQuestDai, fairyTail, fireForce, fistOfTheNorthStar, foodWars, fullmetalAlchemist, gintama, haikyuu, hajimeNoIppo, hunterXHunter, inuyasha, jojosBizarreAdventure, jujutsuKaisen, kaijuNo8, katekyoHitmanReborn, kurokosBasketball, magi, mashle, mobPsycho100, myHeroAcademia, naruto, narutoLore, onePiece, onePieceLore, promisedNeverland, rurouniKenshin, saintSeiya, sakamotoDays, sevenDeadlySins, shamanKing, shounenArchetypes, shounenMix, shounenPowers, slamDunk, soulEater, spyXFamily, tokyoRevengers, toriko, yuGiOh, yuYuHakusho, zatchBell,
]

/**
 * Daily balance: every day mixes the three kinds so it doesn't turn into seven "name a character" rounds.
 *  - character: one broad "Name a <Series> character" per series (id ends in -characters)
 *  - trivia: cross-series / culture questions (catchphrases, powers, roles, studios, ...)
 *  - themed: narrower per-series prompts (Akatsuki members, Gotei 13 captains, ...)
 */
export type PromptKind = 'character' | 'trivia' | 'themed'

const TRIVIA_SERIES = new Set(['Anime Culture', 'Battle Techniques', 'Shounen Powers', 'Shounen Archetypes'])
const TRIVIA_IDS = new Set(['naruto-jutsu', 'naruto-kage', 'op-straw-hats', 'db-transformations', 'jojo-stands'])

function kindOf(id: string, series: string): PromptKind {
  if (TRIVIA_SERIES.has(series) || TRIVIA_IDS.has(id)) return 'trivia'
  if (id.endsWith('-characters')) return 'character'
  return 'themed'
}

export interface BankPrompt {
  id: string
  series: string
  text: string
  kind: PromptKind
  def: PromptDef
}

export const BANK: BankPrompt[] = SERIES.flatMap((s) =>
  s.prompts.map((p) => ({ id: p.id, series: s.series, text: p.text, kind: kindOf(p.id, s.series), def: p })),
)
