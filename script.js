// Countdown Timer
const countdownDate = new Date('September 26, 2026 20:00:00').getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = countdownDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById('days').innerText = String(days).padStart(2, '0');
    document.getElementById('hours').innerText = String(hours).padStart(2, '0');
    document.getElementById('minutes').innerText = String(minutes).padStart(2, '0');
    document.getElementById('seconds').innerText = String(seconds).padStart(2, '0');

    if (distance < 0) {
        clearInterval(countdownInterval);
        document.querySelector('.countdown').innerHTML = '¡El evento ha comenzado!';
        document.querySelector('.countdown').style.fontSize = '2rem';
        document.querySelector('.countdown').style.fontWeight = 'bold';
        document.querySelector('.countdown').style.color = 'var(--color-tertiary)';
    }
}

const countdownInterval = setInterval(updateCountdown, 1000);
updateCountdown(); // Initial call to display immediately


// Automatic Image Carousel
const carouselTrack = document.querySelector('.carousel-track');
const images = Array.from(carouselTrack.children);
let currentIndex = 0;
let slideInterval;

function moveToSlide(index) {
    if (images.length === 0) return; // Prevent errors if no images
    const carouselContainerWidth = carouselTrack.parentElement.offsetWidth;
    const offset = -index * carouselContainerWidth;
    carouselTrack.style.transform = `translateX(${offset}px)`;
    currentIndex = index;
}

function startCarousel() {
    // Clear any existing interval to prevent duplicates
    clearInterval(slideInterval);
    
    slideInterval = setInterval(() => {
        currentIndex = (currentIndex + 1) % images.length;
        moveToSlide(currentIndex);
    }, 1000); // Change image every 1 second
}

// Re-calculate width and restart carousel on resize to handle responsiveness
window.addEventListener('resize', () => {
    moveToSlide(currentIndex); // Adjust current slide position immediately
    startCarousel(); // Restart carousel with new dimensions
});

// Initial call
window.addEventListener('load', () => {
    moveToSlide(0); // Ensure first image is shown correctly on load
    if (images.length > 1) { // Only start carousel if there's more than one image
        startCarousel();
    }
});

// Background Music Control
const backgroundMusic = document.getElementById('backgroundMusic');
const musicToggleBtn = document.getElementById('musicToggle');
const musicIcon = musicToggleBtn.querySelector('i');

// Set initial state: muted, and attempt to play (browsers usually block autoplay with sound)
backgroundMusic.muted = true;
backgroundMusic.play().catch(error => {
    console.log("Autoplay was prevented. User will need to interact to play music.", error);
});

musicToggleBtn.addEventListener('click', () => {
    if (backgroundMusic.muted) {
        backgroundMusic.muted = false;
        // If it was paused and muted, play it. If it was already playing muted, just unmute.
        if (backgroundMusic.paused) {
            backgroundMusic.play().catch(error => {
                console.log("Play failed after user interaction:", error);
                // Fallback for strict browsers: prompt user if necessary or simply unmute
            });
        }
        musicIcon.classList.remove('fa-volume-mute');
        musicIcon.classList.add('fa-volume-up');
    } else {
        backgroundMusic.muted = true;
        musicIcon.classList.remove('fa-volume-up');
        musicIcon.classList.add('fa-volume-mute');
    }
});

// RSVP Modal Logic
const rsvpModal = document.getElementById('rsvpModal');
const confirmarBtnHero = document.getElementById('confirmarBtnHero');
const confirmarBtnFinal = document.getElementById('confirmarBtnFinal');
const closeBtn = rsvpModal.querySelector('.close-btn');
const rsvpForm = document.getElementById('rsvpForm');
const modalMessage = document.getElementById('modalMessage');

function openModal() {
    rsvpModal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent scrolling while modal is open
    // Clear previous form data and messages
    rsvpForm.reset();
    modalMessage.textContent = '';
}

function closeModal() {
    rsvpModal.classList.remove('active');
    document.body.style.overflow = ''; // Restore scrolling
}

confirmarBtnHero.addEventListener('click', openModal);
// Agregar listener sólo si el botón existe (se eliminó la instancia encima de Instagram/Spotify)
if (confirmarBtnFinal) {
    confirmarBtnFinal.addEventListener('click', openModal);
}

closeBtn.addEventListener('click', closeModal);

// Close modal if clicking outside the content
rsvpModal.addEventListener('click', (event) => {
    if (event.target === rsvpModal) {
        closeModal();
    }
});

rsvpForm.addEventListener('submit', (event) => {
    event.preventDefault(); // Prevent default form submission

    const attendeeName = document.getElementById('attendeeName').value;
    const attendance = document.querySelector('input[name="attendance"]:checked');

    if (attendeeName && attendance) {
        const message = attendance.value === 'yes'
            ? `¡Gracias, ${attendeeName}! Tu asistencia ha sido confirmada.`
            : `Gracias, ${attendeeName}. Lamentamos que no puedas asistir.`;
        
        modalMessage.textContent = message;
        modalMessage.style.color = attendance.value === 'yes' ? 'var(--color-primary)' : 'var(--color-tertiary)';
        
        // Optionally, you can send this data to a server here.
        console.log('RSVP Data:', {
            name: attendeeName,
            status: attendance.value
        });

        // Clear the form after a short delay and close the modal
        setTimeout(() => {
            closeModal();
            modalMessage.textContent = ''; // Clear message after modal closes
        }, 3000); // Close after 3 seconds
        
    } else {
        modalMessage.textContent = 'Por favor, completa todos los campos.';
        modalMessage.style.color = 'red';
    }
});