# Web pública de NEXONOVA

Sitio web estático de NEXONOVA con una página pública y un formulario de candidatura de demostración.

## Estructura

- `index.html`: página principal de la web pública.
- `application.html`: formulario de candidatura de demostración.
- `validation.js`: validación en el navegador del formulario.
- `tailwind.config.js`: configuración de Tailwind CSS y archivos que se escanean para generar estilos.
- `tailwind.input.css`: archivo de entrada para compilar Tailwind CSS.
- `tailwind.css`: hoja de estilos compilada que cargan localmente las páginas.

## Requisitos

- Node.js y npm, para disponer de `npx`.
- Un navegador web.
- Acceso a npm la primera vez que se ejecute `npx` si el paquete `http-server` no está en la caché local.

No hace falta instalar dependencias en el proyecto ni ejecutar un backend.

## Ejecución local

Desde la raíz del repositorio, ejecuta:

```
npx --yes http-server ./uis/website -p 8000 -a 0.0.0.0
```

Abre estas direcciones:

- [http://localhost:8000/](http://localhost:8000/)
- [http://localhost:8000/application.html](http://localhost:8000/application.html)

El servidor sirve también `tailwind.css` y `validation.js` desde la carpeta del sitio. En Codespaces, el puerto 8000 está incluido entre los puertos reenviados por el devcontainer.

## Regeneración de Tailwind CSS

Tailwind CSS ya está compilado en `tailwind.css` y se sirve localmente. Las páginas no cargan Tailwind desde su CDN.

Para regenerar el CSS minificado con Tailwind CSS 3.4.17, desde la raíz del repositorio cambia primero a la carpeta del sitio:

```
cd uis/website
```

Ya en `uis/website`, ejecuta el comando de compilación:

```
npx --yes tailwindcss@3.4.17 --config ./tailwind.config.js --input ./tailwind.input.css --output ./tailwind.css --minify
```

## Formulario de candidatura

El formulario es una demostración: valida los datos en el navegador, pero no los envía a ningún servidor ni los almacena.
