
// Fundamentos dos Heróis
class heroisJogo {
    constructor(nome, idade, tipo){
        this.nome = nome
        this.idade = idade
        this.tipo = tipo
    }
    ataque(){

let ataque 
        
        // Verificação
        if (this.tipo === "Mago"){
            ataque = 'Magia'
        } else if (this.tipo === 'Guerreiro'){
            ataque = 'Espada'
        } else if (this.tipo === "Monge"){
            ataque = 'Artes Marciais'
        } else if (this.tipo === "Ninja"){
            ataque = 'Shuriken'
        } else {
            ataque = 'Punhos'
        }

        // Mensagem de Saída
        let mensagemFinal = `- O Herói "${this.nome}" do tipo ${this.tipo} atacou usando ${ataque}.`

        console.log(mensagemFinal)
    }
}


// Herois
let heroi01 = new heroisJogo("Yuang", 45, "Mago");

let heroi02 = new heroisJogo ("Ruther", 37, "Guerreiro");

let heroi03 = new heroisJogo ("Hin-Kim", 24, "Ninja");

let heroi04 = new heroisJogo ('Al-Maham', 67, "Monge")

// Saída

console.log("Mundo RPG\n-----------------------------")

let grupoHerois = [
    heroi01, heroi02, heroi03, heroi04
]

// Laço de repetição: Automatizando a chamada de cada herói
for (let percorra = 0; percorra < grupoHerois.length; percorra++){ // inicio; condição; incremento
    grupoHerois[percorra].ataque()
}








