# 🎉 Alex Fest - Invitación Digital

Una invitación HTML moderna y responsive para celebrar tu cumpleaños número 20.

## 📱 Características

- ✨ Diseño moderno con tema rojo/negro
- 📱 Completamente responsive (se ve bien en móviles)
- 🎯 Botones de confirmación vía WhatsApp
- 🎨 Animaciones y efectos visuales
- 🔗 Fácil de compartir mediante enlace

## 🛠️ Configuración

### 1. Personalizar tu número de WhatsApp

Abre el archivo `script.js` y cambia esta línea:

```javascript
const WHATSAPP_NUMBER = "521234567890"; // Reemplaza con tu número
```

**Importante:** Usa el formato internacional:
- México: `52` + número (ej: `5215551234567`)
- España: `34` + número (ej: `34612345678`)
- Argentina: `54` + número (ej: `5491123456789`)

### 2. Personalizar los detalles del evento

En el archivo `index.html`, puedes modificar:

- **Fecha y hora:** Líneas 32-35
- **Dirección:** Líneas 36-38
- **Edad:** Línea 25 (cambia el "20")

### 3. Personalizar mensajes de WhatsApp

En `script.js`, puedes cambiar los mensajes que se envían:

```javascript
const messages = {
    yes: "Tu mensaje personalizado para confirmar asistencia",
    no: "Tu mensaje personalizado para declinar"
};
```

## 🚀 Cómo usar

### Opción 1: Hosting gratuito (Recomendado)

1. **Netlify Drop:**
   - Ve a [netlify.com/drop](https://netlify.com/drop)
   - Arrastra toda la carpeta del proyecto
   - Obtendrás un enlace como: `https://amazing-name-123456.netlify.app`

2. **GitHub Pages:**
   - Sube los archivos a un repositorio de GitHub
   - Activa GitHub Pages en la configuración
   - Tu enlace será: `https://tu-usuario.github.io/nombre-repo`

3. **Vercel:**
   - Ve a [vercel.com](https://vercel.com)
   - Conecta tu repositorio de GitHub
   - Deploy automático

### Opción 2: Servidor local (Para pruebas)

```bash
# Si tienes Python instalado:
python -m http.server 8000

# Si tienes Node.js:
npx serve .

# Luego abre: http://localhost:8000 
```

## 📤 Compartir la invitación

Una vez que tengas tu enlace, puedes:

1. **WhatsApp:** Envía el enlace directamente
2. **Redes sociales:** Comparte el enlace con un mensaje
3. **Email:** Incluye el enlace en un correo
4. **QR Code:** Genera un código QR del enlace

### Generar código QR

Usa servicios como:
- [qr-code-generator.com](https://www.qr-code-generator.com)
- [qrcode.com](https://www.qrcode.com)

## 🎨 Personalización adicional

### Cambiar colores

En `styles.css`, busca estas líneas para cambiar el tema de colores:

```css
/* Fondo principal */
background: linear-gradient(135deg, #8B0000 0%, #DC143C 30%, #B22222 70%, #8B0000 100%);

/* Botón "Sí asistiré" */
.yes-btn {
    background: linear-gradient(135deg, #28a745, #20c997);
}

/* Botón "No podré asistir" */
.no-btn {
    background: linear-gradient(135deg, #dc3545, #fd7e14);
}
```

### Cambiar fuentes

Las fuentes actuales son:
- **Títulos:** Bebas Neue (Google Fonts)
- **Texto:** Roboto (Google Fonts)

Para cambiar, modifica el enlace en `index.html` línea 7.

## 📱 Compatibilidad

- ✅ Chrome, Firefox, Safari, Edge
- ✅ iOS Safari, Chrome Mobile
- ✅ Android Chrome, Samsung Internet
- ✅ Responsive design (320px - 1920px+)

## 🆘 Solución de problemas

### Los botones de WhatsApp no funcionan
- Verifica que el número esté en formato internacional
- Asegúrate de que WhatsApp esté instalado en el dispositivo

### La página no se ve bien en móvil
- Verifica que tengas la etiqueta viewport en el HTML
- Los estilos responsive están incluidos

### No puedo subir a un hosting
- Intenta con Netlify Drop (más fácil)
- Verifica que todos los archivos estén en la misma carpeta

## 📞 Soporte

Si necesitas ayuda adicional, puedes:
1. Revisar la consola del navegador (F12) para errores
2. Verificar que todos los archivos estén en la misma carpeta
3. Probar primero en local antes de subir a hosting

¡Que tengas una fiesta increíble! 🎂🎉

