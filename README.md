# Estudio San Miguel — Sitio Web Institucional

Sitio web multipágina desarrollado para **Estudio San Miguel**, un estudio jurídico integrado por tres profesionales enfocados en **Derecho Integral** en San Miguel y Zona Oeste del GBA.

## 📁 Estructura del Proyecto

- `index.html`: Página principal con presentación del estudio, sección de equipo, áreas de práctica, mapa de ubicación y formulario de consulta general.
- `abogado1.html`, `abogado2.html`, `abogado3.html`: Perfiles individuales con datos de contacto y formulario de derivación directa.
- `styles.css`: Hoja de estilos unificada (paleta negro/dorado/gris y diseño responsive).
- `script.js`: Menú de navegación móvil, validación básica anti-spam (honeypot y tiempo mínimo de envío) y ruteo de formularios hacia **FormSubmit**.
- `img/`: Imágenes del banner, estudio y áreas de práctica.

## 🚀 Despliegue en GitHub Pages

1. Subir el repositorio en modo público (con `index.html` en la raíz).
2. Ir a **Settings → Pages**.
3. En **Build and deployment → Source**, elegir **Deploy from a branch** (`main`, carpeta `/ (root)`) y guardar.

## ✅ Pendientes antes del lanzamiento definitivo

- Reemplazar los marcadores `A confirmar` por los teléfonos y correos definitivos de los socios.
- Agregar fotos individuales en `img/` y actualizar las rutas de las tarjetas y perfiles.
- Reemplazar `TOKEN_ABOGADO_2` y `TOKEN_ABOGADO_3` en `script.js` por los tokens reales de FormSubmit y validar el envío desde la URL final de GitHub Pages.