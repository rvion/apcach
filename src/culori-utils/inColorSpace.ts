import { inGamut } from 'culori'

import type { Apcach } from '../apcach/apcach.ts'
import { convertToOklch_orThrow } from './culoriUtils.ts'
import { log } from '../utils/log.ts'
import { isValidApcach } from '../apcach/isValidApcach.ts'
import { apcachToCss } from '../convert/apcachToCss.ts'
import type { ColorSpace } from '../types.ts'

export function inColorSpace(
    //
    color: string | Apcach,
    colorSpace: ColorSpace = 'p3',
) {
    colorSpace = colorSpace === 'srgb' ? 'rgb' : colorSpace
    if (isValidApcach(color)) {
        let colorCopy = Object.assign({}, color)
        colorCopy.lightness = colorCopy.lightness === 1 ? 0.9999999 : colorCopy.lightness // Fixes wrons inGumut calculation
        let cssColor = apcachToCss(colorCopy, 'oklch')
        return inGamut(colorSpace)(cssColor)
    } else {
        let oklch = convertToOklch_orThrow(color)
        log('culori > convertToOklch /// 307')
        oklch.l = oklch.l === 1 ? 0.9999999 : oklch.l // Fixes wrons inGumut calculation

        return inGamut(colorSpace)(oklch)
    }
}
