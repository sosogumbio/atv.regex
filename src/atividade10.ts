const regex = /\((.*?)\)/g;
const texto = "Isso (é um teste) e isso (também)!";

for (const match of texto.matchAll(regex)) {
  console.log(match[1]);
}
// "é um teste"
// "também"
