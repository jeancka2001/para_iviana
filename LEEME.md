# Nuestra Historia 💕

Una página romántica para recorrer con scroll: cada sección revela nuevos recuerdos.

## Cómo personalizarla

1. **Textos, nombres y fechas** → edita `js/config.js` (es lo único que necesitas tocar).
2. **Fotos** → copia tus fotos a la carpeta `fotos/` con estos nombres (o cambia los nombres en `config.js`):

| Sección | Archivos |
|---|---|
| Portada (fondo) | `portada.jpg` |
| Así empezó todo | `inicio.jpg` |
| Línea del tiempo | `1.jpg`, `2.jpg`, `3.jpg` |
| Álbum (polaroids) | `c1.jpg`, `c2.jpg`, `c3.jpg` |

   Mientras una foto no exista se muestra un recuadro rosado que dice qué archivo falta.
   Puedes agregar o quitar recuerdos/fotos en `config.js` y la página se ajusta sola.

3. **Música** →
   - `musica/coming-up-roses.mp3`: suena de fondo desde que ella toca "Ábrelo".
   - `musica/dango.mp3`: aparece un botón en la sección "Nuestra canción". Al tocarlo pausa el fondo y lo retoma al terminar.

## Verla

Abre `index.html` con doble clic, o para probar en el celular:

```
npx serve .
```

## Publicarla gratis

Arrastra la carpeta completa a https://app.netlify.com/drop y te da un link para enviárselo.
