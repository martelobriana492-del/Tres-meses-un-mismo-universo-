 
/* ==========================================
   SISTEMA DE CONTROL DE EXPEDICIÓN
   BRY × BLADI
========================================== */

const botonIniciar = document.getElementById("iniciar-expedicion");

const portada = document.getElementById("portada");
const mapa = document.getElementById("mapa-galactico");
const pantallaDestino = document.getElementById("pantalla-destino");

const tituloDestino = document.getElementById("titulo-destino");
const numeroDestino = document.getElementById("numero-destino");
const descripcionDestino = document.getElementById("descripcion-destino");

const botonVolver = document.getElementById("volver-mapa");

const musicaPortada = document.getElementById("musica-portada");

let expedicionIniciada = false;


/* ==========================================
   INFORMACIÓN DE LOS CINCO DESTINOS
========================================== */

const destinos = {
  1: {
    titulo: "10 señales desde mi universo",
    descripcion: "Diez señales esperan ser descubiertas. Cada una guarda un mensaje especial de mi universo para ti."
  },

  2: {
    titulo: "Nuestros recuerdos",
    descripcion: "Un archivo de momentos, palabras y recuerdos que forman parte de nuestra historia."
  },

  3: {
    titulo: "Lo que siento",
    descripcion: "Hay cosas que quiero decirte y que merecen un lugar especial dentro de nuestro universo."
  },

  4: {
    titulo: "Lo que no has descubierto",
    descripcion: "Existen pequeños detalles de mi mundo que todavía quiero compartir contigo."
  },

  5: {
    titulo: "Simulación: Un día juntos",
    descripcion: "Una simulación especial. Prepárate para descubrir cómo sería compartir un día juntos."
  }
};


/* ==========================================
   INICIAR EXPEDICIÓN
========================================== */

botonIniciar.addEventListener("click", async () => {

  if (expedicionIniciada) return;

  expedicionIniciada = true;

  if (musicaPortada) {
    try {
      await musicaPortada.play();
    } catch (error) {
      console.log("La música necesita activarse manualmente.");
    }
  }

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
   ABRIR PLANETAS
========================================== */

const botonesPlanetas = document.querySelectorAll(".destino");

botonesPlanetas.forEach((boton) => {

  boton.addEventListener("click", () => {

    const numero = boton.dataset.planeta;
    const destino = destinos[numero];

    if (!destino) return;

    numeroDestino.textContent =
      "DESTINO 0" + numero + " · SEÑAL DETECTADA";

    tituloDestino.textContent = destino.titulo;

    descripcionDestino.textContent = destino.descripcion;

    mapa.hidden = true;
    pantallaDestino.hidden = false;

    pantallaDestino.style.opacity = "0";

    requestAnimationFrame(() => {
      pantallaDestino.style.transition = "opacity 1s ease";
      pantallaDestino.style.opacity = "1";
    });

    window.scrollTo(0, 0);

  });

});


/* ==========================================
   VOLVER AL MAPA
========================================== */

botonVolver.addEventListener("click", () => {

  pantallaDestino.hidden = true;

  mapa.hidden = false;

  mapa.style.opacity = "0";

  requestAnimationFrame(() => {
    mapa.style.transition = "opacity 1s ease";
    mapa.style.opacity = "1";
  });

  window.scrollTo(0, 0);

});


/* ==========================================
   REGISTRO DEL SISTEMA
========================================== */

console.log("SISTEMA B&B: preparado.");
console.log("DESTINOS DISPONIBLES: 5");
console.log("ESTACIÓN HORIZONTE: BLOQUEADA");
