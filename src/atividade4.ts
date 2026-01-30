const regex = /\b\w*s\b/g;
let texto: string = "Comprei dois carros";

const resultado = texto.match(regex);
console.log(resultado); 