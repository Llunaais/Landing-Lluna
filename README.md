# Controla tu aprendizaje

Landing page de **Controla tu aprendizaje**, una app en desarrollo para que estudiantes registren sus sesiones de estudio, analicen cómo reparten su tiempo y reciban consejos para organizarse mejor.

La página incluye una lista de espera con validación del correo electrónico.

## Contenido de la página

- **Hero:** título, formulario de lista de espera y un panel de ejemplo con el temporizador y las horas de la semana.
- **Cómo funciona:** los tres pasos (registra, analiza, ajusta), un ejemplo de estadísticas semanales y tres consejos de ejemplo.
- **Por qué te ayudará:** de las dudas a un próximo paso, y una comparativa antes/después de repartir el tiempo de estudio.

Todos los datos que aparecen (horas, minutos, sesiones) son de ejemplo.

## Estructura del proyecto

```
.
├── index.html    # Estructura de la página
├── styles.css    # Estilos (con variables de color en :root)
├── script.js     # Validación del correo
├── favicon.svg   # Icono de la pestaña
└── README.md
```

## Cómo verlo en local

1. Descarga o clona el repositorio.
2. Abre `index.html` en el navegador.

También puedes usar un servidor local:

```bash
python3 -m http.server 8000
```

Después entra en `http://localhost:8000`.

## Validación del formulario

Al pulsar **Me apunto** (o Enter dentro del campo), `script.js` comprueba el correo con la expresión regular `EMAIL_RE`:

- Si no es válido, muestra un mensaje de error justo debajo del campo.
- Si es válido, muestra "Muchas gracias por apuntarte" y vacía el campo.

El correo **no se envía a ningún sitio**. Para guardarlo, conecta un servicio como Formspree, Google Forms o Mailchimp en el punto indicado con un comentario en `script.js`.

## Personalización

Los colores están como variables CSS al inicio de `styles.css`:

```css
:root {
  --navy: #1c0f5e;
  --indigo: #2d1899;
  --violet: #4b2be6;
  --teal: #25d9c5;
  --grey: #ebebed;
}
```

La tipografía es [DM Sans](https://fonts.google.com/specimen/DM+Sans), cargada desde Google Fonts.

## Publicar con GitHub Pages

1. Ve a **Settings → Pages** en el repositorio.
2. En **Build and deployment**, elige **Deploy from a branch**.
3. Selecciona la rama `main` y la carpeta `/ (root)`, y guarda.
4. La página quedará en `https://TU_USUARIO.github.io/NOMBRE_DEL_REPOSITORIO/`.

## Tecnologías

HTML, CSS y JavaScript, sin dependencias ni paso de compilación.
