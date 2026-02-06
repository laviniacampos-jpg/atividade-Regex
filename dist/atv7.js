"use strict";
//Localizar palavras com exatamente 4 letras.
//nome: Lavinia Maria Silva Campos 
Object.defineProperty(exports, "__esModule", { value: true });
let texto = " fera,  fofa, bixa, tela";
let regex = (/\b\w{4}\b/g);
let resultado = texto.match(regex);
console.log(resultado);
//# sourceMappingURL=atv7.js.map