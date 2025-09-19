function Guerreiro(nome){
    this.nome = nome;
    vida = 100;
}

Guerreiro.prototype.ataca = function(){
    console.log(`${this.nome} Atacando!`);
}

let guerreiro1 = new Guerreiro("Melissa");
let guerreiro2 = new Guerreiro("Gabrielli");

guerreiro1.ataca();
guerreiro2.ataca();