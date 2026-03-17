// CREAR COPOS DE NIEVE
function createSnowflakes() {
    const snowContainer = document.getElementById('snowContainer');
    const numberOfSnowflakes = 50;

    for (let i = 0; i < numberOfSnowflakes; i++) {
        const snowflake = document.createElement('div');
        snowflake.classList.add('snowflake');
        
        // Tamaño aleatorio
        const size = Math.random() * 5 + 3;
        snowflake.style.width = size + 'px';
        snowflake.style.height = size + 'px';
        
        // Posición horizontal aleatoria
        snowflake.style.left = Math.random() * 100 + '%';
        
        // Duración aleatoria
        const duration = Math.random() * 10 + 10;
        snowflake.style.animationDuration = duration + 's';
        
        // Retraso aleatorio
        const delay = Math.random() * 5;
        snowflake.style.animationDelay = delay + 's';
        
        // Opacidad aleatoria
        snowflake.style.opacity = Math.random() * 0.5 + 0.5;
        
        snowContainer.appendChild(snowflake);
    }
}

// CONTADOR REGRESIVO
function updateCountdown() {
    // Fecha del evento: 15 de Diciembre de 2026
    const eventDate = new Date('December 15, 2026 19:00:00').getTime();
    
    const countdownInterval = setInterval(function() {
        const now = new Date().getTime();
        const timeRemaining = eventDate - now;
        
        // Calcular tiempos
        const days = Math.floor(timeRemaining / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeRemaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeRemaining % (1000 * 60)) / 1000);
        
        // Actualizar elementos
        document.getElementById('days').textContent = days;
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
        
        // Detener cuando llegue la fecha
        if (timeRemaining < 0) {
            clearInterval(countdownInterval);
            document.getElementById('days').textContent = '0';
            document.getElementById('hours').textContent = '00';
            document.getElementById('minutes').textContent = '00';
            document.getElementById('seconds').textContent = '00';
        }
    }, 1000);
}

// MANEJO DEL FORMULARIO RSVP
function handleRSVPForm() {
    const form = document.getElementById('rsvpForm');
    const formMessage = document.getElementById('formMessage');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Obtener datos del formulario
        const formData = new FormData(form);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            guests: formData.get('guests'),
            attendance: formData.get('attendance'),
            message: formData.get('message')
        };
        
        // Validación básica
        if (!data.name || !data.email || !data.attendance || !data.guests) {
            showFormMessage('Por favor completa todos los campos requeridos', 'error');
            return;
        }
        
        // Guardar en localStorage (simulación de envío)
        try {
            let responses = JSON.parse(localStorage.getItem('rsvpResponses')) || [];
            responses.push({
                ...data,
                timestamp: new Date().toISOString()
            });
            localStorage.setItem('rsvpResponses', JSON.stringify(responses));
            
            // Mensaje de éxito
            showFormMessage('¡Confirmación recibida! Gracias por tu respuesta. 🎉', 'success');
            
            // Limpiar formulario
            form.reset();
            
            // Ocultar mensaje después de 5 segundos
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 5000);
            
        } catch (error) {
            showFormMessage('Error al enviar la confirmación. Intenta nuevamente.', 'error');
        }
    });
}

function showFormMessage(message, type) {
    const formMessage = document.getElementById('formMessage');
    formMessage.textContent = message;
    formMessage.className = 'form-message ' + type;
    formMessage.style.display = 'block';
}

// MÚSICA DE FONDO (opcional)
function initializeBackgroundMusic() {
    const audio = document.getElementById('backgroundMusic');
    if (audio) {
        // Intentar reproducir con audio mutado primero (política de navegadores)
        audio.muted = true;
        audio.play().catch(() => {
            // Si falla, dejar que el usuario lo active manualmente
            console.log('Música de fondo no se reprodujo automáticamente');
        });
        
        // Permitir que el usuario desmute
        document.addEventListener('click', function() {
            if (audio.muted) {
                audio.muted = false;
                audio.play();
            }
        }, { once: true });
    }
}

// SCROLL SUAVE (ya está en CSS, pero podemos mejorar con JS)
function smoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
}

// EFECTO DE APARICIÓN AL SCROLL
function observeElements() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });

    // Observar todas las secciones y elementos
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0.8';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(section);
    });
}

// EFECTOS DE GLOW EN ELEMENTOS INTERACTIVOS
function addGlowEffects() {
    // Agregar efecto glow a elementos con hover
    const glowElements = document.querySelectorAll('.detail-card, .dress-card, .countdown-item');
    
    glowElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 0 40px rgba(212, 175, 55, 0.6), 0 0 20px rgba(179, 229, 252, 0.4)';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.boxShadow = '0 0 20px rgba(179, 229, 252, 0.2), inset 0 0 20px rgba(255, 255, 255, 0.05)';
        });
    });
}

// FUNCIÓN PARA VERIFICAR RSVP (mostrar en consola o panel)
function getRSVPData() {
    const responses = JSON.parse(localStorage.getItem('rsvpResponses')) || [];
    console.log('Respuestas RSVP:', responses);
    return responses;
}

// Mostrar resumen de confirmaciones (opcional)
function showRSVPSummary() {
    const responses = getRSVPData();
    const confirmed = responses.filter(r => r.attendance === 'si').length;
    const declined = responses.filter(r => r.attendance === 'no').length;
    
    console.log(`
        === RESUMEN DE RSVP ===
        Confirmados: ${confirmed}
        Declinados: ${declined}
        Total: ${responses.length}
    `);
}

// INICIALIZAR TODO AL CARGAR
document.addEventListener('DOMContentLoaded', function() {
    // Crear copos de nieve
    createSnowflakes();
    
    // Iniciar contador regresivo
    updateCountdown();
    
    // Manejo del formulario RSVP
    handleRSVPForm();
    
    // Inicializar música de fondo
    initializeBackgroundMusic();
    
    // Scroll suave
    smoothScroll();
    
    // Observar elementos para animaciones
    observeElements();
    
    // Agregar efectos de brillo
    addGlowEffects();
    
    // Log de RSVP (opcional)
    console.log('Invitación cargada correctamente');
});

// FUNCIÓN ADICIONAL: Expandir foto en modal (opcional)
function enablePhotoExpansion() {
    const photoFrame = document.querySelector('.photo-frame');
    if (photoFrame) {
        photoFrame.addEventListener('click', function() {
            // Crear modal
            const modal = document.createElement('div');
            modal.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.9);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 1000;
                cursor: pointer;
            `;
            
            const img = document.createElement('img');
            img.src = photoFrame.querySelector('img').src;
            img.style.cssText = `
                max-width: 90%;
                max-height: 90%;
                border-radius: 10px;
                box-shadow: 0 0 50px rgba(212, 175, 55, 0.8);
            `;
            
            modal.appendChild(img);
            document.body.appendChild(modal);
            
            // Cerrar modal
            modal.addEventListener('click', function() {
                modal.remove();
            });
        });
    }
}

// Ejecutar expansión de foto cuando esté listo
document.addEventListener('DOMContentLoaded', enablePhotoExpansion);
