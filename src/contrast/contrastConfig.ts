import type { Color, Oklch, P3, Rgb } from 'culori'
import type { ContrastRatio, ContrastModel, SearchDirection, RGB_or_P3 } from '../types.ts'

export const TO_FIND = Symbol('TO_FIND')

// 1. ------------------------------------------------------------
/** extended way to specify a contrast config */
export type ContrastConfig_Ext = number | ContrastConfig

// 2. ------------------------------------------------------------
/** before preparation */
export type ContrastConfig = {
    cr: ContrastRatio
    contrastModel: ContrastModel
    searchDirection: SearchDirection
    // ----
    // the color as given (parsed, its own mode): the original converts it only when it measures
    bgColor: Color | typeof TO_FIND
    fgColor: Color | typeof TO_FIND
}

// 3. ------------------------------------------------------------
/** normalized and prepared contrast config */
export type ContrastConfig_PREPARED = {
    cr: ContrastRatio
    contrastModel: ContrastModel
    searchDirection: SearchDirection
    // ---
    apcachIsOnFg: boolean
    colorAntagonist: P3 | Rgb
}
