// Desafio Classificador de nivel Herói

// Variáveis iniciais
let heroi = "Lucas";
let xps = [950, 5500, 10500]; // Uma lista de XP para testar o laço de repetição

// Laço de repetição para testar diferentes níveis
for (let i = 0; i < xps.length; i++) {
    let exp = xps[i];
    let nivel = "";

    // Estrutura de decisão (If / Else If)
    if (exp < 1000) {
        nivel = "Ferro";
    } else if (exp >= 1001 && exp <= 2000) {
        nivel = "Bronze";
    } else if (exp >= 2001 && exp <= 5000) {
        nivel = "Prata";
    } else if (exp >= 5001 && exp <= 7000) {
        nivel = "Ouro";
    } else if (exp >= 7001 && exp <= 8000) {
        nivel = "Platina";
    } else if (exp >= 8001 && exp <= 9000) {
        nivel = "Ascendente";
    } else if (exp >= 9001 && exp <= 10000) {
        nivel = "Imortal";
    } else {
        nivel = "Radiante";
    }

    // Saída formatada

console.log("O Herói de nome " + heroi + " está no nível de " + nivel);
}

