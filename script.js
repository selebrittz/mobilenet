// script.js — MobileNet en navegador (TensorFlow.js)

// Elementos del DOM
const video = document.getElementById("webcam");
const canvas = document.getElementById("capture");
const statusEl = document.getElementById("status");
const classifyBtn = document.getElementById("classifyBtn");
const predList = document.getElementById("predList");

let model = null;
let isClassifying = false;

// Mapa de traducciones para clases comunes (ImageNet / MobileNet)
const translations = {
  "water bottle": "botella de agua",
  "cellular telephone": "celular",
  laptop: "notebook",
  backpack: "mochila",
  book: "libro",
  "coffee mug": "taza",
  chair: "silla",
  "computer keyboard": "teclado",
  mouse: "mouse",
  "remote control": "control remoto",
  sunglasses: "anteojos de sol",
};

// Iniciar cámara y modelo cuando se cargue la página
window.addEventListener("DOMContentLoaded", async () => {
  try {
    await setupCamera();
    statusEl.innerText = "Cargando MobileNet...";
    // Cargar modelo MobileNet desde CDN
    model = await mobilenet.load();
    statusEl.innerText = 'Modelo cargado. Presiona "Clasificar imagen".';
    classifyBtn.disabled = false;
  } catch (err) {
    statusEl.innerText = "Error: " + (err.message || err);
    console.error(err);
  }
});

// Configura la cámara del navegador
async function setupCamera() {
  const constraints = {
    video: {
      facingMode: "environment",
      width: { ideal: 640 },
      height: { ideal: 480 },
    },
    audio: false,
  };
  const stream = await navigator.mediaDevices.getUserMedia(constraints);
  video.srcObject = stream;

  return new Promise((resolve) => {
    video.onloadedmetadata = () => {
      video.play();
      // Ajustar canvas al tamaño del video para capturar
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 480;
      resolve();
    };
  });
}

// Captura la imagen del video en el canvas y clasifica con MobileNet
async function classifyFromVideo() {
  if (!model || isClassifying) return;
  isClassifying = true;
  classifyBtn.disabled = true;
  statusEl.innerText = "Clasificando...";
  predList.innerHTML = "";

  // Dibujar el frame actual en el canvas (no visible)
  const ctx = canvas.getContext("2d");
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

  try {
    // MobileNet acepta directamente elementos de imagen / video / canvas
    // pedimos las 3 predicciones más probables
    const predictions = await model.classify(canvas, 3);

    // Mostrar las predicciones en la interfaz
    if (!predictions || predictions.length === 0) {
      statusEl.innerText = "No se obtuvo ninguna predicción.";
    } else {
      statusEl.innerText = `Top ${predictions.length} predicciones:`;
      predictions.forEach((p) => {
        const name = translations[p.className] || p.className;
        const li = document.createElement("li");
        li.innerText = `${name} — ${(p.probability * 100).toFixed(1)}%`;
        predList.appendChild(li);
      });
    }
  } catch (err) {
    console.error(err);
    statusEl.innerText = "Error al clasificar: " + (err.message || err);
  }

  classifyBtn.disabled = false;
  isClassifying = false;
}

// Evento del botón
classifyBtn.addEventListener("click", classifyFromVideo);

// Manejo de errores comunes (opcional)
window.addEventListener("unhandledrejection", (ev) => {
  console.warn("Unhandled rejection:", ev.reason);
});
