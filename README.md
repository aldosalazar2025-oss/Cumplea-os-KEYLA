# ✨ Una noche especial para KEYLA

Página web de cumpleaños en español, con estilo cinematográfico oscuro y dorado. Está dedicada a KEYLA de parte de su hermano mayor/menor (edita la firma si quieres).

## Incluye
- Presentación cinematográfica con tonos negros y dorados.
- Mensajes por capítulos de un hermano a su hermana mayor.
- Música de fondo (`happy-birthday.mp3`) y control para pausar/reproducir.
- Fuegos artificiales y confeti dorado animados.
- Grabadora de voz integrada: permite grabar, escuchar y descargar una felicitación.
- Diseño adaptable a celulares y computadoras.
- No utiliza fotografías.

## Personalizar el nombre del remitente
Abre `script.js` y modifica:

```js
const config = {
  birthdayPerson: "KEYLA",
  sender: "TU HERMANO"
};
```

## Cómo grabar tu voz
1. Abre la página desde un navegador actualizado (Chrome o Edge).
2. Pulsa «Descubrir mi sorpresa» y avanza hasta la sección «También quiero hablarte».
3. Pulsa «Grabar mi mensaje» y permite el acceso al micrófono.
4. Cuando termines, pulsa «Detener grabación».
5. Escucha el resultado o descarga el archivo `mensaje-para-keyla.webm`.

**Importante:** la grabación se procesa localmente en el navegador. No se sube a ningún servidor. El acceso al micrófono suele requerir HTTPS o `localhost`; para GitHub Pages funciona al publicarlo en HTTPS. Si abres el archivo directamente desde el disco y el navegador bloquea el micrófono, ejecútalo con un servidor local.

## Publicar gratis en GitHub Pages
1. Descomprime el ZIP.
2. Sube el contenido de la carpeta `birthday-template-main` a un repositorio de GitHub.
3. En el repositorio, entra en **Settings → Pages**.
4. En **Build and deployment**, elige **Deploy from a branch**, selecciona `main` y `/ (root)`.
5. Guarda y espera a que GitHub Pages publique la web.

## Archivos originales conservados
Se mantienen `favicon.png` y `happy-birthday.mp3`. Los archivos principales (`index.html`, `style.css`, `script.js` y `README.md`) se han actualizando para la nueva experiencia.
