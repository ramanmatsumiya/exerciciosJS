let nome = prompt("Digite seu nome:");
let idade = Number(prompt("Digite sua idade:"));

let nota1 = Number(prompt("Digite a primeira nota:"));
let nota2 = Number(prompt("Digite a segunda nota:"));

let media = (nota1 + nota2) / 2;

console.log("Nome: " + nome);
console.log("Idade: " + idade);
console.log("Média: " + media);

if (idade >= 18) {
  console.log("Maior de idade");
} else {
  console.log("Menor de idade");
}

if (media >= 7) {
  console.log("Aprovado");
} else {
  console.log("Reprovado");
}