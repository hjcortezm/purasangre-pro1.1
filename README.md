# 🏇 Purasangre Pro - Progressive Web App

## 📱 INSTALACIÓN RÁPIDA EN 3 PASOS

### 1️⃣ Sube a un servidor con HTTPS

Opciones gratuitas recomendadas:
- **GitHub Pages** (gratis, fácil)
- **Netlify** (gratis, arrastra y suelta)
- **Vercel** (gratis, deploy automático)

### 2️⃣ Abre en Chrome Android

```
https://tu-dominio.com/purasangre-pro
```

### 3️⃣ Instala

- Toca "Agregar a pantalla de inicio" cuando aparezca el prompt
- O usa el menú (⋮) → "Agregar a pantalla de inicio"

---

## 🚀 INICIO RÁPIDO PARA DESARROLLADORES

### Servidor local de prueba:

```bash
# Python
cd pwa_purasangre
python3 -m http.server 8000

# Node.js
npx http-server -p 8000

# PHP
php -S localhost:8000
```

Luego abre: `http://localhost:8000`

---

## 📁 ESTRUCTURA DE ARCHIVOS

```
pwa_purasangre/
├── index.html              # App principal
├── manifest.json           # Config PWA
├── sw.js                   # Service Worker
├── app.js                  # JavaScript
├── styles.css              # Estilos
├── offline.html            # Página offline
├── icons/                  # Íconos (72-512px)
└── screenshots/            # Capturas
```

---

## ✨ CARACTERÍSTICAS

- ✅ Funciona como app nativa en Android
- ✅ Instálala sin Google Play
- ✅ Funciona parcialmente offline
- ✅ Notificaciones push
- ✅ Motor de análisis con IA
- ✅ Backtesting de estrategias
- ✅ Estadísticas y reportes
- ✅ Alertas personalizables

---

## 📱 COMPATIBILIDAD

- **Android:** 5.0+ con Chrome 80+
- **iOS:** 13+ con Safari (limitado)
- **Desktop:** Chrome, Edge, Firefox

---

## 🔧 CONFIGURACIÓN

### Personalizar colores

Edita `manifest.json`:

```json
{
  "theme_color": "#0f3460",
  "background_color": "#1a1a2e"
}
```

### Personalizar nombre

```json
{
  "name": "Tu App Name",
  "short_name": "App"
}
```

### Cambiar íconos

Reemplaza los PNG en `icons/` con tus propios diseños.
Tamaños requeridos: 192x192 y 512x512 (mínimo).

---

## 📖 DOCUMENTACIÓN COMPLETA

Ver `GUIA_INSTALACION_PWA.md` para instrucciones detalladas sobre:
- Instalación en diferentes hostings
- Solución de problemas
- Personalización avanzada
- Depuración y logs
- Actualización de la app

---

## 🛠️ DESARROLLO

### Probar Service Worker localmente:

```javascript
// En Chrome DevTools (F12)
// Application → Service Workers
// Ver estado y logs
```

### Verificar PWA:

```javascript
// Application → Manifest
// Lighthouse → Run PWA audit
```

### Forzar actualización:

```javascript
navigator.serviceWorker.getRegistrations()
  .then(regs => regs.forEach(r => r.update()));
```

---

## 🐛 SOLUCIÓN DE PROBLEMAS

### PWA no se instala

✅ Verifica HTTPS (requerido)
✅ Revisa `manifest.json` existe
✅ Revisa `sw.js` existe
✅ Verifica íconos en `icons/`

### Service Worker no funciona

```javascript
// Revisa la consola
// Debe mostrar: "Service Worker registrado"
```

### No funciona offline

- Visita la app online primero
- El SW cachea en la primera visita
- Algunas funciones requieren internet

---

## 📞 SOPORTE

- Ver logs: Chrome DevTools → Console
- Verificar SW: Application → Service Workers  
- Test PWA: Lighthouse → Progressive Web App

---

## 🎯 USO DE LA APP

### Funciones principales:

1. **Buscar Carreras** → Encuentra PPs disponibles
2. **Análisis** → IA analiza cada carrera
3. **Estadísticas** → ROI, win rate, rendimiento
4. **Backtesting** → Prueba estrategias históricas
5. **Alertas** → Notificaciones de oportunidades

### Workflow típico:

```
1. Buscar carreras del día
2. Analizar con IA
3. Ver recomendaciones con nivel de confianza
4. Consultar estadísticas
5. Recibir alertas de valor
```

---

## 💡 TIPS

- 🔔 Permite notificaciones para alertas
- 📊 Revisa nivel de confianza (🟢🟡🔴)
- 🧪 Usa backtest antes de aplicar estrategias
- 💾 La app guarda datos localmente
- 🔄 Sincroniza periódicamente

---

## 📄 LICENCIA

MIT License - Uso libre

---

## 🏇 ¡Buena suerte en el turf!

**Versión:** 1.0.0
**Actualizado:** 2025

Para más ayuda: Ver `GUIA_INSTALACION_PWA.md`
