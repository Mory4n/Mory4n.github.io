const imagens_carrossel = document.querySelectorAll(".carrossel-projeto img");
const botão_proxima = document.querySelector("#proxima");
const botão_anterior = document.querySelector("#anterior");
let indice_atual = 0;

botão_proxima.addEventListener("click", () => {
    imagens_carrossel[indice_atual].hidden = true;
    indice_atual = indice_atual + 1;
    if(indice_atual >= imagens_carrossel.length){
        indice_atual = 0;
    }
    imagens_carrossel[indice_atual].hidden = false;
})

botão_anterior.addEventListener("click", () => {
    imagens_carrossel[indice_atual].hidden = true;
    indice_atual = indice_atual - 1;
    if(indice_atual < 0){
        indice_atual = imagens_carrossel.length - 1;
    }
    imagens_carrossel[indice_atual].hidden = false;
})