const tourDatesUSA = [
  {
    date: "AUG 19",
    city: "SAN JOSE, CA",
    venue: "SAP Center",
    status: "soldout",
    labelStatus: "soldout"
  },
  {
    date: "AUG 21",
    city: "INGLEWOOD, CA",
    venue: "KIA FORUM",
    status: "soldout",
    labelStatus: "soldout"
  },
  {
    date: "AUG 23",
    city: "SAN DIEGO, CA",
    venue: "Viejas Arena",
    status: "soldout",
    labelStatus: "soldout"
  },
  {
    date: "AUG 27",
    city: "HOUSTON, TX",
    venue: "Toyota Center",
    status: "soldout",
    labelStatus: "soldout"
  },
  {
    date: "AUG 28",
    city: "IRVING, TX",
    venue: "Toyota Music Factory",
    status: "soldout",
    labelStatus: "soldout"
  },
  {
    date: "AUG 30",
    city: "ATLANTA, GA",
    venue: "Gas South Arena",
    status: "soldout",
    labelStatus: "soldout"
  },
  {
    date: "SEP 02",
    city: "BALTIMORE, MD",
    venue: "CFG Arena",
    status: "soldout",
    labelStatus: "soldout"
  },
  {
    date: "SEP 05",
    city: "CHICAGO, IL",
    venue: "United Center",
    status: "soldout",
    labelStatus: "soldout"
  },
  {
    date: "SEP 08",
    city: "BROOKLYN, NY",
    venue: "Barclays Center",
    status: "soldout",
    labelStatus: "soldout"
  },
  {
    date: "SEP 09",
    city: "BROOKLYN, NY",
    venue: "Barclays Center",
    status: "soldout",
    labelStatus: "soldout"
  },
  {
    date: "SEP 11",
    city: "MIAMI, FL",
    venue: "Kaseya Center",
    status: "soldout",
    labelStatus: "soldout"
  },
  {
    date: "SEP 12",
    city: "MIAMI, FL",
    venue: "Kaseya Center",
    status: "soldout",
    labelStatus: "soldout"
  },
  {
    date: "SEP 13",
    city: "ORLANDO, FL",
    venue: "Kia Center",
    status: "soldout",
    labelStatus: "soldout"
  },
  {
    date: "SEP 16",
    city: "BOSTON, MA",
    venue: "Agganis Arena",
    status: "soldout",
    labelStatus: "soldout"
  },
  {
    date: "SEP 17",
    city: "READING, PA",
    venue: "Santander Arena",
    status: "soldout",
    labelStatus: "soldout"
  },
  {
    date: "SEP 19",
    city: "ORLANDO, FL",
    venue: "Kia Center",
    status: "soldout",
    labelStatus: "soldout"
  },
  {
    date: "SEP 24",
    city: "SAN JUAN, PR",
    venue: "Coliseo de Puerto Rico",
    status: "soldout",
    labelStatus: "soldout"
  },
  {
    date: "SEP 25",
    city: "SAN JUAN, PR",
    venue: "Coliseo de Puerto Rico",
    status: "soldout",
    labelStatus: "soldout"
  },
  {
    date: "SEP 26",
    city: "SAN JUAN, PR",
    venue: "Coliseo de Puerto Rico",
    status: "soldout",
    labelStatus: "soldout"
  },
  {
    date: "SEP 27",
    city: "SAN JUAN, PR",
    venue: "Coliseo de Puerto Rico",
    status: "soldout",
    labelStatus: "soldout"
  },
  {
    date: "OCT 01",
    city: "SAN JUAN, PR",
    venue: "Coliseo de Puerto Rico",
    status: "soldout",
    labelStatus: "soldout"
  },
  {
    date: "OCT 02",
    city: "SAN JUAN, PR",
    venue: "Coliseo de Puerto Rico",
    status: "soldout",
    labelStatus: "soldout"
  },
  {
    date: "OCT 03",
    city: "SAN JUAN, PR",
    venue: "Coliseo de Puerto Rico",
    status: "soldout",
    labelStatus: "soldout"
  }
];

const tourDatesLATAM = [
  {
    date: "JAN 15",
    city: "CDMX, MÉXICO",
    venue: "Palacio de los Deportes",
    status: "soldout",
    labelStatus: "soldout"
  },
  {
    date: "JAN 16",
    city: "CDMX, MÉXICO",
    venue: "Palacio de los Deportes",
    status: "tickets",
    url: "https://www.ticketmaster.com.mx/event/1400658BC7CFBA06",
    labelStatus: "newdate"
  },
  {
    date: "JAN 22", 
    city: "MONTERREY, MÉXICO",
    venue: "Arena Monterrey",
    status: "soldout",
    labelStatus: "soldout"
  },
  {
    date: "JAN 23", 
    city: "MONTERREY, MÉXICO",
    venue: "Arena Monterrey",
    status: "tickets",
    url: "https://web2.superboletos.com/SuperBoletos/landing-evento?event_id=Iol6NI59xT4wKI7yQABNsw ",
    labelStatus: "newdate"
  },
  {
    date: "FEB 12",
    city: "BOGOTÁ, COLOMBIA",
    venue: "El Corazón de Bogotá Arena",
    status: "tickets",
    url: "https://www.tuboleta.com/es/eventos/omar-courtz-por-si-manana-no-estoy-2027-bogota",
    labelStatus: "newtickets"
  },
  {
    date: "FEB 13",
    city: "MEDELLÍN, COLOMBIA",
    venue: "Davi Arena",
    status: "tickets",
    url: "https://web.tuboleta.com/images/Eventos/Omar-Courtz-Por-Si-Manana-No-Estoy-Medellin/index.html",
    labelStatus: "newtickets"
  },
  {
    date: "FEB 19",
    city: "CARACAS, VENEZUELA",
    venue: "Poliedro de Caracas",
    status: "register",
    url: "http://ousioficial.com/registro-tour",
    labelStatus: "newdate"
  },
  {
    date: "APR 06",
    city: "SANTIAGO, CHILE",
    venue: "Santander Arena",
    status: "soldout",
    labelStatus: "soldout"
  },
  {
    date: "APR 07",
    city: "SANTIAGO, CHILE",
    venue: "Santander Arena",
    status: "tickets",
    url: "https://www.puntoticket.com/omar-courtz",
    labelStatus: "newtickets"
  },
  {
    date: "APR 16",
    city: "BUENOS AIRES, ARGENTINA",
    venue: "Movistar Arena",
    status: "tickets",
    url: "https://www.movistararena.com.ar/show/949f1877-625b-479f-893a-1ae09da0f00f",
    labelStatus: "newtickets"
  },
  {
    date: "APR 23",
    city: "STO. DOMINGO, RD",
    venue: "Palacio de los Deportes",
    status: "register",
    url: "http://ousioficial.com/registro-tour",
    labelStatus: "newdate"
  }
];

/* =========================================================
   OUSI PASS
   Usa las mismas fechas de USA
========================================================= */

const tourDatesOUSIPASS = [
  {
    date: "SEP 05",
    city: "CHICAGO, IL",
    venue: "United Center",
    status: "soldout",
    labelStatus: "soldout"
  },
  {
    date: "SEP 08",
    city: "BROOKLYN, NY",
    venue: "Barclays Center",
    status: "soldout",
    labelStatus: "soldout"
  },
  {
    date: "SEP 09",
    city: "BROOKLYN, NY",
    venue: "Barclays Center",
    status: "soldout",
    labelStatus: "soldout"
  },
  {
    date: "SEP 11",
    city: "MIAMI, FL",
    venue: "Kaseya Center",
    status: "soldout",
    labelStatus: "soldout"
  },
  {
    date: "SEP 12",
    city: "MIAMI, FL",
    venue: "Kaseya Center",
    status: "soldout",
    labelStatus: "soldout"
  },
  {
    date: "SEP 13",
    city: "ORLANDO, FL",
    venue: "Kia Center",
    status: "soldout",
    labelStatus: "soldout"
  },
  {
    date: "SEP 16",
    city: "BOSTON, MA",
    venue: "Agganis Arena",
    status: "tickets",
    url: "https://vip.porsimanananoestoy.com/event/omar-courtz-por-si-manana-no-estoy-hvyvlm",
    labelStatus: "newtickets"
  },
  {
    date: "SEP 17",
    city: "READING, PA",
    venue: "Santander Arena",
    status: "tickets",
    url: "https://vip.porsimanananoestoy.com/event/omar-courtz-por-si-manana-no-estoy-m1x81t",
    labelStatus: "newtickets"
  },
  {
    date: "SEP 19",
    city: "ORLANDO, FL",
    venue: "Kia Center",
    status: "tickets",
    url: "https://vip.porsimanananoestoy.com/event/omar-courtz-por-si-manana-no-estoy-3xmr8f",
    labelStatus: "newtickets"
  }
];


const tourRegions = {
  usa: tourDatesUSA,
  latam: tourDatesLATAM,
  ousipass: tourDatesOUSIPASS
};


const labelMap = {
  newvenue: ["NEW", "VENUE"],
  newdate: ["NEW", "DATE"],
  soldout: ["SOLD", "OUT"],
  newtickets: ["NEW", "TICKETS"],
  lowtickets: ["LOW", "TICKETS"]
};


function createTourLabel(item) {
  if (!item.labelStatus || !labelMap[item.labelStatus]) {
    return `<div class="tour-label"></div>`;
  }

  const [line1, line2] = labelMap[item.labelStatus];

  return `
    <div class="tour-label tour-label--${item.labelStatus}">
      <span>${line1}</span>
      <span>${line2}</span>
    </div>
  `;
}


function createTourAction(item, region) {

  // BOTONES CLICKEABLES

  if (["tickets", "presale", "register"].includes(item.status) && item.url) {

    const buttonText =
      item.status === "register"
        ? "REGÍSTRATE"
        : item.status === "presale"
          ? "PRE-SALE"
          : region === "ousipass"
            ? "OUSI PASS"
            : "TICKETS";

    const ariaText =
      item.status === "register"
        ? `Regístrate para ${item.city}`
        : item.status === "presale"
          ? `Preventa para ${item.city}`
          : `Tickets para ${item.city}`;

    return `
      <a
        class="tour-btn"
        href="${item.url}"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="${ariaText}"
      >
        <span>${buttonText}</span>

        <img
          class="tour-btn__arrow"
          src="assets/arrow-right.svg"
          alt=""
        >
      </a>
    `;
  }


  // BOTONES SIN ENLACE

  if (["tickets", "presale", "register"].includes(item.status) && !item.url) {

    const buttonText =
      item.status === "register"
        ? "REGÍSTRATE"
        : item.status === "presale"
          ? "PRE-SALE"
          : "TICKETS";

    return `
      <span
        class="tour-btn"
        aria-disabled="true"
        title="Enlace pendiente"
      >
        ${buttonText}
      </span>
    `;
  }


  // FECHA DE SALIDA A LA VENTA

  if (item.status === "onsale") {
  return `
    <span class="tour-status tour-status--coming tour-status--onsale">
      VENTA ${item.saleDate}
    </span>
  `;
}


  // SOLD OUT

  if (item.status === "soldout") {
    return `
      <span class="tour-status tour-status--soldout">
        SOLD OUT
      </span>
    `;
  }


  // COMING SOON

  return `
    <span class="tour-status tour-status--coming">
      COMING SOON
    </span>
  `;
}


function renderTourDates(region = "latam") {

  const container = document.getElementById("tourTable");

  if (!container) return;

  const selectedDates = tourRegions[region];

  container.classList.add("is-changing");


  window.setTimeout(() => {

    container.innerHTML = selectedDates.map((item) => `

      <div class="tour-row ${item.status === "soldout" ? "is-soldout" : ""}">

        ${createTourLabel(item)}

        <div class="tour-date">
          <span>${item.date}</span>
        </div>

        <div class="tour-city">
          ${item.city}
        </div>

        <div class="tour-venue">
          ${item.venue}
        </div>

        <div class="tour-action">
          ${createTourAction(item, region)}
        </div>

      </div>

    `).join("");


    container.classList.remove("is-changing");

  }, 140);
}


function initializeTourTabs() {

  const tabs = document.querySelectorAll("[data-tour-region]");


  tabs.forEach((tab) => {

    tab.addEventListener("click", () => {

      const selectedRegion = tab.dataset.tourRegion;


      tabs.forEach((currentTab) => {

        const isActive = currentTab === tab;

        currentTab.classList.toggle(
          "is-active",
          isActive
        );

        currentTab.setAttribute(
          "aria-selected",
          isActive ? "true" : "false"
        );

      });


      renderTourDates(selectedRegion);

    });

  });

}


initializeTourTabs();
renderTourDates("latam");
