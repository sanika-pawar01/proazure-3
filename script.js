/* =========================================================
   ProAzure | Main JavaScript
   Plain JavaScript only, no libraries.
   The file is split into numbered sections, one per feature.
   ========================================================= */


/* ---------- 1. Tell the page JavaScript is running ----------
   The CSS uses the "js" class to turn on the scroll reveal effect.
   If JavaScript is turned off, this line never runs and everything stays visible. */
document.documentElement.classList.add('js');


/* ---------- 2. Mobile menu ----------
   On small screens the menu is hidden until the Menu button is pressed. */
var navToggle = document.getElementById('navToggle');
var navLinks = document.getElementById('primaryNav');

navToggle.addEventListener('click', function () {
    var isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
});

// Close the menu after a link is chosen, so the section is visible
navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
    });
});


/* ---------- 3. Header shadow on scroll ----------
   Adds a shadow to the header once the visitor scrolls down. */
var siteHeader = document.getElementById('siteHeader');

window.addEventListener('scroll', function () {
    if (window.scrollY > 10) {
        siteHeader.classList.add('scrolled');
    } else {
        siteHeader.classList.remove('scrolled');
    }
});


/* ---------- 4. Image slider ----------
   Shows one slide at a time. Slides change automatically,
   and the arrows and dots let the visitor move manually. */
var slides = document.querySelectorAll('.slide');
var dots = document.querySelectorAll('.dot');
var sliderBox = document.getElementById('slider');
var currentSlide = 0;
var slideTimer = null;
var SLIDE_DELAY = 5000; // milliseconds between automatic changes

// Shows the slide at position n and updates the matching dot
function showSlide(n) {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');

    // The % sign keeps the number inside the range, so it wraps around
    currentSlide = (n + slides.length) % slides.length;

    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

function startAutoplay() {
    slideTimer = setInterval(function () {
        showSlide(currentSlide + 1);
    }, SLIDE_DELAY);
}

function stopAutoplay() {
    clearInterval(slideTimer);
}

document.getElementById('prevSlide').addEventListener('click', function () {
    showSlide(currentSlide - 1);
});

document.getElementById('nextSlide').addEventListener('click', function () {
    showSlide(currentSlide + 1);
});

// Each dot knows its own position, so it can jump straight to that slide
dots.forEach(function (dot, index) {
    dot.addEventListener('click', function () {
        showSlide(index);
    });
});

// Pause automatic sliding while the mouse is over the slider
sliderBox.addEventListener('mouseenter', stopAutoplay);
sliderBox.addEventListener('mouseleave', startAutoplay);

startAutoplay();


/* ---------- 5. Audio and video together ----------
   Starts or pauses the audio and the video at the same time. */
var audioPlayer = document.getElementById('audio');
var videoPlayer = document.getElementById('video');

document.getElementById('playBoth').addEventListener('click', function () {
    audioPlayer.play();
    videoPlayer.play();
});

document.getElementById('pauseBoth').addEventListener('click', function () {
    audioPlayer.pause();
    videoPlayer.pause();
});


/* ---------- 6. Scroll reveal ----------
   Elements with the "reveal" class fade in the first time
   they appear on screen. IntersectionObserver is a built-in
   browser tool that tells us when an element enters the view. */
var revealElements = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // only animate once
            }
        });
    }, { threshold: 0.15 }); // start when 15% of the element is visible

    revealElements.forEach(function (element) {
        revealObserver.observe(element);
    });
} else {
    // Older browsers: show everything straight away
    revealElements.forEach(function (element) {
        element.classList.add('visible');
    });
}


/* ---------- 7. Contact form validation ----------
   Checks each field and shows a message next to any that are wrong.
   This is a front-end check only. The form does NOT send messages
   anywhere, because there is no server or email service connected. */
var contactForm = document.getElementById('contactForm');
var formStatus = document.getElementById('formStatus');

// Each field: the input element, its error message element and its rule
var fields = {
    name: {
        input: document.getElementById('name'),
        error: document.getElementById('nameError'),
        check: function (value) {
            if (value.trim().length < 2) {
                return 'Please enter your full name.';
            }
            return '';
        }
    },
    email: {
        input: document.getElementById('email'),
        error: document.getElementById('emailError'),
        check: function (value) {
            // A simple pattern: text, then @, then text, then a dot and more text
            var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!pattern.test(value.trim())) {
                return 'Please enter a valid email address.';
            }
            return '';
        }
    },
    phone: {
        input: document.getElementById('phone'),
        error: document.getElementById('phoneError'),
        check: function (value) {
            // Phone is optional: only check it if something was typed
            if (value.trim() === '') {
                return '';
            }
            var phonePattern = /^[0-9+\-\s]{7,15}$/;
            if (!phonePattern.test(value.trim())) {
                return 'Please enter a valid phone number (digits only, 7 to 15 characters).';
            }
            return '';
        }
    },
    subject: {
        input: document.getElementById('subject'),
        error: document.getElementById('subjectError'),
        check: function (value) {
            if (value === '') {
                return 'Please choose a subject.';
            }
            return '';
        }
    },
    message: {
        input: document.getElementById('message'),
        error: document.getElementById('messageError'),
        check: function (value) {
            if (value.trim().length < 10) {
                return 'Please write at least 10 characters.';
            }
            return '';
        }
    }
};

// Checks one field, shows or clears its message, and returns true if it is valid
function validateField(fieldName) {
    var field = fields[fieldName];
    var message = field.check(field.input.value);

    field.error.textContent = message;
    if (message === '') {
        field.input.classList.remove('invalid');
        return true;
    }
    field.input.classList.add('invalid');
    return false;
}

// Runs every check. Returns true only if all fields are valid.
function validateForm() {
    var allValid = true;
    var firstInvalid = null;

    Object.keys(fields).forEach(function (fieldName) {
        if (!validateField(fieldName)) {
            allValid = false;
            if (firstInvalid === null) {
                firstInvalid = fields[fieldName].input;
            }
        }
    });

    // Move the cursor to the first problem so the visitor can fix it
    if (firstInvalid !== null) {
        firstInvalid.focus();
    }
    return allValid;
}

// When a field is changed, check it again so the error clears as soon as it is fixed
Object.keys(fields).forEach(function (fieldName) {
    fields[fieldName].input.addEventListener('input', function () {
        validateField(fieldName);
    });
});

contactForm.addEventListener('submit', function (event) {
    // Stop the browser from reloading the page
    event.preventDefault();

    if (!validateForm()) {
        formStatus.hidden = true;
        return;
    }

    // All checks passed. Be honest: nothing is sent yet.
    formStatus.textContent = 'Thank you. Your details look correct, but this form is not connected to a server yet, so your message has not been sent.';
    formStatus.hidden = false;
    contactForm.reset();
});

// Clear all messages when the form is reset
contactForm.addEventListener('reset', function () {
    Object.keys(fields).forEach(function (fieldName) {
        fields[fieldName].error.textContent = '';
        fields[fieldName].input.classList.remove('invalid');
    });
    formStatus.hidden = true;
});