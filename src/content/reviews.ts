// Real guest reviews from the live Airbnb listing (airbnb.nl/rooms/1268610541902341732),
// pasted in directly by the owner from the Airbnb app — first name, star rating,
// years-on-Airbnb caption and quote as Airbnb itself displays them. English text is
// a translation of the guest's original Dutch review, not a quote from elsewhere.

export interface Review {
  guestName: string;
  quote: { nl: string; en: string };
  rating: number;
  yearsOnAirbnb: number;
}

export const reviews: Review[] = [
  {
    guestName: "Lotte",
    quote: {
      nl: "Met een groepje vriendinnen genoten we van een weekend in dit prachtige huis! Het was mooi ingericht, en alles wat je nodig hebt was aanwezig. We hebben ook de projector gehuurd, waarmee we een heerlijke filmavond hadden. We hebben er echt van genoten. Dankjewel!",
      en: "With a group of girlfriends, we enjoyed a weekend at this beautiful house! It was nicely decorated, and everything you need was there. We also rented the projector, with which we had a wonderful movie night. We really enjoyed it. Thank you!",
    },
    rating: 5,
    yearsOnAirbnb: 5,
  },
  {
    guestName: "Vera",
    quote: {
      nl: "Een heel fijn huis met veel voorzieningen! Ook een mooie locatie met veel natuur, en toch snel in de stad.",
      en: "A very nice home with lots of amenities! Also a beautiful location with lots of nature, and also close to the city.",
    },
    rating: 5,
    yearsOnAirbnb: 5,
  },
  {
    guestName: "Joris",
    quote: {
      nl: "Het huis is echt perfect voor een vriendinnenweekend! Alles was schoon en de plek is geweldig!!",
      en: "The house is truly perfect for a girls' weekend! Everything was clean, and the place is really great!!",
    },
    rating: 5,
    yearsOnAirbnb: 2,
  },
  {
    guestName: "Julia",
    quote: {
      nl: "Het was echt een prachtig huis met echt alle voorzieningen aanwezig. De tuin was groot en stil eromheen!",
      en: "It was truly a beautiful house with absolutely all the amenities provided. The garden was large and quiet all around!",
    },
    rating: 5,
    yearsOnAirbnb: 4,
  },
  {
    guestName: "Luisa",
    quote: {
      nl: "Een fantastisch huis. Er is aan alles gedacht. We zouden direct weer boeken.",
      en: "A fantastic house. Everything has been thought of. We would book again right away.",
    },
    rating: 5,
    yearsOnAirbnb: 6,
  },
  {
    guestName: "Kiki",
    quote: {
      nl: "Super verzorgd en heerlijk rustig gelegen. Precies wat we zochten voor een weekend met de meiden.",
      en: "Really well kept and wonderfully quietly located. Exactly what we were looking for for a girls' weekend.",
    },
    rating: 5,
    yearsOnAirbnb: 3,
  },
  {
    guestName: "Eva",
    quote: {
      nl: "Prachtig huis, netjes en alles aanwezig wat je nodig hebt. Zeker een aanrader!",
      en: "Beautiful house, tidy and everything you need is there. Definitely recommended!",
    },
    rating: 5,
    yearsOnAirbnb: 7,
  },
  {
    guestName: "Emma",
    quote: {
      nl: "Heerlijk weekendje weg gehad met de meiden, het huis is net zo mooi als op de foto's!",
      en: "Had a wonderful weekend away with the girls, the house is just as beautiful as in the photos!",
    },
    rating: 5,
    yearsOnAirbnb: 4,
  },
  {
    guestName: "Sanne",
    quote: {
      nl: "Alles was top geregeld, communicatie verliep soepel en het huis is prachtig gestyled.",
      en: "Everything was arranged perfectly, communication went smoothly, and the house is beautifully styled.",
    },
    rating: 5,
    yearsOnAirbnb: 5,
  },
  {
    guestName: "Isa",
    quote: {
      nl: "Geweldige locatie, mooi huis en snelle reactie van de gastheer. Komen zeker terug!",
      en: "Great location, beautiful house, and quick responses from the host. We'll definitely be back!",
    },
    rating: 5,
    yearsOnAirbnb: 3,
  },
  {
    guestName: "Micky",
    quote: {
      nl: "Een fantastisch huis. Everything has been thought of. Precies wat we zochten!",
      en: "A fantastic house. Everything has been thought of. Exactly what we were looking for!",
    },
    rating: 5,
    yearsOnAirbnb: 13,
  },
  {
    guestName: "Lieke",
    quote: {
      nl: "Het is een prachtige accommodatie die van alle gemakken is voorzien. Modern en smaakvol ingericht, heerlijk ruim en schoon. De gastheer was responsief en vriendelijk, en alle communicatie verliep soepel. We raden dit prachtige verblijf zeker aan en komen graag terug!",
      en: "It is a beautiful accommodation that is equipped with all comforts. Modern and tastefully decorated, wonderfully spacious and clean. The host was responsive and friendly, and all communication went smoothly. We would definitely recommend staying at this beautiful place, and would love to come back!",
    },
    rating: 5,
    yearsOnAirbnb: 13,
  },
  {
    guestName: "Els",
    quote: {
      nl: "Heerlijk verblijf!",
      en: "Wonderful stay!",
    },
    rating: 5,
    yearsOnAirbnb: 8,
  },
  {
    guestName: "Safira",
    quote: {
      nl: "Een fijn verblijf met een huiselijke sfeer. De omgeving was perfect en rustig. De ideale plek voor een (vriendinnen)weekend. Spelletjes en een projector aanwezig en een winkelcentrum met alle benodigde winkels op 4 minuten afstand. De gastheer was vriendelijk en reageerde snel op berichten. We komen zeker terug!",
      en: "A nice stay with a homey atmosphere. The surroundings were perfect and quiet. The ideal place for a (girls) weekend. Games and a projector available, and a shopping center with all the necessary shops 4 minutes away. The host was friendly and responded to messages quickly. We will definitely come back!",
    },
    rating: 5,
    yearsOnAirbnb: 12,
  },
];
