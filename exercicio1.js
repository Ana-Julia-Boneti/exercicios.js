

const nomeAluno = "Ana";

const nota1 = 5.0;
const nota2 = 8.0;
const nota3 = 7.0;

const mediaFinal = (nota1 + nota2 + nota3) / 3;

console.log("-----------------------------------");
console.log("A média final de " + nomeAluno + " é: " + mediaFinal);
console.log("-----------------------------------");

if (mediaFinal >= 7) {
    console.log("Status: Aprovado(a)!");
}
else if (mediaFinal >= 5 && mediaFinal < 7) {
    console.log("Status: De Se Liga!");
}
    else {
    console.log("Status: Reprovada!");
}