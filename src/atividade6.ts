const regex = /\b\d{3}\b/g;
let texto: string = "Eu tenho um irmao de 1 ano e 209 dias";

const resultado = texto.match(regex);
console.log(resultado);