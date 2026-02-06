"use strict";
//Identificar todas as palavras que começam com letra maiúscula.
//nome: Lavinia Maria Silva Campos 
Object.defineProperty(exports, "__esModule", { value: true });
let texto = "São Paulo , Brasil , Londres e pão ";
let resultado = texto.match(/\b[A-Z][a-zA-Z]*/g);
console.log(resultado);
//# sourceMappingURL=atv8.js.map