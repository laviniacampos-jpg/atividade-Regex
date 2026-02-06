// Encontrar todas as sequências de 3 dígitos seguidos (ex.: 456, 789).
// nome: Lavinia Marias Silva Campos


const regex = /\b\d{3}\b/g;

let texto: string = "888 45 6633 666 77";

let resultado = texto.match(regex);
console.log(resultado); 