const regex = /\b(car|bus)\b/gi;
let texto: string = "O car é mais individual e o bus é mais publico";
const resultado = texto.match(regex);
console.log(resultado);