// Botão com alerta
document.getElementById("btnContato").addEventListener("click", () => {
    alert("Te levando para o WhatsApp...");
});


// MENU MOBILE
const mobileMenu = document.getElementById("mobileMenu");
const menu = document.querySelector(".menu");

mobileMenu.addEventListener("click", () => {
    menu.style.display = menu.style.display === "flex" ? "none" : "flex";
});


// ANIMAÇÃO DE SCROLL
const elementos = document.querySelectorAll(".hidden, .slide");

function animarScroll() {
    elementos.forEach(el => {
        const pos = el.getBoundingClientRect().top;
        const tela = window.innerHeight - 100;

        if (pos < tela) {
            el.classList.add("show");
        }
    });
}

window.addEventListener("scroll", animarScroll);
animarScroll();


// TEXTO DIGITANDO
const texto = "Seu Negócio com Mais Clientes Todos os Dias";
const h1 = document.querySelector(".digitando");

let i = 0;
function digitar() {
    if (i < texto.length) {
        h1.textContent += texto[i];
        i++;
        setTimeout(digitar, 50); // VELOCIDADE DA DIGITAÇÃO
    }
}
digitar();
