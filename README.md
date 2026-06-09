# Segundo modelo: MobileNet con TensorFlow.js

Proyecto: Parte 2 — Clasificación en navegador (sin entrenamiento)

Carpeta: `segundo-modelo-mobilenet/`

Archivos:

- `index.html` — Interfaz y elementos HTML.
- `style.css` — Estilos.
- `script.js` — Lógica: cámara, carga de MobileNet y clasificación.

## 1) Comandos para crear carpeta y archivos (PowerShell)

Abre PowerShell en la carpeta donde quieras crear el proyecto (por ejemplo `c:\Users\ailin\OneDrive\Documentos`) y ejecuta:

```powershell
mkdir segundo-modelo-mobilenet
cd segundo-modelo-mobilenet
New-Item index.html -ItemType File -Force
New-Item style.css -ItemType File -Force
New-Item script.js -ItemType File -Force
New-Item README.md -ItemType File -Force
code .
```

> El comando `code .` abre Visual Studio Code en esa carpeta.

## 2) Cómo ejecutar con Live Server

1. Abre la carpeta `segundo-modelo-mobilenet` en VS Code.
2. Instala la extensión **Live Server** si no la tenés.
3. Haz clic derecho en `index.html` y seleccioná **Open with Live Server**.
4. Permitiendo el acceso a la cámara en el navegador, verás el video y el botón `Clasificar imagen`.

## 3) Qué hace la demo

- Abre la cámara del navegador.
- Carga TensorFlow.js y el modelo MobileNet desde CDN.
- Al presionar `Clasificar imagen` captura el frame actual y lo clasifica.
- Muestra las 3 predicciones más probables con su porcentaje.
- Traduce algunas clases comunes al español.

## 4) Posibles errores y soluciones

- **Permiso denegado de cámara**: El navegador bloqueó la cámara. Solución: revisar los permisos del sitio y recargar.
- **Página en file:// no funciona**: Asegurate de usar Live Server o un servidor local; no abrir el archivo directamente.
- **Modelo no carga**: Revisa conexión a Internet (se usan CDNs). Intenta recargar la página.
- **Predicciones vacías o incorrectas**: MobileNet clasifica la imagen completa; objetos pequeños o cámara desenfocada producen resultados pobres. Mejora iluminación o acerca el objeto.

## 5) Comparación simple entre Coco-SSD y MobileNet

- **Coco-SSD**: Detector de objetos. Devuelve bounding boxes + etiquetas. Ideal para detectar y localizar múltiples objetos en una imagen.
- **MobileNet (este proyecto)**: Clasificador. Devuelve la etiqueta principal para la imagen (aquí pedimos top 3). No dibuja cajas ni localiza objetos.

Ambos trabajan con visión por computadora; MobileNet es más simple de integrar y explicar para un trabajo escolar porque no requiere entrenamiento ni recursos pesados.

## 6) Texto corto para defender oralmente esta Parte 2

"Para la Parte 2 elegimos MobileNet con TensorFlow.js porque cumple la consigna de usar TensorFlow y realizar reconocimiento de objetos, pero sin la complejidad de entrenar un detector desde cero. MobileNet es un modelo preentrenado y ligero que permite clasificar en tiempo real directamente en el navegador, lo que facilita la demostración en clase y el análisis comparativo con Coco-SSD."

---

Si querés, puedo:

- Añadir más traducciones de clases al archivo `script.js`.
- Agregar un control para ajustar la resolución de la cámara o el número de predicciones.
- Convertir esto a una página que también cargue imágenes desde archivos (si prefieren no usar la cámara).
