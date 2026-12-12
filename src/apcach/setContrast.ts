import type { ContrastConfig } from '../contrast/contrastConfig.ts'
import { Apcach, apcach } from './apcach.ts'
import { type ContrastRatio } from '../types.ts'
import { clipContrast } from '../utils/misc.ts'

export function setContrast(
    //
    apc: Apcach,
    cr: ContrastRatio | ((cr: number) => number),
) {
    // a copy: the original changed the contrast of the color it was given too
    let newContrastConfig: ContrastConfig = { ...apc.contrastConfig }
    if (typeof cr === 'number') {
        newContrastConfig.cr = clipContrast(cr)
    } else if (typeof cr === 'function') {
        let newCr = cr(newContrastConfig.cr)
        newContrastConfig.cr = clipContrast(newCr)
    } else {
        throw new Error('Invalid format of contrast value')
    }
    return apcach(
        //
        newContrastConfig,
        apc.chroma,
        apc.hue,
        apc.alpha,
        apc.colorSpace,
    )
}
