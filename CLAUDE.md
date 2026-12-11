# Instrucciones para Claude · Página web de la Iglesia de CRISTO en Usaquén

Lee esto antes de tocar cualquier archivo. Eddie (Edward Parra) es el evangelista y quien
mantiene la página. Escríbele en español, de forma sencilla y directa, y tutéalo. Él te dice "Bro".

## Qué es este sitio

- Sitio **estático** (HTML + CSS + un poco de JS, sin framework ni build) de
  https://iglesiadecristousaquen.com
- Publicado con **GitHub Pages** desde la rama `main` de
  `Iglesiadecristousaquen/pagina-web`. Cada push a `main` se publica solo en 1–2 minutos.
- El dominio se compró en Porkbun. `CNAME` contiene el dominio: **no borrarlo**.
- Antes estaba en Netlify. Falta quitar el dominio del proyecto de Netlify y marcar
  "Enforce HTTPS" en Settings → Pages de GitHub (pendientes de Eddie).

## Estructura

| Español | Inglés (`en/`) |
|---|---|
| `index.html` | `en/index.html` |
| `somos.html` | `en/about.html` |
| `visitenos.html` | `en/visit.html` |
| `salvacion.html` | `en/salvation.html` |
| `recursos.html` | `en/resources.html` |
| `privacidad.html` | `en/privacy.html` |
| `aviso-legal.html` | `en/legal.html` |
| `zoom/index.html` (estudio por Zoom) | `en/live/index.html` (subtítulos en inglés, destino del código QR) |

- `styles.css`: todos los estilos (incluye los de la barra de avisos `.estudio-*`).
- `fonts/`, `img/`, `og-image.jpg`, íconos, `sitemap.xml`, `robots.txt`, `404.html`.
- **Todo cambio de contenido se hace en las dos versiones**, español e inglés.
- En inglés, las citas bíblicas van en **NASB 1995**. En español, **RV1960**.

## La barra de avisos (`estudio.js`), lo que más se actualiza

Se muestra sola según la hora de Bogotá (UTC−5); no hay que programar nada:
- **Miércoles y jueves (hasta las 9 p.m.)**: estudio bíblico del jueves por Zoom, 7:00 p.m.
  Si `fecha` coincide con ese jueves, muestra el nombre del hermano invitado y al hacer
  clic abre la invitación en una ventana; si no, lleva a `/zoom/`.
- **Sábado y domingo (hasta las 12:30 p.m.)**: reuniones del domingo (9:30 estudio
  bíblico, 10:30 adoración), con enlace a "Cómo llegar".
- No aparece en las páginas `/zoom`.

**Cada semana** solo se cambian las tres líneas de arriba de `estudio.js`:

```js
var ESTUDIO = {
  fecha: "AAAA-MM-DD",          // jueves del estudio
  invitado: "Nombre Apellido",  // hermano que dirige
  imagen: "/img/estudio/invitacion.jpg?v=AAAA-MM-DD"
};
```

y se reemplaza `img/estudio/invitacion.jpg` con la invitación nueva de Canva (JPG). El `?v=`
con la fecha evita que el navegador muestre la imagen vieja.
Eddie descarga la invitación de Canva a su carpeta de Descargas en el Mac.
Ojo con los nombres: "Wendel Montalvo" se escribe con una sola L.

## Datos de la iglesia (deben coincidir en todo el sitio)

- Domingos: 9:30 a.m. Estudio bíblico · 10:30 a.m. Servicio de adoración
- Jueves: 7:00 p.m. Estudio bíblico por Zoom
- Calle 127 Nº 15-36, Hotel La Fontana, Salones Plenitud, tercer piso, Bogotá
  (el letrero "Plenitud" está en la calle; en recepción hay ascensor al 3er piso)
- WhatsApp: +57 305 228 9069 · Correo: iglesiadecristousaquen@gmail.com
- YouTube: @IglesiadeCRISTO-Usaquén
- Zoom (misma reunión para jueves y domingo): ID 826 8802 3982. Solo el anfitrión (la cuenta Pro de la iglesia) puede iniciar el live o la grabación.
  El enlace completo está en `zoom/index.html` y `en/live/index.html`.
- El canto es a capela. Se dice "colecta" (no "ofrenda") y "alabanza" (no "cantos").

## Reglas de estilo y contenido

- Nombres divinos en mayúsculas en el texto propio: DIOS, JESÚS, CRISTO, SEÑOR, ÉL, SU,
  ESPÍRITU SANTO. Dentro de una cita bíblica textual se respeta la versión (RV1960/NASB).
  El nombre es "Iglesia de CRISTO" (Church of CHRIST).
- **No usar rayas largas (—).** Usar comas, dos puntos o el punto medio (·).
- Versículos verificados palabra por palabra antes de publicarlos.
- No comparar con otras denominaciones ni criticarlas.
- Diseño "Edición Cálida": fondo crema, títulos en serif ligera, paleta azul marino y dorado.
  Reutilizar las clases de `styles.css`; no meter estilos sueltos.
- Fotos de personas: **solo con autorización firmada**. No subir fotos nuevas de miembros
  sin que Eddie confirme que hay autorización.
- Letras de himnos: no publicarlas (derechos pendientes).
- Datos privados (informes de evangelistas, saldo de la colecta) **no van en la página
  pública**. Desde 2027 irán en una carpeta privada de Google Drive para miembros.
- La página debe verse bien en el celular (la mayoría entra así).

## Cómo trabajar

1. Hacer el cambio en español e inglés.
2. Revisar en el navegador que se vea bien en celular y escritorio.
3. Commit en español, claro y corto (ej.: "Invitación del estudio del 10 de diciembre").
4. Push a `main`. Esperar 1–2 minutos y revisar en el sitio real.
5. Explicarle a Eddie en una o dos frases qué cambió.

No cambiar el diseño general, la estructura de páginas, el dominio ni la política de datos
sin preguntarle primero.

## Pendientes conocidos (diciembre 2026)

- Transmisión en vivo por YouTube: activada en YouTube (desde el 6 dic, 8:45 p.m.) y en
  Zoom. Primer live: estudio del jueves 10 de diciembre. Cuando ya funcione, se puede
  agregar un enlace "Ver en vivo" en la página.
- Probar en un celular los subtítulos en inglés (More → Captions → English) y, si el menú
  de Zoom dice otra cosa, corregir `en/live/index.html` y las tarjetas QR.
- Quitar el dominio de Netlify y activar "Enforce HTTPS" en GitHub Pages.
