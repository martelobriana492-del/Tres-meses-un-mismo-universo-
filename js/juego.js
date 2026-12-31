 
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
const musicaDestino = document.getElementById("musica-destino");

let expedicionIniciada = false;

const carpetaAudio = "./audio/";

/* ==========================================
   SISTEMA DE AUDIO
========================================== */

const sonidos = {
  transmision: new Audio(carpetaAudio + "transmision.mp3"),
  cortina: new Audio(carpetaAudio + "cortina.mp3"),
  portal: new Audio(carpetaAudio + "portal.mp3"),
  interfaz: new Audio(carpetaAudio + "interfaz.mp3"),
  alerta: new Audio(carpetaAudio + "alerta.mp3"),
  escaneo: new Audio(carpetaAudio + "escaneo.mp3"),
  descubrimiento: new Audio(carpetaAudio + "descubrimiento.mp3"),
  estacion: new Audio(carpetaAudio + "estacion.mp3")
};

Object.values(sonidos).forEach(sonido => {
  sonido.preload = "auto";
});

function reproducirSonido(nombre) {
  const sonido = sonidos[nombre];

  if (!sonido) return;

  sonido.pause();
  sonido.currentTime = 0;

  sonido.play().catch(error => {
    console.log("No se pudo reproducir el efecto:", nombre, error);
  });
}

function detenerMusicaPortada() {
  if (!musicaPortada) return;

  musicaPortada.pause();
  musicaPortada.currentTime = 0;
}

function detenerMusicaDestino() {
  if (!musicaDestino) return;

  musicaDestino.pause();
  musicaDestino.currentTime = 0;
}

function cambiarMusicaPlaneta(numero) {
  if (!musicaDestino) return;

  detenerMusicaDestino();

  musicaDestino.src =
    carpetaAudio + "planeta" + numero + ".mp3";

  musicaDestino.load();

  musicaDestino.play().catch(() => {
    console.log("La música del planeta necesita activarse nuevamente.");
  });
}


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
   OCHO RECUERDOS · PLANETA 02
========================================== */

const recuerdos = [
  {
    titulo: "El día q Bladi me pidió q fuera su novia",
    mensaje: "Ese día me puse muy feliz, se me salieron las lágrimas de felicidad."
  },
  {
    titulo: "Nuestras palabras bonitas",
    mensaje: "Uno de mis recuerdos favoritos es cuando nos decimos cosas muy bonitas."
  },
  {
    titulo: "Una frase q guardo",
    mensaje: "Nunca olvido cuando me dijiste q rico era sentirse amado por mí."
  },
  {
    titulo: "Amor verdadero y real",
    mensaje: "Guardo con mucho cariño cuando me dijiste q era tu amor verdadero y real."
  },
  {
    titulo: "El comienzo de nosotros",
    mensaje: "El día q nos hicimos novios. Un día muy especial para mí."
  },
  {
    titulo: "Volvernos a conocer",
    mensaje: "Volvernos a conocer. Un recuerdo q también forma parte de nuestra historia."
  },
  {
    titulo: "La primera vez q dijiste amor",
    mensaje: "Nunca voy a olvidar cuando me dijiste por primera vez «amor» en un audio."
  },
  {
    titulo: "Lo q más valoro de nosotros",
    mensaje: "Lo mucho q nos amamos."
  }
];


/* ==========================================
   CARTA · PLANETA 03
========================================== */

const carta = [
  "No sé en q momento te convertiste en alguien tan importante para mí. Solo sé q, desde q llegaste, mis días tienen algo diferente. Ya no me siento sola en las noches y tengo a alguien con quien compartir mis pensamientos, mis alegrías y todos esos sentimientos q a veces no sé cómo explicar.",

  "A veces me pongo a pensar en cómo empezó todo y me parece increíble q alguien con quien antes apenas hablaba terminara convirtiéndose en una de las personas más especiales de mi vida. Si pudiera volver a ese comienzo, volvería a conocerte, volvería a hablar contigo y volvería a elegir cada pequeño momento q nos trajo hasta aquí.",

  "Quiero q sepas q me haces muy feliz. Me encanta sentir q tengo a alguien q me ama de una manera tan bonita, alguien q me hace sentir especial sin tener q pedirlo, alguien con quien puedo ser yo misma y q consigue sacarme una sonrisa incluso en los días más simples.",

  "No quiero q pienses q no valoro las pequeñas cosas, porque son precisamente esas las q más guardo. Tus mensajes, tus palabras, tus ocurrencias, la manera en q me buscas y cada vez q me recuerdas lo mucho q me amas. Quizás para ti sean detalles pequeños, pero para mí significan muchísimo.",

  "Muchas veces me imagino cómo sería nuestro futuro. Pienso en todas las cosas q todavía nos quedan por vivir, en los momentos q algún día podremos compartir y en lo bonito q sería mirar atrás y recordar q todo comenzó con dos personas q poco a poco fueron encontrando algo tan especial en la otra.",

  "No sé qué nos espera más adelante, pero sí sé q quiero seguir construyendo recuerdos contigo. Quiero seguir conociéndote, aprendiendo de ti, acompañándote y demostrándote q mi amor por ti es real.",

  "Gracias por llegar a mi vida y por hacerme tan feliz. No sabes lo mucho q significas para mí y lo bonito q es tenerte. De verdad espero q podamos seguir compartiendo muchísimos momentos juntos, porque no me canso de tenerte en mi vida."
];


/* ==========================================
   OCHO SECRETOS · PLANETA 04
========================================== */

const secretos = [
  {
    titulo: "Algo q no siempre digo",
    mensaje: "Hay muchas cosas q siento por ti q a veces no sé cómo expresar, pero eso no significa q no las sienta."
  },
  {
    titulo: "Cuando te extraño",
    mensaje: "Cuando te extraño, simplemente me pongo a pensar en ti y en lo mucho q me gustaría tenerte cerquita."
  },
  {
    titulo: "Algo q me enamora",
    mensaje: "Tu atención. Me encanta q estés pendiente de mí y q me hagas sentir q soy importante para ti."
  },
  {
    titulo: "Un miedo q tengo",
    mensaje: "Me da miedo q algún día se acabe el amor q sentimos, porque de verdad no quisiera perder algo tan bonito como lo nuestro."
  },
  {
    titulo: "Lo q sueño contigo",
    mensaje: "Quiero cumplir todos mis sueños contigo, compartir muchísimas cosas y poder vivir juntos todo eso q tantas veces imagino."
  },
  {
    titulo: "Cuando recibo un mensaje tuyo",
    mensaje: "Me alegro. Siempre es bonito saber de ti y encontrar un mensajito tuyo."
  },
  {
    titulo: "Algo q quiero q recuerdes",
    mensaje: "Quiero q nunca olvides q mi amor por ti es muy sincero y real. Todo lo q siento por ti nace de verdad y quiero seguir demostrándotelo."
  },
  {
    titulo: "Un secreto más",
    mensaje: "Hay sentimientos q no siempre sé explicar con palabras, pero espero q nunca tengas dudas de lo mucho q te amo."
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
    descripcion: "Ocho pequeños archivos guardan momentos y palabras q forman parte de nuestra historia."
  },

  3: {
    titulo: "Lo que siento",
    descripcion: "Hay cosas q quiero decirte y q merecen un lugar especial dentro de nuestro universo."
  },

  4: {
    titulo: "Lo que no has descubierto",
    descripcion: "Ocho archivos privados guardan pequeños secretos de mi corazón."
  },

  5: {
    titulo: "Simulación: Un día juntos",
    descripcion: "Una simulación especial. Prepárate para descubrir cómo sería compartir un día juntos."
  }
};

 
/* ==========================================
   INICIAR EXPEDICIÓN · SISTEMA CORREGIDO
========================================== */

function iniciarExpedicion() {

  if (expedicionIniciada) return;

  expedicionIniciada = true;

  console.log("INICIANDO EXPEDICIÓN...");

  reproducirSonido("transmision");
  reproducirSonido("cortina");

  // La música no debe detener la transición
  if (musicaPortada) {
    musicaPortada.play().catch(() => {
      console.log("Audio de portada no disponible.");
    });
  }

  portada.style.transition = "opacity 0.9s ease";
  portada.style.opacity = "0";
  portada.style.pointerEvents = "none";

  setTimeout(() => {

    detenerMusicaPortada();

    portada.hidden = true;
    portada.style.display = "none";

    mapa.hidden = false;
    mapa.style.display = "flex";
    mapa.style.opacity = "0";
    mapa.style.transition = "opacity 1.5s ease";

    requestAnimationFrame(() => {
      mapa.style.opacity = "1";
    });

    window.scrollTo(0, 0);

    console.log("EXPEDICIÓN INICIADA CORRECTAMENTE.");

  }, 900);
}

if (botonIniciar) {
  botonIniciar.addEventListener("click", iniciarExpedicion);
} else {
  console.error("ERROR: No se encontró el botón iniciar-expedicion.");
}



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
   MOSTRAR LOS OCHO RECUERDOS
========================================== */

function mostrarRecuerdos() {

  descripcionDestino.hidden = true;

  contenidoSenales.innerHTML = `
    <div class="lista-senales">
      ${recuerdos.map((recuerdo, indice) => `
        <button class="boton-senal" data-recuerdo="${indice}">
          <span class="numero-senal">
            RECUERDO ${String(indice + 1).padStart(2, "0")}
          </span>

          <strong>${recuerdo.titulo}</strong>

          <span class="indicador-senal">＋</span>
        </button>
      `).join("")}
    </div>
  `;
}


/* ==========================================
   MOSTRAR CARTA · PLANETA 03
========================================== */

function mostrarCarta() {

  descripcionDestino.hidden = true;

  contenidoSenales.innerHTML = `
    <div class="mensaje-senal">

      <p class="etiqueta">
        TRANSMISIÓN PRIVADA · BRY
      </p>

      <h3>Una transmisión desde mi corazón</h3>

      <p class="texto-senal" style="text-align:center;">
        Para Bladi, de Bry. ✡️
      </p>

      <div class="cuerpo-carta">
        ${carta.map(parrafo => `
          <p class="texto-senal">${parrafo}</p>
        `).join("")}
      </div>

      <h3>Te amo muchísimo, Bladi. 🖤</h3>

      <p class="texto-senal" style="text-align:center;">
        Hoy, mañana y en todos los capítulos q todavía nos faltan por escribir.
      </p>

      <p class="etiqueta" style="text-align:center;">
        CON TODO MI AMOR, BRY. ✡️
      </p>

      <button id="regresar-carta">
        VOLVER AL PLANETA
      </button>

    </div>
  `;
}


/* ==========================================
   MOSTRAR LOS OCHO SECRETOS · PLANETA 04
========================================== */

function mostrarSecretos() {

  descripcionDestino.hidden = true;

  contenidoSenales.innerHTML = `
    <div class="lista-senales">

      ${secretos.map((secreto, indice) => `
        <button class="boton-senal" data-secreto="${indice}">

          <span class="numero-senal">
            ARCHIVO PRIVADO ${String(indice + 1).padStart(2, "0")}
          </span>

          <strong>${secreto.titulo}</strong>

          <span class="indicador-senal">＋</span>

        </button>
      `).join("")}

    </div>
  `;
}


/* ==========================================
   ABRIR UNA SEÑAL
========================================== */

if (contenidoSenales) {

  contenidoSenales.addEventListener("click", (evento) => {

    const boton = evento.target.closest("[data-senal]");

    if (!boton) return;

    const indice = Number(boton.dataset.senal);
    const senal = senales[indice];

    if (!senal) return;

    reproducirSonido("descubrimiento");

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
     ABRIR UN RECUERDO
  ========================================== */

  contenidoSenales.addEventListener("click", (evento) => {

    const boton = evento.target.closest("[data-recuerdo]");

    if (!boton) return;

    const indice = Number(boton.dataset.recuerdo);
    const recuerdo = recuerdos[indice];

    if (!recuerdo) return;

    reproducirSonido("descubrimiento");

    contenidoSenales.innerHTML = `
      <div class="mensaje-senal">

        <p class="etiqueta">
          RECUERDO ${String(indice + 1).padStart(2, "0")} · ARCHIVO DESCUBIERTO
        </p>

        <h3>${recuerdo.titulo}</h3>

        <p class="texto-senal">${recuerdo.mensaje}</p>

        <button id="regresar-recuerdos">
          VOLVER A LOS RECUERDOS
        </button>

      </div>
    `;
  });


  /* ==========================================
     ABRIR UN SECRETO
  ========================================== */

  contenidoSenales.addEventListener("click", (evento) => {

    const boton = evento.target.closest("[data-secreto]");

    if (!boton) return;

    const indice = Number(boton.dataset.secreto);
    const secreto = secretos[indice];

    if (!secreto) return;

    reproducirSonido("descubrimiento");

    contenidoSenales.innerHTML = `
      <div class="mensaje-senal">

        <p class="etiqueta">
          ARCHIVO PRIVADO ${String(indice + 1).padStart(2, "0")} · DESCIFRADO
        </p>

        <h3>${secreto.titulo}</h3>

        <p class="texto-senal">${secreto.mensaje}</p>

        <button id="regresar-secretos">
          VOLVER A LOS ARCHIVOS
        </button>

      </div>
    `;
  });


  /* ==========================================
     REGRESAR A LAS LISTAS
  ========================================== */

  contenidoSenales.addEventListener("click", (evento) => {

    if (evento.target.closest("#regresar-senales")) {
      reproducirSonido("interfaz");
      mostrarSenales();
    }

    if (evento.target.closest("#regresar-recuerdos")) {
      reproducirSonido("interfaz");
      mostrarRecuerdos();
    }

    if (evento.target.closest("#regresar-carta")) {
      reproducirSonido("interfaz");
      mostrarCarta();
    }

    if (evento.target.closest("#regresar-secretos")) {
      reproducirSonido("interfaz");
      mostrarSecretos();
    }

  });

}


/* ==========================================
   ABRIR PLANETAS
========================================== */

const botonesPlanetas = document.querySelectorAll(".destino");

botonesPlanetas.forEach((boton) => {

  boton.addEventListener("click", () => {

    const numero = boton.dataset.planeta;
    const destino = destinos[numero];

    if (!destino) return;

    reproducirSonido("portal");
    reproducirSonido("escaneo");

    cambiarMusicaPlaneta(numero);

    numeroDestino.textContent =
      "DESTINO 0" + numero + " · SEÑAL DETECTADA";

    tituloDestino.textContent = destino.titulo;
    descripcionDestino.textContent = destino.descripcion;

    descripcionDestino.hidden = false;
    contenidoSenales.innerHTML = "";

    if (numero === "1") {
      mostrarSenales();
    }

    if (numero === "2") {
      mostrarRecuerdos();
    }

    if (numero === "3") {
      mostrarCarta();
    }

    if (numero === "4") {
      mostrarSecretos();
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
   ESTACIÓN HORIZONTE
========================================== */

const estacionBloqueada =
  document.querySelector(".estacion-bloqueada");

if (estacionBloqueada) {

  estacionBloqueada.addEventListener("click", () => {

    reproducirSonido("estacion");
    reproducirSonido("alerta");

  });

}


/* ==========================================
   VOLVER AL MAPA
========================================== */

if (botonVolver && pantallaDestino && mapa) {

  botonVolver.addEventListener("click", () => {

    detenerMusicaDestino();
    reproducirSonido("interfaz");

    pantallaDestino.hidden = true;
    mapa.hidden = false;

    mapa.style.opacity = "0";

    requestAnimationFrame(() => {
      mapa.style.transition = "opacity 1s ease";
      mapa.style.opacity = "1";
    });

    window.scrollTo(0, 0);

  });

}


/* ==========================================
   REGISTRO DEL SISTEMA
========================================== */

console.log("SISTEMA B&B: preparado.");
console.log("SISTEMA DE AUDIO: 14 ARCHIVOS CONFIGURADOS.");
console.log("SEÑALES DEL PLANETA 01: 10");
console.log("RECUERDOS DEL PLANETA 02: 8");
console.log("CARTA DEL PLANETA 03: INCORPORADA");
console.log("SECRETOS DEL PLANETA 04: 8");
console.log("DESTINOS DISPONIBLES: 5");
console.log("ESTACIÓN HORIZONTE: BLOQUEADA");
