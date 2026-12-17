# Guía de contenido — Persigue Tu Esencia

**Todo el texto del sitio vive en la carpeta `src/content/`, en archivos
`.md` (markdown). Para cambiar cualquier texto del sitio no hace falta
saber programar: editas el archivo, guardas, y el sitio se publica solo.**

---

## 1. La idea en una frase

Cada archivo `.md` es **una pieza del sitio**: una historia, una pregunta
frecuente, una sección, una parada del recorrido. Si quieres cambiar un
texto, buscas el archivo que lo contiene y lo editas. Nada más.

---

## 2. Cómo editar (dos formas)

### Opción A — Desde GitHub (sin instalar nada)

1. Entra al repositorio en github.com con tu cuenta.
2. Navega a la carpeta `src/content/` y abre el archivo que quieras.
3. Pulsa el **ícono de lápiz** (Edit this file) arriba a la derecha.
4. Haz tus cambios (más abajo te explicamos el formato).
5. Baja al final, escribe una descripción corta del cambio
   (ej: "Actualicé la historia de Dipule") y pulsa **Commit changes**.
6. Listo: en unos minutos el sitio se actualiza solo en internet.

> Si el cambio tiene algún error de formato, la publicación falla y el
> sitio se queda como estaba — **nunca se publica una versión rota**.
> Verifica el correo de notificación del proveedor o avisa al desarrollador.

### Opción B — En tu computador

1. Edita los archivos con cualquier editor de texto (VS Code, Bloc de notas…).
2. Si tienes el proyecto corriendo con `bun dev`, los cambios en markdown
   se recompilan solos: guardas el archivo, recargas el navegador y listo.
3. Para publicar, sube los cambios al repositorio (commit + push) y el
   deploy ocurre automáticamente.

---

## 3. El formato de los archivos

Cada archivo tiene **dos partes**:

```markdown
---
# ── La ficha (entre las dos líneas de guiones) ──
# Datos cortos: títulos, enlaces, imágenes, orden.
# Las líneas que empiezan con # son comentarios guía, no afectan nada.
titulo: Mi título
orden: 1
---

El texto largo va aquí abajo, en el cuerpo.
Escribes normal, con párrafos separados por una línea en blanco.
```

### Reglas de oro (para no romper nada)

1. **No cambies los nombres de los campos** (lo que está antes de los
   dos puntos: `titulo`, `orden`, `imagen`…). Solo edita los valores.
2. **No borres las líneas `---`** que abren y cierran la ficha.
3. Si el texto contiene dos puntos `:` seguidos de espacio o caracteres
   especiales, **enciérralo entre comillas**. Ejemplo:
   `titulo: "Historias de vida: Agua de Oro"`
4. Los campos `orden` son números sin comillas: `orden: 3`
5. Las imágenes se referencian por su ruta: `imagen: /images/mi-foto.jpg`
   (los archivos de imagen van en la carpeta `public/images/`).

### Mini-markdown: lo único que necesitas

```markdown
Esto es un párrafo normal.

Esto es otro párrafo (separados por línea en blanco).

**texto en negrita**     →  se usa para destacar
*texto en cursiva*       →  énfasis suave
```

Eso es todo. Títulos, listas y enlaces rara vez hacen falta aquí porque
el diseño ya estructura todo.

---

## 4. Qué archivo controla qué

### La página de inicio — secciones (`src/content/secciones/`)

| Archivo | Qué controla |
|---|---|
| `hero.md` | La portada gigante: video de YouTube, descripción, botón |
| `ticker.md` | Las frases de la cinta dorada en movimiento |
| `agua-de-oro.md` | Primer bloque de historia destacada |
| `relatos-esenciales.md` | Segundo bloque destacado |
| `humaniza-tu-marca.md` | El bloque del servicio para marcas |
| `sobre-mi.md` | La bio de Denis (foto, cita, textos) |
| `historias.md` | El título e intro de la sección de historias |
| `proximamente.md` | El bloque "Próximamente" del documental |
| `emprendedores.md` | Título e intro de la red de emprendedores |
| `faq.md` | Título de preguntas frecuentes |
| `cta-banner.md` | El cintillo dorado "¿Conoces alguna historia…?" |
| `testimonios.md` | Título de testimonios |
| `contacto.md` | Teléfono, ciudad, horario, redes sociales |

### Las listas — un archivo por elemento

| Carpeta | Cada archivo es… |
|---|---|
| `src/content/historias/` | Una tarjeta de video-historia |
| `src/content/faq/` | Una pregunta con su respuesta |
| `src/content/testimonios/` | Un testimonio |
| `src/content/economias/` | Un tipo de economía de la red |
| `src/content/nav/` | Un enlace del menú superior |
| `src/content/creditos/` | Una línea de los créditos finales |

### La página del documental (`/emprender-a-tiempo/`)

| Archivo | Qué controla |
|---|---|
| `documental/portada.md` | Tarjeta de título, tagline, ficha técnica, SEO |
| `documental/sinopsis.md` | La sinopsis y su imagen |
| `documental/recorrido.md` | Título e intro del mapa del viaje |
| `documental/primera-persona.md` | El relato de Denis en primera persona |
| `documental/cierre.md` | El llamado final a contribuir |
| `recorrido/*.md` | Cada parada del viaje (lugar + detalle) |

### Ajustes globales

- `src/content/sitio/general.md` — título y descripción del sitio para
  Google/redes, línea de copyright.

---

## 5. Tareas frecuentes paso a paso

### Agregar una historia nueva

1. Ve a `src/content/historias/`.
2. Crea un archivo nuevo: botón **Add file → Create new file** en GitHub.
3. Nómbralo con el siguiente número, ej: `05-nueva-historia.md`.
4. Copia esta plantilla y rellénala:

```markdown
---
orden: 5
ep: EP. 05
titulo: Título de la historia tal como debe verse
imagen: /images/historia-nueva.jpg
video: https://www.youtube.com/watch?v=COLOCA-EL-ID
---

El resumen de la historia va aquí, dos o tres líneas.
Es lo que se lee debajo del título en la tarjeta.
```

5. Sube la imagen a `public/images/` (ej: `historia-nueva.jpg`).
   Consejo: formato horizontal, buena calidad, menos de 500 KB.

### Ocultar algo sin borrarlo (modo borrador)

Agrega `borrador: true` en la ficha de cualquier historia, pregunta,
testimonio o economía. El elemento desaparece del sitio pero el archivo
se conserva para cuando lo necesites.

```markdown
---
orden: 4
borrador: true
…
---
```

### Cambiar el orden en que aparecen las cosas

Edita el número de `orden` en cada archivo. Menor número = más arriba.
No importa si los nombres de archivo tienen otro número: manda `orden`.

### Cambiar el video de la portada

En `secciones/hero.md`, edita el campo `youtube`. Pon solo el **ID** del
video: si la URL es `youtube.com/watch?v=S9yuf1ZoWdM`, el ID es
`S9yuf1ZoWdM`.

### Actualizar una red social o el teléfono

Todo eso está en `secciones/contacto.md`. Si borras la línea de una red
social, su ícono deja de aparecer.

---

## 6. Si algo sale mal

- **"El sitio no se actualizó"**: espera 2-3 minutos tras guardar;
  la publicación automática toma un momento. Recarga con Ctrl+Shift+R.
- **"Recibí un correo de error de build"**: tranquilo — el sitio en
  internet sigue intacto con la versión anterior. El correo indica qué
  archivo tiene el problema; normalmente es un campo mal escrito o unas
  comillas faltantes. Revisa las reglas de oro de la sección 3.
- Ante la duda, deshaz tu último cambio (en GitHub puedes ver el
  historial del archivo y restaurarlo) y avisa al desarrollador.

---

## 7. Qué NO tocar

- Las carpetas `src/app/` y `src/islands/` — son el código del diseño.
- Los campos marcados como `── Diseño (avanzado) ──` en las fichas:
  controlan la maquetación (`tema`, `invertida`, `tc`…). Cámbialos solo
  si sabes lo que haces.
- El archivo `src/content/config.ts` — es la validación que protege al
  sitio de errores de formato.
