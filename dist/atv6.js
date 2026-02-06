"use strict";
// Encontrar todas as sequências de 3 dígitos seguidos (ex.: 456, 789).
// nome: Lavinia Marias Silva Campos
Object.defineProperty(exports, "__esModule", { value: true });
const regex = /\b\d{3}\b/g;
let texto = "888 45 6633 666 77";
let resultado = texto.match(regex);
console.log(resultado);
//# sourceMappingURL=atv6.js.map