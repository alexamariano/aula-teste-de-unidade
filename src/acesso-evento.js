function podeAcessarEvento(idade, ingressoValido) {
    if (idade >= 18 && ingressoValido) { //&& significa 'e' e || significa 'ou' da tabela verdade
        return 'Acesso liberado'
    }
    return 'Acesso negado'
}

module.exports = {podeAcessarEvento}