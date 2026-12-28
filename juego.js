/* =================================
   SISTEMA DE CONTROL DE EXPEDICIÓN
================================= */

const botonIniciar = document.getElementById("iniciar-expedicion");
const musicaPortada = document.getElementById("musica-portada");

botonIniciar.addEventListener("click", async () => {

  if (musicaPortada) {
    try {
      await musicaPortada.play();
    } catch (error) {
      console.log("No se pudo iniciar la música automáticamente.");
    }
  }

  botonIniciar.textContent = "EXPEDICIÓN INICIADA";
  botonIniciar.disabled = true;
  botonIniciar.style.opacity = "0.6";

  console.log("Sistema de expedición iniciado.");
});
