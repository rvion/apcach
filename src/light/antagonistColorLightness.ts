import type { ContrastConfig_PREPARED } from '../contrast/contrastConfig.ts'

import { convertToOklch_orThrow } from '../culori-utils/culoriUtils.ts'
import { log } from '../utils/log.ts'

export function antagonistColorLightness(contrastConfig: ContrastConfig_PREPARED) {
    let oklch = convertToOklch_orThrow(contrastConfig.colorAntagonist)
    log('culori > convertToOklch /// antagonistColorLightness')
    return oklch.l
}
