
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
const contenidoSenales = document.getElementById("contenido-senales");

const botonVolver = document.getElementById("volver-mapa");
const musicaPortada = document.getElementById("musica-portada");

let expedicionIniciada = false;


/* ==========================================
   DIEZ SEÑALES · PLANETA 01
========================================== */

const senales = [
  {
    titulo: "Lo que admiro de ti",
    mensaje: "Me encanta cómo haces q me siga enamorando de ti todos los días, con cada cosita q haces"
  },
  {
    titulo: "Algo q me encanta de ti",
    mensaje: "Me encanta cuando me dices q soy lo q siempre soñaste"
  },
  {
    titulo: "Algo q me hace feliz",
    mensaje: "Tus palabras mal escritas, aunque no lo creas, siempre me sacan una sonrisa"
  },
  {
    titulo: "Algo q agradezco",
    mensaje: "Agradezco q hayas llegado a mi vida para alegrarme los días y hacerlos mucho más bonitos"
  },
  {
    titulo: "Una confesión",
    mensaje: "Muchas noches, antes de dormir, me imagino un futuro contigo y pienso en lo mucho q te amo"
  },
  {
    titulo: "Algo q me hace sentir especial",
    mensaje: "Me haces sentir especial cada vez q me recuerdas lo enamorado q estás de mí"
  },
  {
    titulo: "Algo q nunca quiero q olvides",
    mensaje: "Te amo con toda mi alma y siempre voy a demostrarte todo el amor q llevo dentro"
  },
  {
    titulo: "Una razón por la q te elijo",
    mensaje: "Tienes tantas cosas bonitas en ti, q nunca he tenido q explicarte cómo quiero q me traten"
  },
  {
    titulo: "Algo q noto de ti",
    mensaje: "Valoro mucho cuando, después de no hablarnos, me buscas para pedirme perdón"
  },
  {
    titulo: "Mi último mensaje",
    mensaje: "Gracias por alegrarme los días, por sacarme siempre una sonrisa y por darme cada día más razones para amarte"
  }
];


/* ==========================================
   INFORMACIÓN DE LOS DESTINOS
========================================== */

const destinos = {
  1: {
    titulo: "10 señales desde mi universo",
    descripcion: "Diez señales esperan ser descubiertas."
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
   MOSTRAR LAS DIEZ SEÑALES
========================================== */

function mostrarSenales() {

  descripcionDestino.hidden = true;

  contenidoSenales.innerHTML = `
    <div class="lista-senales">
      ${senales.map((senal, indice) => `
        <button class="boton-senal" data-senal="${indice}">
          <span class="numero-senal">
            SEÑAL ${String(indice + 1).padStart(2, "0")}
          </span>
          <strong>${senal.titulo}</strong>
          <span class="indicador-senal">＋</span>
        </button>
      `).join("")}
    </div>
  `;
}


/* ==========================================
   ABRIR UNA SEÑAL
========================================== */

contenidoSenales.addEventListener("click", (evento) => {

  const boton = evento.target.closest(".boton-senal");

  if (!boton) return;

  const indice = Number(boton.dataset.senal);
  const senal = senales[indice];

  if (!senal) return;

  contenidoSenales.innerHTML = `
    <div class="mensaje-senal">
      <p class="etiqueta">
        SEÑAL ${String(indice + 1).padStart(2, "0")} · DESCUBIERTA
      </p>

      <h3>${senal.titulo}</h3>

      <p class="texto-senal">${senal.mensaje}</p>

      <button id="regresar-senales">
        VOLVER A LAS SEÑALES
      </button>
    </div>
  `;
});


/* ==========================================
   REGRESAR A LA LISTA DE SEÑALES
========================================== */

contenidoSenales.addEventListener("click", (evento) => {

  if (evento.target.id === "regresar-senales") {
    mostrarSenales();
  }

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

    descripcionDestino.hidden = false;
    contenidoSenales.innerHTML = "";

    if (numero === "1") {
      mostrarSenales();
    }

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
console.log("SEÑALES DEL PLANETA 01: 10");
console.log("DESTINOS DISPONIBLES: 5");
console.log("ESTACIÓN HORIZONTE: BLOQUEADA");
