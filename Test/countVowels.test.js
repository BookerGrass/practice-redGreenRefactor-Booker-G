const {countVowels} = require('../countVowels.js')



describe('Passing test:', function() {
    test('Returns number of vowels from a string:', () => {
        expect(countVowels('hello')).toEqual(2);
    }
    )
})
