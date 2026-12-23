// 1. Menu button: shows or hides the navigation on small screens
var menuButton = document.getElementById('menuButton');
var nav = document.getElementById('nav');

menuButton.addEventListener('click', function () {
    nav.classList.toggle('open');
});

// 2. Image slider
var slides = document.querySelectorAll('.slide');
var dots = document.querySelectorAll('.dot');
var current = 0;

// Shows the slide at position n. The % sign makes it wrap around at the ends.
function showSlide(n) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (n + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
}

document.getElementById('prevButton').addEventListener('click', function () {
    showSlide(current - 1);
});

document.getElementById('nextButton').addEventListener('click', function () {
    showSlide(current + 1);
});

// Each dot jumps to its own slide
dots.forEach(function (dot, index) {
    dot.addEventListener('click', function () {
        showSlide(index);
    });
});

// Move to the next slide every 5 seconds
setInterval(function () {
    showSlide(current + 1);
}, 5000);

// 3. Audio and video together
var audio = document.getElementById('audio');
var video = document.getElementById('video');

document.getElementById('playBoth').addEventListener('click', function () {
    audio.play();
    video.play();
});

document.getElementById('pauseBoth').addEventListener('click', function () {
    audio.pause();
    video.pause();
});

// 4. Contact form validation
var form = document.getElementById('contactForm');
var formStatus = document.getElementById('formStatus');

// Shows the error message for one field, or clears it when the field is valid
function checkField(input, errorId, isValid, message) {
    var error = document.getElementById(errorId);
    if (isValid) {
        input.classList.remove('invalid');
        error.textContent = '';
    } else {
        input.classList.add('invalid');
        error.textContent = message;
    }
    return isValid;
}

form.addEventListener('submit', function (event) {
    // Stop the page from reloading
    event.preventDefault();

    var name = document.getElementById('name');
    var email = document.getElementById('email');
    var subject = document.getElementById('subject');
    var message = document.getElementById('message');

    var nameOk = checkField(name, 'nameError', name.value.trim() !== '', 'Please enter your name.');
    var emailOk = checkField(email, 'emailError', email.value.indexOf('@') > 0 && email.value.indexOf('.') > email.value.indexOf('@'), 'Please enter a valid email address.');
    var subjectOk = checkField(subject, 'subjectError', subject.value !== '', 'Please choose a subject.');
    var messageOk = checkField(message, 'messageError', message.value.trim().length >= 10, 'Please write at least 10 characters.');

    if (nameOk && emailOk && subjectOk && messageOk) {
        // Be honest: there is no server, so nothing is sent
        formStatus.textContent = 'Thank you. Your details look correct, but this form is not connected to a server yet, so your message has not been sent.';
        formStatus.hidden = false;
        form.reset();
    } else {
        formStatus.hidden = true;
    }
});

// Clear the error messages when the form is reset
form.addEventListener('reset', function () {
    document.querySelectorAll('.error').forEach(function (error) {
        error.textContent = '';
    });
    document.querySelectorAll('.invalid').forEach(function (input) {
        input.classList.remove('invalid');
    });
    formStatus.hidden = true;
});