
/* =========================
   CONFIGURACIÓN
========================= */

const VERSION = '20261203-11';

const targetDate = new Date(
    '2026-12-03T23:59:00-04:00'
).getTime();

const switchDate = targetDate - 2 * 60 * 60 * 1000;

const countdownDelay = 3000;
const backupCountdownDelay = 1000;

const test = new URLSearchParams(location.search).get('test');
const started = Date.now();

const countdown = document.getElementById('countdown');

const videos = [
    'intro-video',
    'animation-video'
].map(id => document.getElementById(id));

const backups = [
    'intro-backup',
    'animation-backup'
].map(id => document.getElementById(id));

const sources = [
    'video/intro.mp4',
    'video/animation.mp4'
];

let released = false;
const landing = document.querySelector('.landing');
const releaseCenter = document.querySelector('.release-center');
const releaseInfo = document.querySelector('.release-info');
function activateRelease() {
    if (released) return;
    released = true;
    stage = -1;
    token++;
    clearTimeout(countdownRevealTimer);
    videos.forEach(video => { video.pause(); video.removeAttribute('src'); video.load(); });
    document.querySelector('.center-content').hidden = true;
    document.querySelector('.presave-button').hidden = true;
    releaseCenter.hidden = false;
    releaseInfo.hidden = false;
    landing.classList.add('is-released');
    document.querySelector('meta[name="theme-color"]').content = '#202020';
}
let stage = -1;
let pending = false;
let retryAt = 0;
let token = 0;

let countdownRevealTimer = null;
let countdownMode = null;


/* =========================
   APARICIÓN DEL CONTADOR
========================= */

function revealCountdown(mode) {

    if (countdown.classList.contains('is-visible')) return;

    // Evitar reiniciar el temporizador en cada loop.
    if (countdownMode === mode) return;

    clearTimeout(countdownRevealTimer);

    countdownMode = mode;

    const delay = mode === 'video'
        ? countdownDelay
        : backupCountdownDelay;

    countdownRevealTimer = setTimeout(() => {

        countdown.classList.add('is-visible');

    }, delay);

}


/* =========================
   SELECCIÓN DEL VIDEO
========================= */

function desiredStage() {

    if (test === '1') return 0;

    if (test === '2') return 1;

    if (test === 'switch') {
        return Date.now() - started >= 10000 ? 1 : 0;
    }

    return Date.now() >= switchDate ? 1 : 0;

}


/* =========================
   IMAGEN DE RESPALDO
========================= */

function showBackup(confirmed = false) {

    videos.forEach(video => {
        video.classList.remove('is-visible');
    });

    backups.forEach((img, i) => {
        img.classList.toggle('is-visible', i === stage);
    });

    // Solo adelantar el contador si el video
    // realmente está bloqueado o ha fallado.

    if (confirmed) {
        revealCountdown('backup');
    }

}


/* =========================
   MOSTRAR VIDEO
========================= */

function showVideo(i) {

    if (
        i !== stage ||
        test === 'backup' ||
        videos[i].paused
    ) return;

    backups.forEach(img => {
        img.classList.remove('is-visible');
    });

    videos.forEach((video, index) => {
        video.classList.toggle('is-visible', index === i);
    });

    revealCountdown('video');

}


/* =========================
   REPRODUCCIÓN
========================= */

function tryPlay(force = false) {

    if (released || stage < 0 || test === 'backup') return;

    const i = stage;
    const video = videos[i];

    if (!video.paused && !video.error && !pending) return;

    if (!force && (pending || Date.now() < retryAt)) return;

    const current = ++token;

    pending = true;
    retryAt = Date.now() + 5000;

    if (!video.getAttribute('src')) {
        video.src = `${sources[i]}?v=${VERSION}`;
    }

    if (video.error) {
        video.load();
    }

    video.muted = true;

    function failed(error) {

        if (current !== token || stage !== i) return;

        pending = false;

        showBackup(true);

        console.warn('Video no disponible:', error);

    }

    try {

        Promise.resolve(video.play()).then(() => {

            if (current !== token || stage !== i) return;

            pending = false;

            showVideo(i);

        }).catch(failed);

    } catch (error) {

        failed(error);

    }

}


/* =========================
   EVENTOS DE VIDEO
========================= */

videos.forEach((video, i) => {

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.loop = true;

    video.addEventListener('playing', () => {

        if (stage !== i) {

            video.pause();
            return;

        }

        pending = false;

        showVideo(i);

    });

    ['pause', 'error'].forEach(event => {

        video.addEventListener(event, () => {

            if (stage !== i) return;

            showBackup(true);

            pending = false;
            retryAt = Date.now() + 5000;

        });

    });

});


/* =========================
   SINCRONIZAR ETAPA
========================= */

function syncStage() {

    const next = desiredStage();

    if (next !== stage) {

        stage = next;

        token++;

        pending = false;
        retryAt = 0;

        videos.forEach((video, i) => {

            if (i !== stage) {
                video.pause();
            }

        });

        showBackup(test === 'backup');

    }

    tryPlay();

}


/* =========================
   CONTEO REGRESIVO
========================= */

function updateCountdown() {
    if (released) return;
    if (test === 'release' || (test === 'launch' && Date.now() - started >= 10000) || (!['1','2','switch','backup','launch'].includes(test) && Date.now() >= targetDate)) {
        activateRelease();
        return;
    }

    const total = Math.ceil(
        Math.max(0, targetDate - Date.now()) / 1000
    );

    const format = n => String(n).padStart(2, '0');

    const hours = Math.floor(total / 3600);
    const minutes = Math.floor(total % 3600 / 60);
    const seconds = total % 60;

    countdown.textContent =
        `${format(hours)}:${format(minutes)}:${format(seconds)}`;

    syncStage();

}


/* =========================
   RESPALDO POR CARGA LENTA
========================= */

// Si el navegador no reproduce el video
// ni devuelve un error, evitar que el
// contador permanezca oculto indefinidamente.

setTimeout(() => {

    if (!released && !countdownMode) {

        revealCountdown('backup');

    }

}, 5000);


/* =========================
   INICIAR EXPERIENCIA
========================= */

updateCountdown();

setInterval(updateCountdown, 250);

document.addEventListener('visibilitychange', () => {

    if (!document.hidden) {

        updateCountdown();
        tryPlay(true);

    }

});

window.addEventListener('pageshow', () => {

    updateCountdown();
    tryPlay(true);

});

document.addEventListener('pointerdown', () => {

    tryPlay(true);

}, { passive: true });
