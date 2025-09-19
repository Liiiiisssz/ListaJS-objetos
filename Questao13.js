let dadosPessoais ={
    nome: "Gabrielli",
    idade: 17,
    
} 
let dadosProfissionais ={
    cargo: "Auxiliar de limpeza",
    empresa: "WEG"
}

let funcionarioCompleto = {...dadosPessoais, ...dadosProfissionais};
console.log(funcionarioCompleto);