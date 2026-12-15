const { verificarIdade } = require("../src/verificar-idade")

describe('Teste de cobertura de instruções', () => {
    test('Deve validar maioridade quando idade for maior ou igual a 18 anos', () => {
        expect(verificarIdade(18)).toBe('Maior de idade')
    });
    //Teste pulado pois a técnica não é de instrução e sim de decisão
    test.skip('Deve validar se dá erro quando idade for menor que 18 anos', () => {
        expect(verificarIdade(16)).not.toBe('Maior de idade')
    });
});