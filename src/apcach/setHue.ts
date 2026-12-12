import { Apcach, apcach } from './apcach.ts'
import { HueExpr } from '../types.ts'
import { clipHue } from '../utils/misc.ts'

export function setHue(
    //
    colorInApcach: Apcach,
    h: HueExpr,
): Apcach {
    let newHue: number
    if (typeof h === 'number') {
        newHue = clipHue(h)
    } else if (typeof h === 'function') {
        let newRawHue = h(colorInApcach.hue)
        newHue = clipHue(newRawHue)
    } else {
        throw new Error('Invalid format of hue value')
    }
    return apcach(
        colorInApcach.contrastConfig,
        colorInApcach.chroma,
        newHue,
        colorInApcach.alpha,
        colorInApcach.colorSpace,
    )
}
