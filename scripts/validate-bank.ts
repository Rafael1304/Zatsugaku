// Checks the answer bank for mistakes. Run: npm run validate
import { SERIES } from '../functions/_data'
import { normalize } from '../functions/_lib/match'

let errors = 0
let warnings = 0
const err = (m: string) => { errors++; console.error('ERROR  ' + m) }
const warn = (m: string) => { warnings++; console.warn('warn   ' + m) }

const ids = new Set<string>()
let promptCount = 0
let answerCount = 0
for (const s of SERIES) {
  for (const p of s.prompts) {
    promptCount++
    if (ids.has(p.id)) err(`duplicate prompt id ${p.id}`)
    ids.add(p.id)
    if (p.answers.length < 6) err(`${p.id}: only ${p.answers.length} answers (need 6+)`)
    else if (p.answers.length < 9) warn(`${p.id}: thin bank (${p.answers.length} answers)`)

    const tiers = new Set(p.answers.map((a) => a[0]))
    if (tiers.size < 3) warn(`${p.id}: only ${tiers.size} distinct tiers`)

    // alias key -> canonical, per prompt
    const seen = new Map<string, string>()
    const canon = new Set<string>()
    for (const [tier, name, ...aliases] of p.answers) {
      answerCount++
      if (tier < 1 || tier > 5) err(`${p.id}: bad tier ${tier} for ${name}`)
      if (canon.has(name)) err(`${p.id}: canonical "${name}" appears twice`)
      canon.add(name)
      for (const n of [name, ...aliases]) {
        const key = normalize(n).replace(/ /g, '')
        if (!key) { err(`${p.id}: empty alias for ${name}`); continue }
        const prev = seen.get(key)
        if (prev && prev !== name) err(`${p.id}: alias "${n}" used by both "${prev}" and "${name}"`)
        seen.set(key, name)
      }
    }
  }
}
console.log(`\n${SERIES.length} series groups, ${promptCount} prompts, ${answerCount} answers · ${errors} errors, ${warnings} warnings`)
process.exit(errors ? 1 : 0)
