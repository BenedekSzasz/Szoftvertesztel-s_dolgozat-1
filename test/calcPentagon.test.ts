/*
* File: app.js
* Author: Sallai András
* Tester: Szász Benedek
* Copyright: 2026, Szász Benedek
* Group: Szoft I-N
* Date: 2026.02.17.
* Github: https://https://github.com/BenedekSzasz/
* Licenc: MIT
*/

import {expect} from 'chai'
import {calcArea}  from  '../src/app.js'


describe('calcArea', () => {

    it('A 35, 40 bemenetre 2107.6', () => {
        const actual = calcArea(35, 40)
        const expected = 2107.6

        expect(actual).to.be.closeTo(expected, 0.01)
    })

    it('A 55, 46 bemenetre 5204.4', () => {
        const actual = calcArea(55, 46)
        const expected = 5204.4

        expect(actual).to.be.closeTo(expected, 0.01)
    })

    it('A 0, 45 bemenetre Hiba', () => {        
        expect(() => calcArea(0, 45))
            .to.throw('Hiba! Az oldal érték nem lehet nulla!')
    })

    it('A 30, 0 bemenetre Hiba', () => {        
        expect(() => calcArea(30, 0))
            .to.throw('Hiba! A szög érték hibás!')
    })

})
