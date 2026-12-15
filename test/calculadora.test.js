const calculadora = require('../src/calculadora')

test ('Deve somar 2 + 2 e o resultado deve ser 4', () => {
    expect(calculadora.somar(2, 2)).toBe(4)
})

test('Deve somar -10 e + 20 e o resultado deve ser 10', () => {
    expect(calculadora.somar(-10, 20)).toBe(10)
});

test('Deve dividir 20 por 4 e o resultado deve ser 5', () => {
    expect(calculadora.dividir(20, 4)).toBe(5)
});

test('Deve dividir por zero e o resultado deve ser uma mensagem de erro', () => {
    expect(calculadora.dividir(10, 0)).toBe('Divisão por zero não é permitida!')
});

test('Deve multiplicar 3 por 5 e o resultado deve ser 15', () => {
    expect(calculadora.multiplicar(3, 5)).toBe(15)
});

test('Deve subtrair 2 de 10 e o resultado deve ser 8', () => {
    expect(calculadora.subtrair(10, 2)).toBe(8)
});