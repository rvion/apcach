import type { Color } from 'culori'

import { convertToOklch_orThrow, inP3, toP3 } from '../culori-utils/culoriUtils.ts'
import { log } from '../utils/log.ts'
import { healOklch } from '../utils/misc.ts'

export function clampColorToP3(color: Color): Color {
    log('culori > inP3 /// clampColorToSpace')

    // already in p3: as-is
    if (inP3(color)) return color

    // as the original: to oklch, healed (lightness rounded to 7 places), then mapped into p3.
    // a copy, since culori hands back the same object for a color already in oklch
    const oklch = healOklch({ ...convertToOklch_orThrow(color) })
    log('culori > toGamut(p3)')
    return toP3(oklch)
}
