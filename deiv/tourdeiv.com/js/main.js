/* =========================
   LOADER CONFIGURATION
========================= */

const MIN_LOADER_TIME = 2000;
const MAX_LOADER_TIME = 15000;
const LOADER_TRANSITION = 800;

const loader = document.getElementById("loader");
const canvas = document.getElementById("loader-spiral");
const logo = document.querySelector(".loader-logo");

let loaderFinished = false;


/* =========================
   DRAW SPIRAL
========================= */

function drawSpiral() {

    const ctx = canvas.getContext("2d");

    const size = 2048;
    const center = size / 2;
    const radius = size * 0.75;

    const arms = 12;
    const twist = 2.1;

    const styles = getComputedStyle(document.documentElement);

    const green = styles
        .getPropertyValue("--flavorz-green").trim();

    const burgundy = styles
        .getPropertyValue("--flavorz-burgundy").trim();

    canvas.width = size;
    canvas.height = size;

    // Background

    ctx.fillStyle = burgundy;
    ctx.fillRect(0, 0, size, size);

    ctx.translate(center, center);

    // Spiral arms

    const angleStep = (Math.PI * 2) / arms;
    const armWidth = angleStep / 2;

    for (let i = 0; i < arms; i++) {

        const baseAngle = i * angleStep;

        ctx.beginPath();
        ctx.moveTo(0, 0);

        // First edge

        for (let r = 0; r <= radius; r += 3) {

            const angle =
                baseAngle +
                twist * Math.pow(r / radius, 0.65);

            ctx.lineTo(
                r * Math.cos(angle),
                r * Math.sin(angle)
            );

        }

        // Second edge

        for (let r = radius; r >= 0; r -= 3) {

            const angle =
                baseAngle +
                armWidth +
                twist * Math.pow(r / radius, 0.65);

            ctx.lineTo(
                r * Math.cos(angle),
                r * Math.sin(angle)
            );

        }

        ctx.closePath();
        ctx.fillStyle = green;
        ctx.fill();

    }

}

drawSpiral();


/* =========================
   WAIT FOR PAGE
========================= */

function waitForPage() {

    return new Promise(resolve => {

        if (document.readyState === "complete") {

            resolve();

        } else {

            window.addEventListener("load", resolve, {
                once: true
            });

        }

    });

}


/* =========================
   WAIT FOR LOGO
========================= */

async function waitForLogo() {

    try {

        await logo.decode();

    } catch (error) {

        console.warn("Loader logo could not be decoded.");

    }

}


/* =========================
   DELAY
========================= */

function delay(ms) {

    return new Promise(resolve => {

        setTimeout(resolve, ms);

    });

}


/* =========================
   HIDE LOADER
========================= */

function hideLoader() {

    if (loaderFinished) return;

    loaderFinished = true;

    document.body.classList.add("is-ready");
    loader.classList.add("is-hidden");

    setTimeout(() => {

        document.body.classList.remove("is-loading");

        loader.remove();

    }, LOADER_TRANSITION);

}


/* =========================
   INITIALIZE
========================= */

async function initLoader() {

    await Promise.race([

        Promise.all([

            waitForPage(),

            // Minimum visible time with logo
            waitForLogo().then(() => delay(MIN_LOADER_TIME))

        ]),

        // Safety timeout
        delay(MAX_LOADER_TIME)

    ]);

    hideLoader();

}

initLoader();


/* =========================
   TOUR REGION SELECTORS
========================= */

let activeRegion = getDefaultRegion();


const regionButtons = document.querySelectorAll(".region-hit");

function selectRegion(region) {

    activeRegion = region;

    regionButtons.forEach(button => {

        const isActive = button.dataset.region === region;

        button.classList.toggle("is-active", isActive);

        button.setAttribute(
            "aria-pressed",
            String(isActive)
        );

    });

    const tourScroll = document.getElementById("tour-scroll");

    if (tourScroll) {
        tourScroll.scrollTop = 0;
    }

    renderTour(activeRegion);

}


/* REGION EVENTS */

regionButtons.forEach(button => {

    button.addEventListener("click", () => {

        selectRegion(button.dataset.region);

    });

    button.addEventListener("keydown", event => {

        if (event.key === "Enter" || event.key === " ") {

            event.preventDefault();

            selectRegion(button.dataset.region);

        }

    });

});


/* INITIAL REGION */

selectRegion(activeRegion);


/* =========================
   REGION HINT
========================= */

const regionHint = document.getElementById("region-hint");

let regionHintTimer;
let regionHintDismissed = false;


/* POSITION HINT */

function positionRegionHint() {

    const scene = document.getElementById("scene");

    const svgSelector = window.matchMedia(
        "(orientation: portrait)"
    ).matches
        ? ".regions-mobile"
        : ".regions-desktop";

    const activeButton = document.querySelector(
    `${svgSelector} .region-hit[data-region="USA"]`
);

    if (!scene || !activeButton || !regionHint) return;

    const sceneRect = scene.getBoundingClientRect();
    const buttonRect = activeButton.getBoundingClientRect();

    const x = buttonRect.left
        + buttonRect.width / 2
        - sceneRect.left;

    const y = buttonRect.top
        - sceneRect.top;

    const halfWidth = regionHint.offsetWidth / 2;

    const safeX = Math.max(
        halfWidth + 8,
        Math.min(sceneRect.width - halfWidth - 8, x)
    );

    regionHint.style.left = `${safeX}px`;
    regionHint.style.top = `${y}px`;

}


/* SHOW HINT */

function showRegionHint() {

    if (!regionHint || regionHintDismissed) return;

    positionRegionHint();

    regionHint.classList.add("is-visible");

    clearTimeout(regionHintTimer);

    regionHintTimer = setTimeout(hideRegionHint, 5000);

}


/* HIDE HINT */

function hideRegionHint() {

    regionHintDismissed = true;

    clearTimeout(regionHintTimer);

    if (regionHint) {
        regionHint.classList.remove("is-visible");
    }

}


/* WAIT FOR LOADER */

const regionHintObserver = new MutationObserver(() => {

    if (document.body.classList.contains("is-ready")) {

        regionHintObserver.disconnect();

        setTimeout(showRegionHint, 800);

    }

});

if (document.body.classList.contains("is-ready")) {

    setTimeout(showRegionHint, 800);

} else {

    regionHintObserver.observe(document.body, {
        attributes: true,
        attributeFilter: ["class"]
    });

}


/* HIDE ON REGION INTERACTION */

document.querySelectorAll(".region-hit").forEach(button => {

    button.addEventListener("click", hideRegionHint);

    button.addEventListener("keydown", event => {

        if (event.key === "Enter" || event.key === " ") {
            hideRegionHint();
        }

    });

});


/* RESPONSIVE POSITION */

window.addEventListener("resize", () => {

    if (regionHint?.classList.contains("is-visible")) {
        positionRegionHint();
    }

});