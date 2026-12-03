
/* =========================
   CONFIGURACIÓN
========================= */

const introVideo = document.getElementById("intro-video");
const animationVideo = document.getElementById("animation-video");
const countdown = document.getElementById("countdown");

const fadeDuration = 1.7;
const countdownDuration = 5000;

const targetDate = new Date(
    "2026-12-03T23:59:00-04:00"
).getTime();

let currentPhase = "intro";
let countdownTimeout = null;
let animationDisabled = false;


/* =========================
   CONFIGURACIÓN DE VIDEOS
========================= */

[introVideo, animationVideo].forEach(video => {

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");

});


/* =========================
   CONTEO REGRESIVO
========================= */

function updateCountdown() {

    const now = Date.now();

    const distance = Math.max(0, targetDate - now);

    const totalSeconds = Math.ceil(distance / 1000);

    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const format = (number) =>
        String(number).padStart(2, "0");

    countdown.textContent =
        `${format(hours)}:${format(minutes)}:${format(seconds)}`;

}

updateCountdown();

setInterval(updateCountdown, 250);


/* =========================
   CONTROL DE VISIBILIDAD
========================= */

function showElement(element) {

    [introVideo, animationVideo, countdown].forEach(item => {

        item.classList.toggle(
            "is-visible",
            item === element
        );

    });

}


/* =========================
   MOSTRAR CONTADOR
========================= */

function showCountdown() {

    if (currentPhase === "countdown") return;

    currentPhase = "countdown";

    clearTimeout(countdownTimeout);

    showElement(countdown);

    if (!animationDisabled) {

        countdownTimeout = setTimeout(
            playAnimation,
            countdownDuration
        );

    }

}


/* =========================
   VIDEO DE INTRODUCCIÓN
========================= */

introVideo.addEventListener("playing", () => {

    if (currentPhase === "intro") {

        showElement(introVideo);

    }

});


introVideo.addEventListener("timeupdate", () => {

    if (currentPhase !== "intro") return;

    if (!Number.isFinite(introVideo.duration)) return;

    const remainingTime =
        introVideo.duration - introVideo.currentTime;

    if (remainingTime <= fadeDuration) {

        showCountdown();

    }

});


introVideo.addEventListener("ended", () => {

    if (currentPhase === "intro") {

        showCountdown();

    }

});


introVideo.addEventListener("error", () => {

    if (currentPhase === "intro") {

        showCountdown();

    }

});


/* =========================
   VIDEO SECUNDARIO
========================= */

async function playAnimation() {

    if (animationDisabled) return;

    if (currentPhase !== "countdown") return;

    currentPhase = "animation-loading";

    introVideo.pause();

    try {

        animationVideo.currentTime = 0;
        animationVideo.muted = true;

        // El contador permanece visible
        // hasta que el video comience a reproducirse.

        await animationVideo.play();

    } catch (error) {

        console.warn(
            "Error al reproducir la animación:",
            error
        );

        animationDisabled = true;

        showCountdown();

    }

}


animationVideo.addEventListener("playing", () => {

    if (
        currentPhase === "animation-loading" ||
        currentPhase === "animation"
    ) {

        currentPhase = "animation";

        showElement(animationVideo);

    }

});


animationVideo.addEventListener("timeupdate", () => {

    if (currentPhase !== "animation") return;

    if (!Number.isFinite(animationVideo.duration)) return;

    const remainingTime =
        animationVideo.duration - animationVideo.currentTime;

    if (remainingTime <= fadeDuration) {

        showCountdown();

    }

});


animationVideo.addEventListener("ended", () => {

    if (currentPhase === "animation") {

        showCountdown();

    }

});


animationVideo.addEventListener("error", () => {

    animationDisabled = true;

    clearTimeout(countdownTimeout);

    if (
        currentPhase === "animation" ||
        currentPhase === "animation-loading"
    ) {

        showCountdown();

    }

});


/* =========================
   INICIAR EXPERIENCIA
========================= */

async function startExperience() {

    try {

        await introVideo.play();

        if (
            currentPhase === "intro" &&
            !introVideo.paused
        ) {

            showElement(introVideo);

        }

    } catch (error) {

        console.warn(
            "Error al reproducir la introducción:",
            error
        );

        if (currentPhase === "intro") {

            showCountdown();

        }

    }

}

startExperience();
