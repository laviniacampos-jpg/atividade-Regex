//Achar todas as ocorrências da palavra “car” ou “bus”.
//Nome: Lavinia Maria Silva Campos 

let texto: string = "wheels on the bus,The car wheel spins and spins and spins.";

let resultado = texto.match(/car|bus/g)

console.log(resultado);