//Localizar todos os números (ex.: 123, 45, 6789).
//nome: Lavinia Maria Silva Campos

let texto: string = "Meu padrinho Vai Fazer 45 anos";

let resultado = texto.match(/\d+/g)

console.log(resultado);