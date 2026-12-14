
/* =========================
   TOUR DATES
========================= */

const tourDates = [
    {
        date: "2027-03-02",
        region: "USA",
        city: "Dallas, TX",
        venue: "House of Blues",
        status: "subscribe",
    link: "#"
    },
    {
        date: "2027-03-03",
        region: "USA",
        city: "Houston, TX",
        venue: "House of Blues Houston",
        status: "subscribe",
    link: "#"
    },
    {
        date: "2027-03-07",
        region: "USA",
        city: "Los Angeles, CA",
        venue: "The Wiltern",
        status: "subscribe",
    link: "#"
    },
    {
        date: "2027-03-11",
        region: "USA",
        city: "Chicago, IL",
        venue: "Aragon Ballroom",
        status: "subscribe",
    link: "#"
    },
    {
        date: "2027-03-19",
        region: "USA",
        city: "Silver Spring, MD",
        venue: "The Fillmore Silver Spring",
        status: "subscribe",
    link: "#"
    },
    {
        date: "2027-03-17",
        region: "USA",
        city: "Philadelphia, PA",
        venue: "The Fillmore Philadelphia",
        status: "subscribe",
    link: "#"
    },
    {
        date: "2027-03-13",
        region: "USA",
        city: "New York, NY",
        venue: "United Palace Theater",
        status: "subscribe",
    link: "#"
    },
    {
        date: "2027-03-20",
        region: "USA",
        city: "Wallingford, CT",
        venue: "The Dome at Oakdale",
        status: "subscribe",
    link: "#"
    },
    {
        date: "2027-03-21",
        region: "USA",
        city: "Boston, MA",
        venue: "House of Blues Boston",
        status: "subscribe",
    link: "#"
    },
    {
        date: "2027-03-25",
        region: "USA",
        city: "Hollywood, FL",
        venue: "Hard Rock Live Hollywood",
        status: "subscribe",
    link: "#"
    },
    {
        date: "2027-03-26",
        region: "USA",
        city: "Orlando, FL",
        venue: "Hard Rock Live",
        status: "subscribe",
    link: "#"
    },
    {
        date: "2027-03-27",
        region: "USA",
        city: "Atlanta, GA",
        venue: "Coca-Cola Roxy",
        status: "subscribe",
    link: "#"
    }
   /* {
    date: "2026-12-15",
    region: "EUROPE",
    city: "Madrid, España",
    venue: "Movistar Arena",
    status: "tickets",
    link: "#"
},
{
    date: "2027-06-20",
    region: "LATAM",
    city: "Bogotá, Colombia",
    venue: "Movistar Arena",
    status: "coming-soon",
    link: "#"
}*/
];


/* =========================
   BUTTON ASSETS
========================= */

const tourButtons = {
    "tickets": {
        image: "assets/images/buttons/buy-tickets.webp",
        label: "Buy Tickets"
    },
    "coming-soon": {
        image: "assets/images/buttons/coming-soon.webp",
        label: "Coming Soon"
    },
    "sold-out": {
        image: "assets/images/buttons/sold-out.webp",
        label: "Sold Out"
    },
    "subscribe": {
        image: "assets/images/buttons/subscribe.webp",
        label: "Subscribe"
    }
};

const subscribeURL = "https://www.deivoficial.com/fandom";


/* =========================
   UPCOMING DATES
========================= */

function getUpcomingDates() {

    const today = new Date();

    today.setHours(0, 0, 0, 0);

    return tourDates
        .filter(show => {
            const date = new Date(show.date + "T00:00:00");
            return date >= today;
        })
        .sort((a, b) => a.date.localeCompare(b.date));

}


/* =========================
   DEFAULT REGION
========================= */

function getDefaultRegion() {

    const upcoming = getUpcomingDates();

    return upcoming.length
        ? upcoming[0].region
        : "USA";

}


/* =========================
   DATE FORMAT
========================= */

function formatTourDate(value) {

    const date = new Date(value + "T00:00:00");

    return {
        day: String(date.getDate()).padStart(2, "0"),

        month: date.toLocaleString("en-US", {
            month: "short"
        }).toUpperCase()
    };

}


/* =========================
   RENDER BUTTON
========================= */

function renderTourButton(show) {

    const button = tourButtons[show.status]
        || tourButtons["coming-soon"];

    if (show.status === "tickets" || show.status === "subscribe") {

        const isSubscribe = show.status === "subscribe";

        const link = isSubscribe
            ? subscribeURL
            : (show.link || "#");

        return `
            <a class="tour-button tour-button-tickets"
               href="${link}"
               target="_blank"
               rel="noopener noreferrer"
               aria-label="${button.label} for ${show.city}">

                <img src="${button.image}"
                     alt="${button.label}">

            </a>
        `;

    }

    return `
        <span class="tour-button tour-button-disabled">

            <img src="${button.image}"
                 alt="${button.label}">

        </span>
    `;

}


/* =========================
   RENDER TOUR
========================= */

function renderTour(region) {

    const container = document.getElementById("tour-dates");

    if (!container) return;

    const shows = getUpcomingDates()
        .filter(show => show.region === region);

   if (!shows.length) {

    container.innerHTML = `
        <div class="tour-empty">

            <strong>¡MUY PRONTO!</strong>

            <span>
                Regístrate y entérate antes que nadie de las nuevas fechas del tour.
            </span>

            <a class="tour-button tour-button-subscribe"
   href="${subscribeURL}"
               target="_blank"
               rel="noopener noreferrer"
               aria-label="Subscribe for ${region} tour updates">

                <img src="assets/images/buttons/subscribe.webp"
                     alt="Subscribe">

            </a>

            ${region === "LATAM" ? `
    <img class="tour-flags"
         src="assets/images/banderas.webp"
         alt="Latin American flags">
` : ""}

        </div>
    `;

    return;

}

    container.innerHTML = shows.map(show => {

        const date = formatTourDate(show.date);

        return `
            <article class="tour-row">

                <div class="tour-date">

                    <span class="tour-day">
                        ${date.day}
                    </span>

                    <span class="tour-month">
                        ${date.month}
                    </span>

                </div>

                <div class="tour-info">

                    <h2 class="tour-city">
                        ${show.city}
                    </h2>

                    <p class="tour-venue">
                        ${show.venue}
                    </p>

                </div>

                ${renderTourButton(show)}

            </article>
        `;

    }).join("");

}


/* =========================
   TEMPORARY LINKS
========================= */

document.addEventListener("click", event => {

const button = event.target.closest(
    ".tour-button-tickets, .tour-button-subscribe"
);
    if (button && button.getAttribute("href") === "#") {
        event.preventDefault();
    }

});
