# Nido Web — Landing Page, Política de Privacidad y Centro Demo

Sitio web estático oficial de **Nido — Finanzas del Hogar** (`com.AA.nido`), **elaborado por AA Consultoría y Desarrollo** (`https://andyagurto.github.io`), construido con arquitectura **Feature-Sliced Design**, cero dependencias externas y listo para publicarse de inmediato en alojamiento estático gratuito.

---

## Datos corporativos preconfigurados

El proyecto ya incluye los datos oficiales de **AA Consultoría y Desarrollo** (Trujillo, Perú):
- **Empresa / Responsable:** AA Consultoría y Desarrollo — Andy Agurto Urcia
- **Sitio web:** `https://andyagurto.github.io`
- **Correo de soporte y privacidad:** `druagurto@hotmail.com`
- **WhatsApp de soporte:** `+51 933 441 897`

Si en el futuro deseas cambiar algún dato de contacto, actualízalo en `src/app/config.js` y en el respaldo estático de `privacidad.html` e `index.html`.

---

## Estructura del Proyecto (Feature-Sliced)

```text
nido-web/
├── index.html                           # Página principal (Landing + Hub Demo/Tutoriales)
├── privacidad.html                      # Política de Privacidad dedicada para Google Play Console
├── .nojekyll                            # Permite servir archivos estáticos sin procesamiento Jekyll
├── assets/
│   ├── images/                          # Logo e ícono oficial de Nido
│   └── media/                           # Carpetas listas para futuros activos visuales
│       ├── fotos/                       # Capturas de pantalla (.webp / .png)
│       ├── videos/                      # Videos demo (.mp4 / .webm)
│       └── tutoriales/                  # Imágenes de apoyo para tutoriales
└── src/
    ├── app/                             # Configuración global, tema claro/oscuro y arranque
    ├── shared/                          # Design System (tokens, base, layout, UI) y utilidades DOM
    └── features/
        ├── privacy/                     # Feature: Política de Privacidad (TOC, copiar enlace, PDF)
        └── showcase/                    # Feature: Landing y Demo (catálogo de fotos, videos, tutoriales)
```

---

## Ejecución local

No requiere instalar paquetes externos. Desde la carpeta del proyecto ejecuta:

```powershell
npm run dev
```

Abre en tu navegador:
- Landing: `http://localhost:3000/`
- Política de Privacidad: `http://localhost:3000/privacidad.html`
- Condiciones del Servicio: `http://localhost:3000/terminos.html`

---

## Enlaces para Google Play Console

Una vez publicado este sitio estático en tu alojamiento gratuito con HTTPS, registra estas URLs directas:

- **Política de Privacidad:** `https://<tu-dominio-gratuito>/privacidad.html`
- **Condiciones del Servicio:** `https://<tu-dominio-gratuito>/terminos.html`

Ambas páginas están redactadas en HTML estático puro (legibles sin JavaScript y sin restricciones geográficas), específicas para **Nido (`com.AA.nido`)** de **AA Consultoría y Desarrollo**.

---

## Etapa Futura: Cómo activar Fotos, Videos y Tutoriales

No necesitas modificar el diseño ni la lógica de interfaz:
1. **Fotos:** coloca tus capturas optimizadas (preferiblemente `.webp`) dentro de `assets/media/fotos/` y añade su ruta en `src` dentro de `src/features/showcase/data/demo-catalog.js`. Al hacerlo, la galería habilitará automáticamente la vista previa con ampliación (lightbox).
2. **Videos:** coloca un `.mp4`/`.webm` en `assets/media/videos/` (propiedad `videoSrc`) o indica un `youtubeId` (se incrusta con `youtube-nocookie.com` respetando la privacidad).
3. **Tutoriales:** agrega o edita los pasos dentro del arreglo `tutoriales` en `src/features/showcase/data/demo-catalog.js`.
