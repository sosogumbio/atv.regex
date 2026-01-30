const texto = "eu vou duas vezes, por semana no SENAI";
const regex = /\b[A-Z][a-zA-Z]*\b/g;

const resultado = texto.match(regex);
console.log(resultado); 
