# NovaShop

NovaShop es un proyecto integrador de desarrollo web que simula una tienda de productos tecnológicos con un carrito de compras interactivo. La aplicación permite consultar un catálogo, agregar o eliminar productos, gestionar cantidades y simular la finalización de una compra.

El proyecto se desarrolla con HTML, CSS y JavaScript nativo, sin frameworks ni herramientas de compilación.

## Propósito

El objetivo principal de NovaShop es consolidar conocimientos de desarrollo frontend y control de versiones mediante la implementación de una aplicación funcional de alcance reducido.

Sus objetivos específicos son:

- Aplicar HTML semántico y buenas prácticas de accesibilidad.
- Construir una interfaz reutilizable y organizada mediante la metodología BEM.
- Manipular el DOM y gestionar eventos con JavaScript moderno.
- Administrar el estado de una aplicación mediante estructuras de datos nativas.
- Separar la lógica de negocio, los cálculos y el renderizado de la interfaz.
- Aplicar principios de Clean Code, DRY, KISS y YAGNI según las necesidades del proyecto.
- Practicar el control de versiones con Git, commits atómicos y Conventional Commits.

### Características

- Visualización dinámica del catálogo de productos.
- Incorporación y eliminación de productos del carrito.
- Ajuste de cantidades desde el carrito con los botones `+` y `−`.
- Visualización del estado vacío del carrito.
- Actualización automática del contador de productos y del importe total.
- Formato monetario en soles peruanos (PEN).
- Confirmación de compra mediante un diálogo nativo del navegador.
- Vaciado del carrito después de confirmar la compra.
- Deshabilitación del botón de compra cuando el carrito está vacío.

### Metodologías y prácticas

- **BEM (Block, Element, Modifier):** organización y nomenclatura de clases CSS.
- **Clean Code:** nombres descriptivos y funciones con responsabilidades definidas.
- **DRY:** reutilización de funciones de renderizado, formato monetario y cálculo.
- **KISS y YAGNI:** soluciones nativas y directas, sin dependencias o abstracciones innecesarias.
- **Conventional Commits:** convención para describir los cambios en el historial de Git.

## Instalación y ejecución

### Requisitos

- Un navegador web actualizado con soporte para JavaScript moderno, incluidos los métodos `map()` y `reduce()` de iteradores (`Iterator Helpers`), utilizados sobre `Map.values()`.
- Los archivos del proyecto descargados o extraídos del archivo ZIP.
- Conexión a Internet para cargar los iconos de Font Awesome desde el CDN. La lógica del carrito no depende de esa conexión.

No se requiere Node.js, npm, una base de datos ni instalar dependencias para ejecutar la aplicación en el navegador.

### Opción 1: ejecución directa

1. Abre la carpeta local de NovaShop que contiene [index.html](./index.html).
2. Abre ese archivo en un navegador actualizado.

### Opción 2: servidor local con Live Server

Si utilizas Visual Studio Code, puedes ejecutar el proyecto mediante la extensión **Live Server**:

1. Abre la carpeta del proyecto en Visual Studio Code.
2. Instala la extensión Live Server si aún no la tienes.
3. Abre `index.html`.
4. Haz clic derecho y selecciona **Open with Live Server**.
5. Accede a la dirección local que se abrirá en tu navegador.

### Opción 3: servidor local con Python (opcional)

Si tienes Python 3 instalado, abre una terminal en la carpeta raíz del proyecto y ejecuta:

```bash
python -m http.server 8000
```

En sistemas donde el comando de Python 3 es `python3`, utiliza `python3 -m http.server 8000`.

Abre [http://localhost:8000](http://localhost:8000) en tu navegador. Para detener el servidor, presiona `Ctrl + C` en la terminal.

## Uso de la aplicación

1. Selecciona un producto del catálogo y presiona **Agregar**.
2. Consulta el producto incorporado en la sección **Mi carrito de compras**.
3. Ajusta la cantidad del producto mediante los botones `+` y `−`.
4. Si deseas retirar un producto, utiliza el botón con el icono de papelera.
5. Revisa el importe total y presiona **Finalizar compra**.
6. En el diálogo del navegador, **Cancelar** conserva los productos y sus cantidades. **Aceptar** vacía el carrito y muestra un mensaje de éxito.

## Prueba rápida del carrito

1. Con el carrito vacío, agrega un **Mouse** de S/ 85.
2. Pulsa `+` una vez en el carrito. El total debe ser **S/ 170** por dos unidades.
3. Selecciona **Finalizar compra** y cancela la operación. Deben quedar dos unidades.

## Alcance de la simulación

El carrito se mantiene en memoria y se vacía al recargar la página.
La aplicación no procesa pagos reales.

Consulta la [lógica del carrito](./js/app.js) y los [estilos](./css/styles.css).

Consulta también la [guía de controles del carrito](./docs/cart-controls.md).

## Licencia

Este repositorio no incluye una licencia de código abierto.
