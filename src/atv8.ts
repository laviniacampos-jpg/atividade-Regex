//Identificar todas as palavras que começam com letra maiúscula.
//nome: Lavinia Maria Silva Campos 


let texto: string = "São Paulo , Brasil , Londres e pão ";
let resultado = texto.match(/\b[A-Z][a-zA-Z]*/g);
console.log(resultado);