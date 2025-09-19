let pessoa ={
    nome: "Elis",
    anoNascimento: 2008,
    apresentacao: function(){
        let idade = 2025 - this.anoNascimento;
        return console.log(`Olá, meu nome é ${this.nome} e eu tenho ${idade} anos`);
    }
};

pessoa.apresentacao();