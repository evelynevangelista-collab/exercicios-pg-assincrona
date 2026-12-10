//Exercício 1.1

function saudacaoAssincrona(nome) {
    return new Promise((resolve)=> {
        setTimeout(() => {
            resolve(`Olá, ${nome}! Bem-vindo ao mensageiro Local.`);
        }, 2000);
    });
}

//Exercício 1.2
function obterMensagemPorId(id) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (id <= 0) {
                return reject(new Error("ID inválido: deve ser maior que zero"));
            } else {
                resolve({ id: id, texto: "Mensagem do laboratório" });
            }
        }, 100, )
    });
}

//Exercicio 2.1
