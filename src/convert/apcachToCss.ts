import { parse } from 'culori'
import { formatCss, formatHex, formatRgb } from 'culori/fn'
import { Apcach } from '../apcach/apcach.ts'
import { convertToP3 } from '../culori-utils/culoriUtils.ts'
import { log } from '../utils/log.ts'
import { floatingPointToHex } from '../utils/misc.ts'

export function apcachToCss(
    color: Apcach,
    format?: 'oklch' | 'rgb' | 'hex' | 'p3' | 'figma-p3',
): string {
    switch (format) {
        case 'oklch':
            return 'oklch(' + color.lightness * 100 + '% ' + color.chroma + ' ' + color.hue + ')'

        case 'rgb':
            return orThrow(formatRgb(apcachToCss(color, 'oklch')), format)

        case 'hex':
            return orThrow(formatHex(apcachToCss(color, 'oklch')), format)

        case 'p3': {
            log('culori > convertToP3 /// apcachToCss')
            return orThrow(formatCss(convertToP3(apcachToCss(color, 'oklch'))), format)
        }

        case 'figma-p3': {
            const p3Str = apcachToCss(color, 'p3')
            if (p3Str == null) throw new Error('❌ Expected a valid color')

            const p3Parsed = parse(p3Str)
            if (p3Parsed == null) throw new Error('❌ Expected valid p3 string')
            if (p3Parsed.mode !== 'p3') throw new Error('❌ Expected p3 color')

            return (
                floatingPointToHex(p3Parsed.r) +
                floatingPointToHex(p3Parsed.g) +
                floatingPointToHex(p3Parsed.b)
            )
        }
    }

    return apcachToCss(color, 'oklch')
}

function orThrow(css: string | undefined, format: string): string {
    if (css == null) throw new Error(`apcach: cannot format the color as ${format}`)
    return css
}
