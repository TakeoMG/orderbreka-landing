# Orderbreka POS - Landing Page de Alta Resiliencia Anti-DDoS

Landing page promocional provisional para **Orderbreka POS**, diseñada con un enfoque **Security-First** y arquitectura **JAMstack estática** para garantizar máxima resiliencia contra ataques de denegación de servicio (DDoS Capas 3, 4 y 7), inyecciones y rastreos maliciosos de bots.

---

## 🛡️ Principios de Arquitectura y Seguridad Cloud

### 1. Inmunidad a Capa 7 DDoS (Cero SSR)
- **Zero Server-Side Compute**: Al prescindir completamente de renderizado en servidor (Node.js/SSR/PHP), no existen pools de conexiones a base de datos, bucles de eventos bloqueados ni agotamiento de CPU/RAM durante picos de tráfico masivo o ataques HTTP flood.
- **Distribución en Edge (Google Anycast CDN)**: La página se sirve desde más de 100 puntos de presencia (PoPs) globales de Google Cloud con caché perimetral instantánea.

### 2. Mitigación de Capas 3 y 4 DDoS
- El tráfico entrante es absorbido por la red Anycast multi-Tbps de Google Cloud, neutralizando por diseño ataques SYN flood, inundaciones UDP y amplificaciones DNS antes de alcanzar cualquier infraestructura crítica.

### 3. Cabeceras de Seguridad Estrictas (`firebase.json`)
- **`Content-Security-Policy (CSP)`**: Restringe la ejecución de scripts y estilos exclusivamente a orígenes autorizados (`'self'`, Google, Wompi, Cloudflare Turnstile). Bloquea conexiones externas no deseadas.
- **`X-Frame-Options: DENY`**: Mitiga ataques de Clickjacking impidiendo que la landing page sea embebida en un `<iframe>`.
- **`X-Content-Type-Options: nosniff`**: Previene ataques de confusión de tipo MIME.
- **`Strict-Transport-Security (HSTS)`**: Forzado de HTTPS estricto con `max-age=31536000; includeSubDomains; preload`.
- **`Referrer-Policy: strict-origin-when-cross-origin`**: Protege la fuga de metadatos de referencia en solicitudes cruzadas.
- **`Permissions-Policy`**: Deshabilita acceso a micrófono, cámara y geolocalización.

### 4. Defensa Anti-Bot y Anti-Flood en Formularios
- **Tarpit Honeypot**: Campo invisible `company_website_url`. Si un bot de scraping lo llena, el cliente descarta silenciosamente la petición sin alertar al atacante.
- **Time-to-Submit Heuristic**: Si un formulario es enviado en menos de 1.8 segundos tras la carga de la página, se bloquea por considerarse un bot automatizado.
- **Rate Limiting Local**: Cooldown de 60 segundos tras el envío persistido en `sessionStorage`, deshabilitando el botón de envío y mostrando un contador regresivo.
- **Desacoplamiento de Base de Datos**: El formulario no escribe directamente a Firestore/DB; está desacoplado y preparado para invocar una Firebase Cloud Function con validación y reCAPTCHA/Turnstile del lado del servidor.

---

## 🚀 Instrucciones de Despliegue en Firebase Hosting

### Requisitos Previos
1. Node.js instalado en el sistema.
2. Firebase CLI (`firebase-tools`).

### Pasos de Despliegue:

```bash
# 1. Ingresar al directorio del proyecto
cd orderbreka-landing

# 2. Iniciar sesión en Firebase (si no lo has hecho)
firebase login

# 3. Asociar o seleccionar tu proyecto de Firebase
firebase use <ID_DE_TU_PROYECTO_FIREBASE>

# 4. Probar localmente con los headers de seguridad
firebase emulators:start --only hosting

# 5. Desplegar a producción en Firebase Hosting CDN
firebase deploy --only hosting
```

---

## 📁 Estructura del Proyecto

```text
orderbreka-landing/
├── firebase.json       # Configuración de Hosting, Reglas de Caché y Security Headers (CSP, HSTS, DENY)
├── .firebaserc         # Alias de proyectos de Firebase
├── README.md           # Guía de arquitectura y despliegue
└── public/
    ├── index.html      # Marcado HTML5 semántico, accesible y moderno con Tailwind CSS
    └── app.js          # Lógica diferida (defer): Rate limiting, Honeypot, Anti-Bot & Sanitización
```
