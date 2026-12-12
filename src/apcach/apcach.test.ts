import { describe, expect, it } from 'bun:test'
import { crToBg } from '../contrast/crTo.ts'
import { apcachToCss } from '../convert/apcachToCss.ts'
import { apcach } from './apcach.ts'
import { setContrast } from './setContrast.ts'
import { _assertSimilarOklch } from '../tests/_assertSimilarOklch.ts'

describe('apcach', () => {
    it('kinda work', () => {
        const apc = apcach(crToBg('#E8E8E8', 60, 'apca'), 0.2, 145)
        const str = apcachToCss(apc, 'oklch')
        _assertSimilarOklch(
            str,
            // the original's result on culori 4
            `oklch(52.64% 0.2 145)`,
            3,
        )
    })
})

describe('setContrast', () => {
    it('leaves the color it was given as it was', () => {
        const color = apcach(60, 0.2, 145)
        setContrast(color, 70)
        expect(color.contrastConfig.cr).toBe(60)
    })
})
