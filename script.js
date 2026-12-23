// Image slider
var current = 0;
var slides = document.querySelectorAll('.slide');
var dots = document.querySelectorAll('.dot');

function showSlide(n) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (n + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
}

function changeSlide(step) {
    showSlide(current + step);
}

function goToSlide(n) {
    showSlide(n);
}

// Automatic sliding every 4 seconds
setInterval(function () {
    changeSlide(1);
}, 4000);

// Play and pause audio and video together
function playBoth() {
    document.getElementById('audio').play();
    document.getElementById('video').play();
}

function pauseBoth() {
    document.getElementById('audio').pause();
    document.getElementById('video').pause();
}