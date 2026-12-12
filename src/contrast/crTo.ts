import { parse, type Color } from 'culori'
import type { ContrastRatio, ContrastModel, SearchDirection } from '../types.ts'
import { TO_FIND, type ContrastConfig } from './contrastConfig.ts'

/** TODO */
export function crToBg(
    bgColor: string,
    cr: ContrastRatio,
    contrastModel: ContrastModel = 'apca',
    searchDirection: SearchDirection = 'auto',
): ContrastConfig {
    return {
        fgColor: TO_FIND,
        bgColor: _stringToColor(bgColor),
        cr,
        contrastModel,
        searchDirection,
    }
}

export function crToFg(
    fgColor: string,
    cr: ContrastRatio,
    contrastModel: ContrastModel = 'apca',
    searchDirection: SearchDirection = 'auto',
): ContrastConfig {
    return {
        fgColor: _stringToColor(fgColor),
        bgColor: TO_FIND,
        cr,
        contrastModel,
        searchDirection,
    }
}
// aliasa `crTo` to `crToBg  --------------------------------------------------------------

export function crTo(
    bgColor: string,
    cr: ContrastRatio,
    contrastModel: ContrastModel = 'apca',
    searchDirection: SearchDirection = 'auto',
): ContrastConfig {
    return crToBg(bgColor, cr, contrastModel, searchDirection)
}
// misc presets --------------------------------------------------------------

export function crToBgWhite(
    cr: ContrastRatio,
    contrastModel: ContrastModel = 'apca',
    searchDirection: SearchDirection = 'auto',
): ContrastConfig {
    return crToBg('white', cr, contrastModel, searchDirection)
}

export function crToBgBlack(
    cr: ContrastRatio,
    contrastModel: ContrastModel = 'apca',
    searchDirection: SearchDirection = 'auto',
): ContrastConfig {
    return crToBg('black', cr, contrastModel, searchDirection)
}

export function crToFgWhite(
    cr: ContrastRatio,
    contrastModel: ContrastModel = 'apca',
    searchDirection: SearchDirection = 'auto',
) {
    return crToFg('white', cr, contrastModel, searchDirection)
}

export function crToFgBlack(
    cr: ContrastRatio,
    contrastModel: ContrastModel = 'apca',
    searchDirection: SearchDirection = 'auto',
) {
    return crToFg('black', cr, contrastModel, searchDirection)
}

function _stringToColor(str: string): Color {
    switch (str) {
        case 'black':
            return { mode: 'oklch', l: 0, c: 0, h: 0 } // 'oklch(0 0 0)'
        case 'white':
            return { mode: 'oklch', l: 1, c: 0, h: 0 }
        // 'oklch(1 0 0)'
        default: {
            // kept in its own mode, as the original keeps the string: a round trip through oklch
            // adds float noise that moves the lightness search
            const color = parse(str)
            if (color == null) throw new Error(`apcach: cannot parse the color '${str}'`)
            return color
        }
    }
}
