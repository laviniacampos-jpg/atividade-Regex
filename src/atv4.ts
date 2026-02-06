//Achar todas as palavras que terminam com “s”
//nome: Lavinia Maria Silva Campos

let texto: string = "O meu nome termina com Campos"

let resultado = texto.match(/\w*s\b/g);

console.log(resultado);