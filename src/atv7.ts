//Localizar palavras com exatamente 4 letras.
//nome: Lavinia Maria Silva Campos 


let texto: string = " fera,  fofa, bixa, tela";

let regex = (/\b\w{4}\b/g);
let resultado = texto.match(regex);
console.log(resultado);