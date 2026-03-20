// Crear copos de nieve (página principal)
function createSnowflakes() {
    const container = document.getElementById('snowfall');
    const flakes = '❄✻✼❅❆✽❉';
    const flakeCount = 50;

    for (let i = 0; i < flakeCount; i++) {
        const flake = document.createElement('span');
        flake.className = 'snowflake';
        flake.textContent = flakes[Math.floor(Math.random() * flakes.length)];
        flake.style.left = Math.random() * 100 + '%';
        flake.style.animationDuration = (Math.random() * 10 + 10) + 's';
        flake.style.animationDelay = Math.random() * 5 + 's';
        flake.style.fontSize = (Math.random() * 1 + 0.8) + 'em';
        flake.style.opacity = Math.random() * 0.5 + 0.5;
        container.appendChild(flake);
    }
}
createSnowflakes();

// Countdown
function updateCountdown() {
    const targetDate = new Date('2026-04-18T18:00:00').getTime();
    const now = new Date().getTime();
    const diff = targetDate - now;

    if (diff <= 0) {
        document.getElementById('days').textContent = '00';
        document.getElementById('hours').textContent = '00';
        document.getElementById('mins').textContent = '00';
        document.getElementById('secs').textContent = '00';
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('mins').textContent = String(mins).padStart(2, '0');
    document.getElementById('secs').textContent = String(secs).padStart(2, '0');
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Música
const audio = document.getElementById('bgMusic');
audio.volume = 0.4;
const musicToggle = document.getElementById('musicToggle');
const playIcon = document.getElementById('playIcon');
const pauseIcon = document.getElementById('pauseIcon');

musicToggle.addEventListener('click', () => {
    if (audio.paused) {
        audio.play().catch(e => console.log('Autoplay bloqueado:', e));
        playIcon.style.display = 'none';
        pauseIcon.style.display = 'block';
    } else {
        audio.pause();
        playIcon.style.display = 'block';
        pauseIcon.style.display = 'none';
    }
});

// Intentar reproducción automática (puede ser bloqueada por el navegador)
window.addEventListener('load', () => {
    audio.play().then(() => {
        playIcon.style.display = 'none';
        pauseIcon.style.display = 'block';
    }).catch(() => { });
});

// Formulario RSVP
const rsvpForm = document.getElementById('rsvpForm');
const scriptURL = 'https://script.google.com/macros/s/AKfycbwotjbEEA7U_5gaJZ4HeXVNFdXova7cJCzYfEUvHb6PnTpMYAE_Bt79XsRvmANL6ji-zw/exec';

if (rsvpForm) {
    rsvpForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const submitBtn = rsvpForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        // Estado de carga
        submitBtn.disabled = true;
        submitBtn.textContent = 'Enviando...';

        const formData = new FormData(rsvpForm);
        
        // Usamos mode: 'no-cors' para evitar problemas de redirección con Google Apps Script.
        // Importante: con no-cors no podemos leer la respuesta del servidor, pero los datos llegarán a la hoja.
        fetch(scriptURL, {
            method: 'POST',
            mode: 'no-cors',
            body: formData
        })
        .then(() => {
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
            
            alert('¡Gracias por confirmar tu asistencia! Te esperamos en este día especial.');
            rsvpForm.reset();
        })
        .catch(error => {
            console.error('Error!', error.message);
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
            alert('Hubo un problema al conectar con el servidor. Sin embargo, si viste el botón de "Enviando", es probable que tu respuesta se haya guardado.');
        });
    });
}

// Smooth scroll para enlaces internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
    });
});

// Lógica del Video Introductorio y Dolly Zoom
const introScreen = document.getElementById('intro-screen');
const introOverlay = document.getElementById('introOverlay');
const introVideo = document.getElementById('introVideo');
const startBtn = document.getElementById('startExperienceBtn');
const heroContent = document.querySelector('.hero-content');
const heroImg = document.querySelector('.photo-frame img');

if (startBtn && introVideo) {
    startBtn.addEventListener('click', () => {
        introOverlay.classList.add('hidden');
        introVideo.play().catch(e => console.error('Video error:', e));
    });

    introVideo.addEventListener('ended', () => {
        introScreen.classList.add('hidden');
        
        // Iniciar efecto Dolly Zoom
        if (heroContent && heroImg) {
            heroContent.classList.add('dolly-zoom-container');
            heroImg.classList.add('dolly-zoom-subject');
        }
        
        // Iniciar música de fondo
        audio.play().then(() => {
            playIcon.style.display = 'none';
            pauseIcon.style.display = 'block';
        }).catch(() => {});
        
        // Remover el screen después de la transición para liberar recursos
        setTimeout(() => introScreen.remove(), 1000);
    });
}