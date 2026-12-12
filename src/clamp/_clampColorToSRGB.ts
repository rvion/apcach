import { clampChroma, type Color } from 'culori'

import { convertToOklch_orThrow, inSrgb } from '../culori-utils/culoriUtils.ts'
import { log } from '../utils/log.ts'

export function clampColorToSRGB(color: Color): Color {
    log('culori > inSrgb /// clampColorToSpace')
    if (inSrgb(color)) return color

    // as the original: lower the chroma in oklch until the color fits sRGB
    return clampChroma(convertToOklch_orThrow(color), 'oklch')
}
