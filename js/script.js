document.addEventListener('DOMContentLoaded', function () {
    const sections = document.querySelectorAll('.section');

    window.addEventListener('scroll', function () {
        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;
            const sectionVisible = window.innerHeight / 1.5;
            if (sectionTop < sectionVisible) {
                section.classList.add('visible');
            } else {
                section.classList.remove('visible');
            }
        });
    });
});

let index = 0;
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;

function showNextSlide() {
    index++;
    if (index >= totalSlides) {
        index = 0;
    }
    updateCarousel();
}

function updateCarousel() {
    const newTransformValue = -index * 100;
    document.querySelector('.slides').style.transform = `translateX(${newTransformValue}%)`;
}

// Mudar de slide automaticamente a cada 5 segundos
setInterval(showNextSlide, 5000);

document.querySelectorAll(".btn-carrinho").forEach(botao => {
    botao.addEventListener("click", () => {
        botao.classList.add("adicionado");
        botao.textContent = "✔ Adicionado";
    });
});