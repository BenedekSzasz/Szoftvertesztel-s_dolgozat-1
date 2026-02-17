/*
* File: app.js
* Author: Sallai András
* Tester: Szász Benedek
* Copyright: 2026, Szász Benedek
* Group: Szoft I-N
* Date: 2026.02.17.
* Original Github Owner: https://github.com/andteki/
* Github: https://https://github.com/BenedekSzasz/
* Licenc: MIT
*/

import {expect} from 'chai'
import {calcArea}  from  '../src/app.js'


describe('calcArea', () => {

    it('A 10000000 bemenetre Hiba', () => {
        expect(() => calcArea(10000000)).to.throw('Hibás adatok!')
        
    })

    it('A -10000000 bemenetre Hiba', () => {
        expect(() => calcArea(-10000000)).to.throw('Hibás adatok! Nem lehet negatív!')
        
    })

    it('A 35 bemenetre 2107.6', () => {
        const actual = calcArea(35)
        const expected = 2107.6

        expect(actual).to.be.closeTo(expected, 0.01)
    })

    it('A 55 bemenetre 5204.4', () => {
        const actual = calcArea(55)
        const expected = 5204.4

        expect(actual).to.be.closeTo(expected, 0.01)
    })

    it('A 0 bemenetre Hiba', () => {        
        expect(() => calcArea(0))
            .to.throw('Hiba! Az oldal érték nem lehet nulla!')
    })

    it('A 30 bemenetre Hiba', () => {        
        expect(() => calcArea(30))
            .to.throw('Hiba! A szög érték hibás!')
    })

})
