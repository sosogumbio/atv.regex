const regex = /\d+/g;
let texto: string  = "Tenho 2 melhores amigas, 45 balas e 6 pirulitos.";

const resultado = texto.match(regex);
console.log(resultado);