//Valide endereços de e-mail simples (ex.: teste@exemplo.com).
//nome: Lavina Maria Silva Campos 


const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

let email = "LavinyMary085@gmail.com";
console.log(emailRegex.test(email));