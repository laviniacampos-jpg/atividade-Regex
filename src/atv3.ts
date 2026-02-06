//Identificar palavras que começam com a letra “b”.
//nome: Lavinia Maria Silva Campos

let texto: string = "A bia esta com sono agora";

let resultado = texto.match(/\bb\w*/g);

console.log(resultado);