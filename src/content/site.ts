// Sourced from the live Airbnb listing (airbnb.nl/rooms/1268610541902341732) on
// 2026-10-01 — real copy/facts, not placeholders. Only contactEmail/contactPhone
// remain placeholders since Airbnb only exposes in-platform messaging, not a
// direct email/phone for the host.
export const site = {
  name: "Veluws Barnhouse",
  domain: "veluwsbarnhouse.nl",
  tagline: {
    nl: "Schuurwoning voor 10 personen op de Veluwe",
    en: "Barn house for up to 10 guests on the Veluwe",
  },
  description: {
    nl: "Ontspan en kom tot rust in deze prachtig gerenoveerde schuurwoning, gelegen op de mooie Veluwe, tussen Apeldoorn en Vaassen. Ontsnap aan de drukte en geniet van de rustgevende natuur om je heen — met het Nationaal Park De Hoge Veluwe, het Kröller-Müller Museum, Paleis Het Loo, de Julianatoren en Apenheul allemaal in de buurt.",
    en: "Unwind in this beautifully renovated barn house, set in the lovely Veluwe between Apeldoorn and Vaassen. Escape the bustle and enjoy the calming nature around you — with Hoge Veluwe National Park, the Kröller-Müller Museum, Paleis Het Loo, the Julianatoren and Apenheul all nearby.",
  },
  location: {
    nl: "Wenum-Wiesel, Gelderland",
    en: "Wenum-Wiesel, Gelderland, Netherlands",
  },
  // Real facts from the Airbnb listing (as of 2026-10-01) — useful for badges/
  // trust signals across the site. Rating/reviewCount will drift over time;
  // re-check the listing periodically rather than treating these as static.
  facts: {
    maxGuests: 10,
    bedrooms: 3,
    beds: 9,
    bathrooms: 1,
    rating: 4.84,
    reviewCount: 61,
    hostName: "Anne Céline",
    isSuperhost: true,
  },
  // PLACEHOLDER — Airbnb only exposes in-platform messaging for the host, not
  // a direct email/phone. Replace with whatever the owner wants published.
  contactEmail: "info@veluwsbarnhouse.nl",
  contactPhone: "",
  airbnbUrl: "https://www.airbnb.nl/rooms/1268610541902341732",
};
