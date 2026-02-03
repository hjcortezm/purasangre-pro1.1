# 📱 GUÍA DE INSTALACIÓN - PURASANGRE PRO PWA

## 🎯 ¿Qué es esta PWA?

Una **Progressive Web App (PWA)** que funciona como una aplicación nativa en tu Android:
- ✅ Se instala directamente en tu teléfono
- ✅ Funciona offline (parcialmente)
- ✅ Notificaciones push
- ✅ Acceso desde la pantalla de inicio
- ✅ Experiencia fluida como una app nativa
- ✅ No requiere Google Play Store

---

## 📦 OPCIÓN 1: INSTALACIÓN CON SERVIDOR WEB

### Paso 1: Preparar los archivos

Necesitas un servidor web (Apache, Nginx, o cualquier hosting) con soporte HTTPS.

**¿Por qué HTTPS?** Las PWAs solo funcionan con conexiones seguras.

### Paso 2: Subir archivos al servidor

Sube toda la carpeta PWA a tu servidor:

```
tu-dominio.com/
├── index.html
├── manifest.json
├── sw.js (Service Worker)
├── styles.css
├── app.js
├── offline.html
├── icons/
│   ├── icon-72x72.png
│   ├── icon-96x96.png
│   ├── icon-128x128.png
│   ├── icon-144x144.png
│   ├── icon-152x152.png
│   ├── icon-192x192.png
│   ├── icon-384x384.png
│   └── icon-512x512.png
└── screenshots/
    └── screenshot1.png
```

### Paso 3: Configurar el servidor

Asegúrate de que el servidor sirva los archivos con los headers correctos:

**Para Apache (.htaccess):**
```apache
<IfModule mod_mime.c>
    AddType application/manifest+json .json
    AddType application/javascript .js
</IfModule>

<IfModule mod_headers.c>
    Header set Cache-Control "public, max-age=31536000"
</IfModule>
```

**Para Nginx:**
```nginx
location ~* \.(json|js|css)$ {
    types {
        application/manifest+json json;
        application/javascript js;
    }
    expires 1y;
    add_header Cache-Control "public, immutable";
}
```

### Paso 4: Instalar en Android

1. **Abre Chrome en tu Android**
2. **Navega a tu URL**: `https://tu-dominio.com`
3. **Espera el prompt de instalación** (aparece automáticamente)
4. **O manualmente**: Toca el menú (⋮) → "Agregar a pantalla de inicio"
5. **Confirma la instalación**
6. **¡Listo!** La app aparecerá en tu pantalla de inicio

---

## 📦 OPCIÓN 2: SERVIDOR LOCAL (PARA PRUEBAS)

### Método A: Python Simple Server

```bash
# Python 3
cd pwa_purasangre
python3 -m http.server 8000 --bind 0.0.0.0

# Ahora accede desde tu Android a:
# http://IP-DE-TU-PC:8000
```

### Método B: Node.js con http-server

```bash
# Instalar http-server
npm install -g http-server

# Ejecutar en la carpeta PWA
cd pwa_purasangre
http-server -p 8000 -a 0.0.0.0

# Accede desde Android:
# http://IP-DE-TU-PC:8000
```

### Método C: PHP Built-in Server

```bash
cd pwa_purasangre
php -S 0.0.0.0:8000

# Accede desde Android:
# http://IP-DE-TU-PC:8000
```

**⚠️ IMPORTANTE para servidores locales:**
- Las PWAs requieren HTTPS, pero `localhost` está exento
- En Android, necesitarás acceder vía IP de tu PC
- La instalación puede no funcionar sin HTTPS en producción

---

## 📦 OPCIÓN 3: HOSTING GRATUITO (RECOMENDADO)

### GitHub Pages (GRATIS)

1. **Crea un repositorio en GitHub**
2. **Sube todos los archivos de la PWA**
3. **Activa GitHub Pages:**
   - Settings → Pages
   - Source: main branch
   - Carpeta: / (root)
4. **Tu PWA estará en:**
   `https://tu-usuario.github.io/purasangre-pro/`

### Netlify (GRATIS)

1. **Crea cuenta en** [netlify.com](https://netlify.com)
2. **Arrastra la carpeta PWA** a Netlify Drop
3. **Tu PWA estará disponible** en una URL como:
   `https://purasangre-pro-xxxxx.netlify.app`

### Vercel (GRATIS)

1. **Crea cuenta en** [vercel.com](https://vercel.com)
2. **Importa desde GitHub** o sube directamente
3. **Despliega automáticamente**

### Firebase Hosting (GRATIS)

1. **Instala Firebase CLI:**
   ```bash
   npm install -g firebase-tools
   ```

2. **Inicializa proyecto:**
   ```bash
   cd pwa_purasangre
   firebase login
   firebase init hosting
   ```

3. **Despliega:**
   ```bash
   firebase deploy
   ```

---

## 📱 INSTALACIÓN EN ANDROID

### Método 1: Chrome (Recomendado)

1. Abre **Chrome** en tu Android
2. Ve a la URL de tu PWA
3. Aparecerá un banner: **"Agregar Purasangre Pro a pantalla de inicio"**
4. Toca **"Instalar"**
5. La app se instalará como una app nativa

### Método 2: Manual

1. Abre la PWA en Chrome
2. Toca el **menú (⋮)** en la esquina superior derecha
3. Selecciona **"Agregar a pantalla de inicio"**
4. Personaliza el nombre si quieres
5. Toca **"Agregar"**

### Método 3: Samsung Internet

1. Abre **Samsung Internet**
2. Ve a tu PWA
3. Toca el **menú**
4. Selecciona **"Agregar página a"**
5. Elige **"Pantalla de inicio"**

---

## 🎨 PERSONALIZACIÓN

### Cambiar colores de la marca

Edita `manifest.json`:

```json
{
  "theme_color": "#TU-COLOR-AQUI",
  "background_color": "#TU-COLOR-AQUI"
}
```

### Cambiar íconos

Reemplaza los archivos en la carpeta `icons/`:
- Deben ser PNG
- Tamaños: 72, 96, 128, 144, 152, 192, 384, 512 px
- Formato cuadrado (1:1)

**Herramientas para generar íconos:**
- [PWA Asset Generator](https://github.com/onderceylan/pwa-asset-generator)
- [RealFaviconGenerator](https://realfavicongenerator.net/)
- [Maskable.app](https://maskable.app/)

### Cambiar nombre de la app

Edita `manifest.json`:

```json
{
  "name": "Tu Nombre Completo",
  "short_name": "Nombre Corto"
}
```

---

## 🔧 SOLUCIÓN DE PROBLEMAS

### ❌ "La PWA no se instala"

**Checklist:**
- [ ] ¿Usas HTTPS? (requerido excepto localhost)
- [ ] ¿Existe el archivo `manifest.json`?
- [ ] ¿Existe el archivo `sw.js`?
- [ ] ¿Los íconos están en las carpetas correctas?
- [ ] ¿El manifest.json tiene el formato correcto?

**Verificar en Chrome DevTools:**
1. F12 → Application → Manifest
2. F12 → Application → Service Workers
3. F12 → Lighthouse → PWA audit

### ❌ "El Service Worker no funciona"

```javascript
// Revisa la consola del navegador
// Debe decir: "Service Worker registrado"

// Para forzar actualización:
navigator.serviceWorker.getRegistrations().then(registrations => {
  registrations.forEach(reg => reg.update());
});
```

### ❌ "Los íconos no aparecen"

- Verifica que existen en la carpeta `icons/`
- Verifica las rutas en `manifest.json`
- Los íconos deben ser PNG válidos
- Tamaños mínimos: 192x192 y 512x512

### ❌ "No funciona offline"

El Service Worker cachea automáticamente, pero:
- Primero debes visitar la app online
- Luego podrás usarla offline
- Algunas funciones requieren internet (búsqueda)

---

## 📊 CARACTERÍSTICAS DE LA PWA

### ✅ Funciona Offline
- Ver análisis guardados
- Consultar estadísticas
- Revisar historial
- Ejecutar backtesting

### 📡 Requiere Internet
- Buscar nuevas carreras
- Sincronizar datos
- Recibir alertas en tiempo real
- Actualizar odds

### 🔔 Notificaciones Push
- Oportunidades de valor
- Cambios de odds
- Alertas personalizadas
- Resultados de carreras

---

## 🚀 PRÓXIMOS PASOS

Una vez instalada la PWA:

1. **Configura las alertas** en Ajustes
2. **Permite notificaciones** cuando se te pida
3. **Busca carreras** disponibles
4. **Analiza con IA** las mejores apuestas
5. **Revisa estadísticas** de rendimiento

---

## 📞 SOPORTE TÉCNICO

### Verificar compatibilidad

**Navegadores compatibles:**
- ✅ Chrome 80+
- ✅ Edge 80+
- ✅ Safari 13+ (iOS)
- ✅ Samsung Internet
- ✅ Firefox 90+ (limitado)

**Android mínimo:** Android 5.0 (Lollipop)

### Logs de depuración

Para depurar problemas:

```javascript
// En Chrome DevTools (F12)
// Pestaña: Application → Service Workers
// Ver logs y estado

// En la consola:
navigator.serviceWorker.getRegistrations()
  .then(regs => console.log(regs));
```

---

## 💡 TIPS PRO

### Actualizar la PWA

Las actualizaciones se descargan automáticamente, pero:

```javascript
// Forzar actualización manualmente
// En la consola del navegador:
window.location.reload(true);
```

### Desinstalar la PWA

**En Android:**
1. Mantén presionado el ícono de la app
2. Selecciona "Información de la aplicación"
3. Toca "Desinstalar"

O:
1. Chrome → Menú → Ajustes
2. Sitios → Purasangre Pro
3. "Eliminar"

### Limpiar caché

Desde la app:
- Configuración → "Limpiar Caché"

Desde Chrome:
- Menú → Configuración → Privacidad
- "Borrar datos de navegación"
- Selecciona "Imágenes y archivos en caché"

---

## 📄 ARCHIVOS INCLUIDOS

```
pwa_purasangre/
├── index.html          # Página principal
├── manifest.json       # Configuración PWA
├── sw.js              # Service Worker (offline)
├── app.js             # Lógica de la aplicación
├── styles.css         # Estilos
├── offline.html       # Página sin conexión
├── icons/             # Íconos de diferentes tamaños
│   ├── icon-72x72.png
│   ├── icon-96x96.png
│   ├── icon-128x128.png
│   ├── icon-144x144.png
│   ├── icon-152x152.png
│   ├── icon-192x192.png
│   ├── icon-384x384.png
│   └── icon-512x512.png
├── screenshots/       # Capturas de pantalla
│   └── screenshot1.png
└── GUIA_INSTALACION.md # Este archivo
```

---

## ✨ ¡LISTO!

Tu PWA de Purasangre Pro está lista para usar en Android como una app nativa.

**Recuerda:**
- Funciona mejor con conexión a internet
- Algunas funciones están disponibles offline
- Las notificaciones requieren permiso del usuario
- Se actualiza automáticamente cuando hay nuevas versiones

**¡Buena suerte en el turf! 🏇💰🍀**
