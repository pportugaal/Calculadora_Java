function calcular() {
    const num1 = parseFloat(document.getElementById("num1").value);
    const num2 = parseFloat(document.getElementById("num2").value);
    const op = document.getElementById("operacao").value.trim(); // remove espaços

    let resultado;

    if (op === "+") {
        resultado = num1 + num2;
    } else if (op === "-") {
        resultado = num1 - num2;
    } else if (op === "*") {
        resultado = num1 * num2;
    } else if (op === "/") {
        if (num2 !== 0) {
            resultado = num1 / num2;
        } else {
            resultado = "Erro: divisão por zero!";
        }
    } else {
        resultado = "Operação inválida!";
    }

    document.getElementById("resultado").innerText = "Resultado: " + resultado;
}

// Reinicia os campos para um novo cálculo
function reiniciar() {
    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";
    document.getElementById("operacao").value = "+";
    document.getElementById("resultado").innerText = "";
}

// Eventos dos botões
document.getElementById("calcular").addEventListener("click", calcular);
document.getElementById("reiniciar").addEventListener("click", reiniciar);