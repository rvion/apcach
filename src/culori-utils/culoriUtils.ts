import { inGamut, toGamut, type Color, type Oklch } from 'culori'
import { converter, modeOklch, modeP3, useMode } from 'culori/fn'
import type { ColorInCSSFormat } from '../types.ts'

useMode(modeP3)
useMode(modeOklch)

export const convertToOklch_orNull = converter('oklch')
export const convertToOklch_orThrow = (color: string | Color): Oklch => {
    const oklch = convertToOklch_orNull(color)
    if (!oklch) throw new Error('Could not convert to oklch')
    return oklch
}

export const convertToP3 = converter('p3')
export const convertToRgb = converter('rgb')

export type GamutCheck = (color: Color | ColorInCSSFormat) => boolean

export const inP3: GamutCheck = inGamut('p3')
// jnd 0: a strict mapping into the gamut, as the original (its delta function goes unused at jnd 0)
export const toP3 = toGamut('p3', 'oklch', null, 0)

export const inSrgb: GamutCheck = inGamut('rgb')
export const toSrgb = toGamut('rgb', 'oklch', null, 0)
