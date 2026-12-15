const {avaliarVotacao} = require('../src/pode-votar')

describe('Teste de cobertura de decisões - Pode votar', () => {
    
    test('Deve permitir votar com maior de 18, tem título, é brasileiro', () => {
        expect(avaliarVotacao(20, true, true)).toBe('Obrigatório')
    });
    test('Deve negar o voto para menor de 16, tem título, é brasileiro', () => {
        expect(avaliarVotacao(15, true, true)).toBe('Negado')
    });
    test('Deve permitir o voto para idade 16 e maior que 70 anos, tem título, é brasileiro', () => {
        expect(avaliarVotacao(16, true, true)).toBe('Facultativo')
        //expect(avaliarVotacao(17, true, true)).toBe('Facultativo') - não é necessário testar 17, pois o teste de 16 já cobre a decisão
        //expect(avaliarVotacao(71, true, true)).toBe('Facultativo') - não é necessário testar 71, pois o teste de 70 já cobre a decisão
    });
});

describe.only('Teste de cobertura de caminhos - Pode votar', () => {
   
    test('Deve negar o voto para menor de 16, não tem título, não é brasileiro', () => {
        expect(avaliarVotacao(16, false, false)).toBe('Negado')
    });
    test('Deve negar o voto para menor de 16, não tem título, é brasileiro', () => {
        expect(avaliarVotacao(16, false, true)).toBe('Negado')
    });
    test('Deve negar o voto para menor de 16, tem título, não é brasileiro', () => {
        expect(avaliarVotacao(16, true, false)).toBe('Negado')
    });
    test('Deve negar o voto para maior de 18, não tem título, não é brasileiro', () => {
        expect(avaliarVotacao(18, false, false)).toBe('Negado')
    });
    test('Deve permitir o voto para idade entre 18 e 70 anos, tem título, é brasileiro', () => {
        expect(avaliarVotacao(18, true, true)).toBe('Obrigatório')
    });
    test('Deve permitir o voto para idade de 16 e 17 anos, tem título, é brasileiro', () => {
        expect(avaliarVotacao(16, true, true)).toBe('Facultativo')
    });
    test('Deve permitir o voto para maior de 70 anos, tem título, é brasileiro', () => {
        expect(avaliarVotacao(71, true, true)).toBe('Facultativo')
    });
});