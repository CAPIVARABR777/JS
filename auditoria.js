/* RELATÓRIO DE AUDITORIA VIP
Auditores: Otavio

1. Por que o código quebrou na linha do constructor do PassageiroVIP? O que faltava e para que serve?
R: O código quebrou porque o JavaScript exige que toda classe filha que herde de outra

2. Por que o método exibirCredencial() deu erro de privacidade? Como resolvemos isso usando o conceito de Getter?
R: Deu erro porque o método tentou acessar diretamente a propriedade #cpf

3. Por que a linha cliente1.#cpf = "000..." é considerada uma falha de segurança (Encapsulamento)?
R: É uma falha grave de encapsulamento porque tenta modificar um dado sensível diretamente pelo escopo externo do código
*/

class Passageiro {
    #cpf;
    
    constructor(nome, cpfPassado) {
        this.nome = nome;
        this.#cpf = cpfPassado;
    }

    get lerCpf() {
        return this.#cpf;
    }
}

class PassageiroVIP extends Passageiro {
    constructor(nome, cpfPassado, categoriaLounge) {
        super(nome, cpfPassado); 
        this.categoriaLounge = categoriaLounge; 
    }

    exibirCredencial() {
        console.log(`Passageiro VIP: ${this.nome} | CPF: ${this.lerCpf} | Lounge: ${this.categoriaLounge}`);
    }
}

try {
    console.log("Iniciando sistema de embarque VIP...");
    
    let cliente1 = new PassageiroVIP("Ana Souza", "111.222.333-44", "Diamante");
    
    cliente1.exibirCredencial();

} catch (erro) {
    console.error("ALERTA CRÍTICO NO PORTÃO DE EMBARQUE:", erro.message);
}