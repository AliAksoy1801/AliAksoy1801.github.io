// Voorbeeldtarieven per uur in euro
const uurtarieven = {
  software: 75,
  netwerk: 65,
  reparatie: 45
};

// Opent of sluit het mobiele menu
function wisselMenu() {
  const menu = document.querySelector(".hoofd-navigatie");
  const knop = document.querySelector(".menu-knop");
  const isOpen = menu.classList.toggle("is-open");
  knop.setAttribute("aria-expanded", isOpen);
}

// Controleert of het aantal uren geldig is
function isGeldigAantal(uren) {
  if (Number.isInteger(uren) && uren >= 1 && uren <= 200) {
    return true;
  } else {
    return false;
  }
}

// Berekent de richtprijs en toont het resultaat
function berekenOfferte(event) {
  event.preventDefault();

  const dienst = document.querySelector("#dienst").value;
  const uren = Number(document.querySelector("#uren").value);
  const foutmelding = document.querySelector("#foutmelding");
  const resultaat = document.querySelector("#resultaat");

  if (isGeldigAantal(uren)) {
    const totaal = uurtarieven[dienst] * uren;
    document.querySelector("#bedrag").textContent = totaal;
    foutmelding.hidden = true;
    resultaat.hidden = false;
  } else {
    foutmelding.hidden = false;
    resultaat.hidden = true;
  }
}

const menuKnop = document.querySelector(".menu-knop");
if (menuKnop) {
  menuKnop.addEventListener("click", wisselMenu);
}

const offerteFormulier = document.querySelector("#offerte-formulier");
if (offerteFormulier) {
  offerteFormulier.addEventListener("submit", berekenOfferte);
}

// Controleert of het e-mailadres een geldige vorm heeft
function isGeldigEmail(email) {
  const patroon = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return patroon.test(email);
}

// Controleert het contactformulier en toont de juiste melding
function controleerContact(event) {
  event.preventDefault();

  const naam = document.querySelector("#naam").value.trim();
  const email = document.querySelector("#email").value.trim();
  const bericht = document.querySelector("#bericht").value.trim();
  const fout = document.querySelector("#contact-fout");
  const succes = document.querySelector("#contact-succes");

  if (naam !== "" && isGeldigEmail(email) && bericht.length >= 10) {
    fout.hidden = true;
    succes.hidden = false;
  } else {
    fout.hidden = false;
    succes.hidden = true;
  }
}

const contactFormulier = document.querySelector("#contact-formulier");
if (contactFormulier) {
  contactFormulier.addEventListener("submit", controleerContact);
}

// Voorbeeldgegevens van herstellingen
const herstellingen = {
  "IT-1001": "onderzoek",
  "IT-1002": "wachten",
  "IT-1003": "klaar"
};

// Zoekt het volgnummer op en toont de bijbehorende status
function zoekStatus(event) {
  event.preventDefault();

  const nummer = document.querySelector("#volgnummer").value.trim().toUpperCase();
  const meldingen = document.querySelectorAll(".status-melding");

  for (const melding of meldingen) {
    melding.hidden = true;
  }

  let status = herstellingen[nummer];
  if (status === undefined) {
    status = "onbekend";
  }

  document.querySelector("#status-" + status).hidden = false;
}

const statusFormulier = document.querySelector("#status-formulier");
if (statusFormulier) {
  statusFormulier.addEventListener("submit", zoekStatus);
}
