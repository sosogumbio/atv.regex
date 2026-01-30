const regex = /\b\w{4}\b/g;
const texto: string = "Eu adotei 3 gato";

const resultado = texto.match(regex);
console.log(resultado); 

