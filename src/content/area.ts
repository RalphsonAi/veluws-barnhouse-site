// Attraction names/descriptions are real, sourced from the host's own "what's
// nearby" copy on the live Airbnb listing (airbnb.nl/rooms/1268610541902341732,
// checked 2026-10-01). distanceKm values are NOT from that listing (Airbnb
// doesn't publish them) — they're rough estimates based on each place's known
// location relative to Wenum-Wiesel/Apeldoorn and should be confirmed/corrected
// by the owner rather than trusted as exact.

export const areaIntro = {
  heading: { nl: "De Veluwe, vlak voor de deur", en: "The Veluwe, right outside the door" },
  body: {
    nl: "Deze schuurwoning ligt op de Veluwe, tussen Apeldoorn en Vaassen — ontsnap aan de drukte en geniet van de rustgevende natuur om je heen. Er zijn veel interessante bezienswaardigheden in de buurt.",
    en: "This barn house sits on the Veluwe, between Apeldoorn and Vaassen — escape the bustle and enjoy the calming nature around you, with plenty of interesting sights nearby.",
  },
};

export interface PointOfInterest {
  name: { nl: string; en: string };
  description: { nl: string; en: string };
  distanceKm: number;
  category: "nature" | "food" | "activity" | "town";
}

export const pointsOfInterest: PointOfInterest[] = [
  {
    name: { nl: "Nationaal Park De Hoge Veluwe", en: "Hoge Veluwe National Park" },
    description: {
      nl: "Een van de grootste aaneengesloten natuurgebieden van Nederland — bos, heide en zandverstuivingen, met gratis witte fietsen om te verkennen.",
      en: "One of the largest connected nature reserves in the Netherlands — forest, heathland and drift sand, with free white bicycles to explore it.",
    },
    distanceKm: 15,
    category: "nature",
  },
  {
    name: { nl: "Kröller-Müller Museum", en: "Kröller-Müller Museum" },
    description: {
      nl: "Een van Europa's mooiste kunstmusea, met de op een na grootste Van Gogh-collectie ter wereld en een beeldentuin, midden in De Hoge Veluwe.",
      en: "One of Europe's finest art museums, home to the world's second-largest Van Gogh collection and a sculpture garden, set inside Hoge Veluwe National Park.",
    },
    distanceKm: 18,
    category: "activity",
  },
  {
    name: { nl: "Paleis Het Loo", en: "Paleis Het Loo" },
    description: {
      nl: "Voormalig zomerpaleis van de Nederlandse koninklijke familie in Apeldoorn, met prachtige barokke tuinen.",
      en: "The former summer palace of the Dutch royal family in Apeldoorn, with beautiful baroque gardens.",
    },
    distanceKm: 8,
    category: "activity",
  },
  {
    name: { nl: "Apenheul", en: "Apenheul" },
    description: {
      nl: "Dierenpark in Apeldoorn waar apen vrij rondlopen tussen de bezoekers — een favoriet bij gezinnen.",
      en: "A primate park in Apeldoorn where monkeys roam freely among visitors — a family favorite.",
    },
    distanceKm: 8,
    category: "activity",
  },
  {
    name: { nl: "Julianatoren", en: "Julianatoren" },
    description: {
      nl: "Familiepretpark in Apeldoorn, leuk voor een dagje uit met kinderen.",
      en: "A family amusement park in Apeldoorn, good for a day out with kids.",
    },
    distanceKm: 8,
    category: "activity",
  },
  {
    name: { nl: "Apeldoorn centrum", en: "Apeldoorn town center" },
    description: {
      nl: "Het dichtstbijzijnde stadscentrum, met winkels, restaurants en een stapavond volgens meerdere gasten.",
      en: "The nearest town center, with shops, restaurants, and a night out according to several guests.",
    },
    distanceKm: 7,
    category: "town",
  },
];
