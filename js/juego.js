 
/* ==========================================
   SISTEMA DE CONTROL DE EXPEDICIÓN
   BRY × BLADI
========================================== */

const botonIniciar = document.getElementById("iniciar-expedicion");

const portada = document.getElementById("portada");

const mapa = document.getElementById("mapa-galactico");

const musicaPortada = document.getElementById("musica-portada");

let expedicionIniciada = false;


/* ==========================================
   INICIAR EXPEDICIÓN
========================================== */

botonIniciar.addEventListener("click", async () => {

  if (expedicionIniciada) return;

  expedicionIniciada = true;

  // Activar música
  if (musicaPortada) {
    try {
      await musicaPortada.play();
    } catch (error) {
      console.log("La música necesita activarse manualmente.");
    }
  }

  // Transición entre pantallas
  portada.style.opacity = "0";

  setTimeout(() => {

    portada.hidden = true;

    mapa.hidden = false;

    mapa.style.opacity = "0";

    requestAnimationFrame(() => {
      mapa.style.transition = "opacity 1.5s ease";
      mapa.style.opacity = "1";
    });

    window.scrollTo(0, 0);

  }, 900);

});


/* ==========================================
   REGISTRO DEL SISTEMA
========================================== */

console.log("SISTEMA B&B: preparado.");
console.log("DESTINOS DISPONIBLES: 5");
console.log("ESTACIÓN HORIZONTE: BLOQUEADA");
