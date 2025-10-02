// Configuración de WhatsApp
const WHATSAPP_NUMBER = "526145021132"; // Tu número de WhatsApp con código de país de México

/**
 * Función para confirmar asistencia vía WhatsApp
 * @param {boolean} willAttend - true si asistirá, false si no
 */
function confirmAttendance(willAttend) {
    const messages = {
        yes: "¡Hola Alex! Confirmo mi asistencia al Alex Fest el 01 de noviembre. ¡Ahí estaré para celebrar tus 20 años! 🎉🥳",
        no: "Hola Alex, lamentablemente no podré asistir al Alex Fest el 01 de noviembre. ¡Que tengas una celebración increíble! 🎂💔"
    };
    
    const message = willAttend ? messages.yes : messages.no;
    
    // Detectar si es móvil o desktop para usar la URL correcta
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    let whatsappURL;
    if (isMobile) {
        // Para móviles, usar el esquema whatsapp://
        whatsappURL = `whatsapp://send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(message)}`;
    } else {
        // Para desktop, usar wa.me con parámetros adicionales
        whatsappURL = `https://web.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(message)}&app_absent=0`;
    }
    
    // Mostrar confirmación visual primero
    showConfirmation(willAttend);
    
    // Pequeño delay para que el usuario vea la confirmación
    setTimeout(() => {
        // Intentar abrir WhatsApp
        const newWindow = window.open(whatsappURL, '_blank');
        
        // Si no se puede abrir (bloqueador de pop-ups), mostrar alternativa
        if (!newWindow || newWindow.closed || typeof newWindow.closed == 'undefined') {
            showAlternativeMethod(message, willAttend);
        }
    }, 500);
}

/**
 * Mostrar método alternativo cuando WhatsApp no se abre automáticamente
 * @param {string} message - El mensaje a enviar
 * @param {boolean} willAttend - true si asistirá, false si no
 */
function showAlternativeMethod(message, willAttend) {
    const notification = document.createElement('div');
    notification.className = 'alternative-notification';
    notification.innerHTML = `
        <div class="alternative-content">
            <h3>${willAttend ? '✅' : '❌'} Confirmación de Asistencia</h3>
            <p>Copia este mensaje y envíalo por WhatsApp:</p>
            <div class="message-box">
                <p class="message-text">${message}</p>
                <button class="copy-btn" onclick="copyMessage('${message.replace(/'/g, "\\'")}')">📋 Copiar</button>
            </div>
            <div class="manual-options">
                <a href="https://wa.me/${WHATSAPP_NUMBER}" target="_blank" class="manual-link">
                    📱 Abrir WhatsApp manualmente
                </a>
                <button class="close-btn" onclick="closeAlternative()">❌ Cerrar</button>
            </div>
        </div>
    `;
    
    // Estilos para la notificación alternativa
    notification.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
        animation: fadeIn 0.3s ease-out;
    `;
    
    // Agregar estilos CSS para la notificación
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        .alternative-content {
            background: linear-gradient(135deg, #8B0000, #DC143C);
            color: white;
            padding: 30px;
            border-radius: 15px;
            max-width: 500px;
            width: 100%;
            text-align: center;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
        }
        .alternative-content h3 {
            font-family: 'Bebas Neue', cursive;
            font-size: 1.5rem;
            margin-bottom: 15px;
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
        }
        .message-box {
            background: rgba(0, 0, 0, 0.3);
            padding: 15px;
            border-radius: 10px;
            margin: 15px 0;
            border: 1px solid rgba(255, 255, 255, 0.2);
        }
        .message-text {
            font-size: 0.9rem;
            line-height: 1.4;
            margin-bottom: 10px;
            word-wrap: break-word;
        }
        .copy-btn, .manual-link, .close-btn {
            display: inline-block;
            padding: 10px 20px;
            margin: 5px;
            border: none;
            border-radius: 25px;
            text-decoration: none;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        .copy-btn {
            background: linear-gradient(135deg, #28a745, #20c997);
            color: white;
        }
        .manual-link {
            background: linear-gradient(135deg, #007bff, #0056b3);
            color: white;
        }
        .close-btn {
            background: linear-gradient(135deg, #dc3545, #c82333);
            color: white;
        }
        .copy-btn:hover, .manual-link:hover, .close-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
        }
        .manual-options {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 10px;
            margin-top: 15px;
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Hacer la notificación global para poder cerrarla
    window.currentAlternativeNotification = notification;
}

/**
 * Copiar mensaje al portapapeles
 * @param {string} message - Mensaje a copiar
 */
function copyMessage(message) {
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(message).then(() => {
            showCopySuccess();
        }).catch(() => {
            fallbackCopyTextToClipboard(message);
        });
    } else {
        fallbackCopyTextToClipboard(message);
    }
}

/**
 * Cerrar notificación alternativa
 */
function closeAlternative() {
    if (window.currentAlternativeNotification) {
        window.currentAlternativeNotification.style.animation = 'fadeIn 0.3s ease-out reverse';
        setTimeout(() => {
            if (window.currentAlternativeNotification && window.currentAlternativeNotification.parentNode) {
                window.currentAlternativeNotification.parentNode.removeChild(window.currentAlternativeNotification);
            }
            window.currentAlternativeNotification = null;
        }, 300);
    }
}

/**
 * Mostrar confirmación de copia exitosa
 */
function showCopySuccess() {
    const successMsg = document.createElement('div');
    successMsg.innerHTML = '✅ ¡Mensaje copiado! Ahora pégalo en WhatsApp';
    successMsg.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(135deg, #28a745, #20c997);
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        z-index: 10001;
        font-weight: 600;
        animation: slideDown 0.3s ease-out;
    `;
    
    document.body.appendChild(successMsg);
    
    setTimeout(() => {
        if (successMsg.parentNode) {
            successMsg.parentNode.removeChild(successMsg);
        }
    }, 3000);
}

/**
 * Mostrar confirmación visual después de hacer clic
 * @param {boolean} willAttend - true si asistirá, false si no
 */
function showConfirmation(willAttend) {
    const confirmationMessages = {
        yes: "¡Genial! Te estoy redirigiendo a WhatsApp para confirmar tu asistencia 🎉",
        no: "Entendido. Te estoy redirigiendo a WhatsApp para confirmar 💔"
    };
    
    const message = willAttend ? confirmationMessages.yes : confirmationMessages.no;
    
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <div class="notification-content">
            <span>${willAttend ? '✅' : '❌'}</span>
            <p>${message}</p>
        </div>
    `;
    
    // Agregar estilos para la notificación
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: ${willAttend ? 'linear-gradient(135deg, #28a745, #20c997)' : 'linear-gradient(135deg, #dc3545, #fd7e14)'};
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
        z-index: 1000;
        animation: slideDown 0.3s ease-out;
        font-family: 'Roboto', sans-serif;
        font-weight: 500;
        text-align: center;
        max-width: 90%;
    `;
    
    // Agregar animación CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideDown {
            from {
                opacity: 0;
                transform: translateX(-50%) translateY(-20px);
            }
            to {
                opacity: 1;
                transform: translateX(-50%) translateY(0);
            }
        }
        .notification-content {
            display: flex;
            align-items: center;
            gap: 10px;
        }
        .notification-content span {
            font-size: 1.2rem;
        }
        .notification-content p {
            margin: 0;
            font-size: 0.9rem;
        }
    `;
    document.head.appendChild(style);
    
    // Mostrar notificación
    document.body.appendChild(notification);
    
    // Remover notificación después de 4 segundos
    setTimeout(() => {
        notification.style.animation = 'slideDown 0.3s ease-out reverse';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

/**
 * Función para copiar el enlace de la invitación
 */
function copyInvitationLink() {
    const url = window.location.href;
    
    if (navigator.clipboard && window.isSecureContext) {
        // Usar la API moderna de clipboard
        navigator.clipboard.writeText(url).then(() => {
            showCopyConfirmation();
        }).catch(() => {
            fallbackCopyTextToClipboard(url);
        });
    } else {
        // Fallback para navegadores más antiguos
        fallbackCopyTextToClipboard(url);
    }
}

/**
 * Método alternativo para copiar texto
 * @param {string} text - Texto a copiar
 */
function fallbackCopyTextToClipboard(text) {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.top = "0";
    textArea.style.left = "0";
    textArea.style.position = "fixed";
    
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
        document.execCommand('copy');
        showCopyConfirmation();
    } catch (err) {
        console.error('Error al copiar:', err);
        alert('No se pudo copiar el enlace. Por favor, copia la URL manualmente.');
    }
    
    document.body.removeChild(textArea);
}

/**
 * Mostrar confirmación de copia
 */
function showCopyConfirmation() {
    const notification = document.createElement('div');
    notification.innerHTML = '📋 ¡Enlace copiado al portapapeles!';
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(135deg, #17a2b8, #20c997);
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        box-shadow: 0 3px 10px rgba(0, 0, 0, 0.3);
        z-index: 1000;
        font-family: 'Roboto', sans-serif;
        font-weight: 500;
        animation: fadeInUp 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'fadeInUp 0.3s ease-out reverse';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 2000);
}

// Agregar animación para la confirmación de copia
const copyStyle = document.createElement('style');
copyStyle.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateX(-50%) translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
    }
`;
document.head.appendChild(copyStyle);

// Agregar funcionalidad para compartir (si está disponible)
if (navigator.share) {
    window.shareInvitation = function() {
        navigator.share({
            title: 'Alex Fest - Cumpleaños 20',
            text: '¡Estás invitado al Alex Fest! Celebremos juntos mis 20 años 🎉',
            url: window.location.href
        }).catch(console.error);
    };
}

// Inicialización cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    console.log('🎉 Invitación Alex Fest cargada correctamente');
    
    // Agregar efecto de partículas (opcional)
    createParticles();
});

/**
 * Crear efecto de partículas de fondo (opcional)
 */
function createParticles() {
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles-container';
    particlesContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1;
        overflow: hidden;
    `;
    
    // Crear partículas
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 50%;
            animation: float ${3 + Math.random() * 4}s ease-in-out infinite;
            animation-delay: ${Math.random() * 2}s;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
        `;
        particlesContainer.appendChild(particle);
    }
    
    document.body.appendChild(particlesContainer);
}
