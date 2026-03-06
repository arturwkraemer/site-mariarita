function criarCoracao() {

const coracao = document.createElement("div");

coracao.innerHTML = "❤️";

coracao.style.position = "fixed";
coracao.style.top = "-20px";
coracao.style.left = Math.random() * window.innerWidth + "px";
coracao.style.fontSize = Math.random() * 20 + 20 + "px";
coracao.style.animation = "cair 5s linear";

document.body.appendChild(coracao);

setTimeout(() => {
    coracao.remove();
}, 5000);

}

setInterval(criarCoracao, 300);


const dataInicio = new Date("2025-07-26 20:00:00");


function atualizarTempo(){

const agora = new Date();
const diferenca = agora - dataInicio;

const segundos = Math.floor(diferenca / 1000);
const minutos = Math.floor(segundos / 60);
const horas = Math.floor(minutos / 60);
const dias = Math.floor(horas / 24);

const s = segundos % 60;
const m = minutos % 60;
const h = horas % 24;

document.getElementById("dias").innerText = dias;
document.getElementById("horas").innerText = h;
document.getElementById("minutos").innerText = m;
document.getElementById("segundos").innerText = s;

}

atualizarTempo();
setInterval(atualizarTempo, 1000);

const botao = document.getElementById("botaoMusica");
const musica = document.getElementById("musica");

botao.addEventListener("click", function(){

musica.play();

botao.innerHTML = "❤️ Gostou ? Aproveite Seu Site Vida ❤️";

});