function calcularArea() {
    let base = Number(prompt("Digite a base do retângulo:"));
    let altura = Number(prompt("Digite a altura do retângulo:"));

    let area = base * altura;

    document.getElementById("resultado").innerText =
        "A área do retângulo é: " + area;
}
