import { TO_FIND, type ContrastConfig } from '../contrast/contrastConfig.ts'
import type { Oklch } from 'culori'

import { log } from '../utils/log.ts'
import { convertToOklch_orNull } from '../culori-utils/culoriUtils.ts'

export function lightnessFromAntagonist(contrastConfig: ContrastConfig) {
    const antagonist = contrastConfig.fgColor === TO_FIND ? contrastConfig.bgColor : contrastConfig.fgColor
    if (antagonist === TO_FIND) throw new Error('apcach: the contrast config names no color to compare with')

    log('culori > convertToOklch /// lightnessFromAntagonist')
    const oklch: Oklch | undefined = convertToOklch_orNull(antagonist)
    if (!oklch) throw new Error('Could not convert to oklch')

    return oklch.l
}
