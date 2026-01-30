const regex = /\b[bB]\w*/g;
let texto: string = "Hoje eu vou jogar beach tenis, e depois vou comer uma Banana e ano que vem vou andar de barco";

const resultado = texto.match(regex);
console.log(resultado); 