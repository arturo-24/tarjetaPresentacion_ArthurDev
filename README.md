# ArthurDev — Link in Bio

Página personal tipo *link-in-bio* de **Arturo Cochea (ArthurDev)**.
React + Vite + Tailwind CSS v4. Sin TypeScript, sin backend, sin base de datos.

## Ejecutar

```bash
npm install
npm run dev      # http://localhost:5178
npm run build    # genera dist/
npm run preview  # sirve dist/
```

## Dónde se cambian las cosas

| Qué | Archivo |
| --- | --- |
| Nombre, teléfono, correo, URLs, rutas | `src/data/profile.js` |
| Enlaces sociales y lista principal | `src/data/profile.js` |
| Tecnologías del stack | `src/data/profile.js` |
| Textos ES / EN | `src/data/translations.js` |
| Colores, gradiente, tipografías | `src/index.css` (bloque `@theme`) |
| Aurora de fondo (orbes, grano, deriva) | `src/index.css` (sección `.aurora`) + `src/components/AuroraBackground.jsx` |
| Vidrio esmerilado de las tarjetas | `src/index.css` (utilidad `.glass-surface`) |

**Nada de esto está duplicado dentro de los componentes.** Si un dato aparece en pantalla, sale de `profile.js` o de `translations.js`.

### Pendiente de reemplazar

`profile.portfolioUrl` apunta temporalmente a GitHub. Cuando exista el portafolio definitivo, cámbialo ahí (está marcado con un `TODO`).

## Despliegue (GitHub Pages)

La publicación la hace [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml): en cada push a `main` compila el proyecto y sube `dist/`.

Para que funcione, en **Settings → Pages** el *Source* debe ser **GitHub Actions**, no "Deploy from a branch". Servir la rama directamente publica el código fuente, y el navegador no sabe ejecutar `src/main.jsx`: se ve una página en blanco.

`base` en [vite.config.js](vite.config.js) debe coincidir **exactamente** con el nombre del repositorio, respetando mayúsculas: `/tarjetaPresentacion_ArthurDev/`.

## Assets

| Archivo | Ruta | Cómo reemplazarlo |
| --- | --- | --- |
| Fotografía | `public/images/arturo-profile.png` | Sustituye el archivo con el mismo nombre. Ideal: cuadrada, ≥ 384 × 384 px, rostro centrado-arriba. El encuadre usa `object-position: center 22%`; si tu foto necesita otro recorte, ajusta `object-[center_22%]` en `ProfileHeader.jsx` y `QrModal.jsx`. |
| CV | `public/cv/Arturo-Cochea-CV.pdf` | Sustituye el archivo con el mismo nombre (o cambia `profile.cvUrl`). |

El `.vcf` **no** es un archivo: se genera en el navegador desde `src/lib/vcard.js` con los datos de `profile.js`.

## Estructura

```
src/
├── components/   UtilityBar, ProfileHeader, SocialLinks, ContactButton,
│                 LinkCard, LinkList, TechStack, QrModal, Footer,
│                 Icon, BrandIcons
├── data/         profile.js, translations.js
├── hooks/        useLanguage.js, useShare.js, useLockBodyScroll.js
├── lib/          vcard.js
├── App.jsx
├── main.jsx
└── index.css
public/
├── images/arturo-profile.png
└── cv/Arturo-Cochea-CV.pdf
```

## Notas técnicas

- **QR**: se genera localmente con `qrcode` a partir de `window.location.href`. Es escaneable de verdad; no hay servicio externo ni matriz decorativa. En `localhost` codifica `localhost`, así que pruébalo escaneando ya desplegado.
- **Compartir**: `navigator.share()` y, si no existe, copia al portapapeles con feedback «Enlace copiado».
- **Idioma**: se recuerda en `localStorage` y, la primera vez, se adivina desde `navigator.language`.
- **Aurora**: tres orbes difusos (teal, azul eléctrico, cian) fijos detrás del contenido, con derivas asíncronas de 6 s / 8 s / 10 s y una máscara que los apaga hacia la mitad inferior. Encima va un grano al 2 % contra el banding en OLED. Todo es decorativo y queda congelado con `prefers-reduced-motion`.
- **Glassmorphism**: las tarjetas de enlaces y las pills del stack usan `.glass-surface` (fondo translúcido + `backdrop-filter`). Hay un `@supports` de respaldo que sube la opacidad si el navegador no soporta `backdrop-filter`.
- **Accesibilidad**: HTML semántico, focus ring visible, foco atrapado en el modal, `aria-label` en todos los botones de icono, `prefers-reduced-motion`, áreas táctiles ≥ 48 px.
# tarjetaPresentacion_ArthurDev
