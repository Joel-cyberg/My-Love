// ======================================
// FRASES PARA SAMY
// ======================================

const frases = [

    "La amo ❤️",

    "La quiero muchísimo 💗",

    "La adoro ❤️",

    "Usted es el amor de mi vida 💕",

    "Mi corazón es suyo ❤️",

    "I love you ❤️",

    "Je t'aime 💖",

    "Ti amo 🌹",

    "Ich liebe dich 💕",

    "大好きです ❤️",

    "La amo con todo mi corazón 💓",

    "Usted es mi persona favorita 🫶",

    "La elegiría una y otra vez 🌸",

    "Usted hace mis días más bonitos 🌷",

    "Me hace muy feliz ❤️",

    "La quiero hasta el infinito ✨",

    "Usted ocupa un lugar enorme en mi corazón 💖",

    "La amo con todo lo que soy ❤️",

    "Mi lugar favorito es a su lado 🫶",

    "Usted es mi casualidad favorita ✨",

    "Mi corazón siempre encuentra el camino hacia usted ❤️",

    "Si tuviera que elegirla otra vez, volvería a hacerlo 🌸",

    "No existe palabra suficientemente grande para lo que siento por usted 💗",

    "La amo más de lo que las palabras pueden explicar ❤️",

    "Si pudiera, se lo diría cada segundo del día 💕",

    "La amo muchísimo ❤️",

    "La quiero hoy, mañana y todos los días 💖",

    "Usted es una de las cosas más bonitas de mi vida 🌹",

    "La amo de una manera que no sé explicar ❤️",

    "Mi corazón la eligió a usted ❤️",

    "Siempre voy a querer verla sonreír 🌸",

    "Usted hace que todo se sienta un poquito más bonito 💗",

    "La amo más de lo que puedo decirle ❤️",

    "Entre tantos caminos, me alegra haber encontrado el suyo 🌸"

];


let indice = 0;


// ======================================
// ENTRAR AL SANTUARIO
// ======================================

function entrarSantuario() {

    document
        .getElementById("inicio")
        .style.display = "none";


    document
        .getElementById("santuario")
        .style.display = "block";


    // Crear muchos pétalos al comenzar

    for (let i = 0; i < 20; i++) {

        setTimeout(
            crearPetalo,
            i * 150
        );

    }

}


// ======================================
// SIGUIENTE FRASE
// ======================================

function siguienteFrase() {

    const frase =
        document.getElementById("frase");


    // Animación de cambio

    frase.style.animation = "none";

    void frase.offsetWidth;

    frase.style.animation =
        "aparecer .8s";


    // Cambiar texto

    frase.textContent =
        frases[indice];


    indice++;


    // Cuando termina todas

    if (indice >= frases.length) {

        indice = 0;


        document
            .getElementById("final")
            .style.display = "block";


        // Más pétalos para el final

        for (let i = 0; i < 30; i++) {

            setTimeout(
                crearPetalo,
                i * 100
            );

        }

    }

}


// ======================================
// CREAR PÉTALO
// ======================================

function crearPetalo() {

    const petalo =
        document.createElement("div");


    petalo.className =
        "petalo";


    petalo.textContent =
        "🌸";


    petalo.style.left =
        Math.random() * 100 + "vw";


    petalo.style.fontSize =
        (12 + Math.random() * 20) + "px";


    petalo.style.animationDuration =
        (5 + Math.random() * 7) + "s";


    document
        .getElementById("petalos")
        .appendChild(petalo);


    setTimeout(() => {

        petalo.remove();

    }, 14000);

}


// ======================================
// LLUVIA DE SAKURA
// ======================================

setInterval(

    crearPetalo,

    550

);


// ======================================
// CREAR ESTRELLAS
// ======================================

function crearEstrellas() {

    const contenedor =
        document.getElementById("estrellas");


    for (let i = 0; i < 70; i++) {

        const estrella =
            document.createElement("div");


        estrella.className =
            "estrella";


        estrella.textContent =
            "✦";


        estrella.style.left =
            Math.random() * 100 + "vw";


        estrella.style.top =
            Math.random() * 100 + "vh";


        estrella.style.fontSize =
            (4 + Math.random() * 8) + "px";


        estrella.style.animationDelay =
            Math.random() * 3 + "s";


        contenedor.appendChild(
            estrella
        );

    }

}


crearEstrellas();