class perssonagem {
    constructor(public nome: string, public idade: number, public tipo: string, public força: number) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
        this.força = força;
    }

    dizerTipo() {
        if (this.tipo === "mago") {
            console.log(`${this.nome} Atacou usando magia!`);
        } else if (this.tipo === "guerreiro") {
            console.log(`${this.nome} atacou com sua espada!`);
        } else if (this.tipo === "Elfo") {
            console.log(`${this.nome} atacou com sua flecha!`);
        } else if (this.tipo === "Dwarf") {
            console.log(`${this.nome} atacou com seu machado!`);
        }
    }
}

let mago = new perssonagem("Gandalf", 1000, "mago", 150);
let guerreiro = new perssonagem("Aragorn", 37, "guerreiro", 100);
let elfo = new perssonagem("Legolas", 27, "Elfo", 80);
let dwarf = new perssonagem("Gimli", 84, "Dwarf", 120);



function atacando(combatente1: perssonagem, combatente2: perssonagem) {
    combatente1.dizerTipo();
    combatente2.dizerTipo();
    if (combatente1.força > combatente2.força) {
        console.log(`${combatente1.nome} venceu a batalha contra ${combatente2.nome}!`);
        console.log(`${combatente2.nome} foi derrotado.`);
    } else {
        console.log(`${combatente2.nome} venceu a batalha contra ${combatente1.nome}!`);
        console.log(`${combatente1.nome} foi derrotado.`);
    }
}


atacando(elfo, mago);







