import { apcach } from './apcach/apcach.ts'
import { maxChroma } from './apcach/maxChroma.ts'
import { crTo, crToBg, crToBgBlack, crToBgWhite, crToFg, crToFgBlack, crToFgWhite } from './contrast/crTo.ts'

// manipulate apcach
import { setHue } from './apcach/setHue.ts'
import { setChroma } from './apcach/setChroma.ts'
import { setContrast } from './apcach/setContrast.ts'

import { apcachToCss } from './convert/apcachToCss.ts'
import { cssToApcach } from './convert/cssToApcach.ts'
import { calcContrast } from './scoring/calcContrast.ts'
import { inColorSpace } from './culori-utils/inColorSpace.ts'

export {
    apcach,
    apcachToCss,
    calcContrast,
    crTo,
    crToBg,
    crToBgBlack,
    crToBgWhite,
    crToFg,
    crToFgBlack,
    crToFgWhite,
    cssToApcach,
    inColorSpace,
    maxChroma,
    setChroma,
    setContrast,
    setHue,
}

export type { Apcach } from './apcach/apcach.ts'
export type { MaxChromaFn } from './apcach/maxChroma.ts'
export type { ContrastConfig } from './contrast/contrastConfig.ts'
export type { ColorSpace, ContrastModel, ContrastRatio, SearchDirection } from './types.ts'
