export type Locale = "nl" | "en";

const dict = {
  nl: {
    common: {
      nav: { home: "Home", gallery: "Galerij", area: "Omgeving", reviews: "Reviews" },
      bookNow: "Boek Nu",
      switchToEnglish: "Overschakelen naar Engels",
      switchToDutch: "Overschakelen naar Nederlands",
      viewOnAirbnb: "Bekijk op Airbnb",
    },
    home: {
      hero: {
        headline: "Van Rustige Weekenden tot Productieve Werkdagen",
        cta: "Boek Je Verblijf",
        ctaSecondary: "Bekijk op Airbnb",
      },
      featureGrid: {
        heading: "Eén Schuur, Drie Mogelijkheden",
        subheading:
          "Of je nu hier komt om te werken, te vieren, of gewoon even niets te doen — de schuur past zich aan.",
        ctaLabel: "Aanvraag indienen →",
        captions: [
          {
            title: "Workshops & Vergaderingen",
            body: "Boek een dag of halve dag voor een offsite, teamsessie of workshop — een grote tafel, alle ruimte, en een omgeving waar iedereen scherp blijft.",
            bullets: ["Workshops & offsites", "Zakelijke bijeenkomsten", "Foto- & video-opnames"],
          },
          {
            title: "Weekendjes & Midweken Weg",
            body: "3 slaapkamers, 9 bedden — genoeg ruimte voor een groep vrienden of familie om een paar dagen helemaal tot rust te komen.",
            bullets: ["Overnachtingen", "Tot 10 gasten", "Direct boeken via Airbnb"],
          },
          {
            title: "Feesten & Evenementen",
            body: "Van verjaardagen tot vriendinnenweekenden — het terras en de open leefruimte zijn gemaakt om met een groep te vieren.",
            bullets: ["Vrienden- & familie-evenementen", "Vriendinnenweekends", "Speciale bijeenkomsten"],
          },
        ],
      },
      howItWorks: {
        heading: "Zo werkt boeken",
        steps: [
          {
            title: "Jouw wensen en aanvraag",
            body: "Kies een datum, tijd en het doel van je boeking.",
          },
          {
            title: "Wij checken de agenda",
            body: "We checken de beschikbaarheid en mogelijkheden.",
          },
          {
            title: "Bevestigd binnen 24 uur",
            body: "We bevestigen de boeking en prijs binnen 24 uur.",
          },
        ],
      },
      splitFeature: {
        heading: "Meer dan een Plek om te Slapen",
        items: [
          {
            title: "Drie Slaapkamers, Negen Bedden",
            body: "Een gezellige hoofdslaapkamer met tweepersoonsbed, een open vide met vier eenpersoonsbedden, en een afgesloten bovenkamer met nog eens vier eenpersoonsbedden.",
          },
          {
            title: "Een Andere Soort Vergaderruimte",
            body: "Boek de schuur voor een dag of halve dag — een verandering van omgeving voor een workshop, offsite of teamsessie.",
          },
          {
            title: "4,84 van de 5 Sterren op Airbnb",
            body: "Superhost Anne Céline verwelkomt hier al 2 jaar gasten, met 61 recensies op Airbnb.",
          },
          {
            title: "Tussen Apeldoorn en Vaassen",
            body: "Bos en heide op enkele minuten afstand, met de rust van het platteland vlak buiten de deur.",
          },
        ],
      },
      faq: {
        heading: "Veelgestelde Vragen",
        items: [
          {
            q: "Hoe boek ik mijn verblijf?",
            a: "Ga naar de boekingspagina, kies Overnachting of Dagdeel, kies je data en dien je aanvraag in. We reageren binnen 24 uur om te bevestigen of een ander moment voor te stellen.",
          },
          {
            q: "Kan ik alleen een dag boeken voor een workshop of vergadering?",
            a: "Ja — kies het tabblad 'Dagdeel' op de boekingspagina om een hele of halve dag apart te reserveren van een overnachting.",
          },
          {
            q: "Is dit dezelfde kalender als jullie Airbnb-advertentie?",
            a: "Ja. De beschikbaarheid hier wordt gesynchroniseerd met onze Airbnb-kalender, dus een datum die aan één kant geboekt is, is ook niet beschikbaar aan de andere kant.",
          },
          {
            q: "Wat is jullie annuleringsbeleid?",
            a: "Placeholder — de eigenaar bevestigt hier nog het exacte annulerings-/terugbetalingsbeleid.",
          },
        ],
      },
    },
    gallery: {
      heading: "Binnen in de schuur",
      subheading: "De schuur, ruimte voor ruimte — woon- en eetkamer, keuken, slaapkamers en het terras buiten.",
      viewAll: "Bekijk alle foto's →",
      categories: {
        all: "Alles",
        exterior: "Buitenkant",
        living: "Woonkamer",
        kitchen: "Keuken",
        dining: "Eetkamer",
        bedroom: "Slaapkamers",
        bathroom: "Badkamer",
        interior: "Details",
      },
    },
    reviews: {
      heading: "Reviews van Gasten",
      ratingSuffix: "recensies op Airbnb",
      yearsOnAirbnbSuffix: "jaar op Airbnb",
      scrollHint: "Scroll voor meer →",
    },
    book: {
      heading: "Boeking Aanvragen",
      subheading:
        "Dit is een aanvraag, geen bevestigde boeking — we reageren binnen 24 uur om te bevestigen of een ander moment voor te stellen.",
      tabs: { overnight: "Overnachting", partial: "Dagdeel" },
      calendar: {
        headingOvernight: "Vrije nachten deze maand",
        headingPartial: "Vrije dagen deze maand",
        subheading: "Klik op dag(en) om toe te voegen aan je aanvraag.",
        weekdays: ["Ma", "Di", "Wo", "Do", "Vr", "Za", "Zo"],
        legend: { open: "Vrij — klik om te selecteren", booked: "Al geboekt", selected: "Jouw selectie" },
        noteOvernight: "Elke nacht kan worden aangevraagd — we bevestigen aan de hand van onze Airbnb-agenda.",
        notePartial: "Beschikbaarheid hier wordt gesynchroniseerd met onze Airbnb-agenda.",
        rangeError: "Die data omvatten een nacht die al geboekt is.",
      },
      occasion: {
        label: "Type boeking",
        placeholder: "Kies een optie…",
        overnightOptions: ["Vriendinnenweekend", "Verjaardagsfeest", "Familie-uitje", "Feest", "Anders"],
        partialOptions: ["Workshop", "Zakelijke bijeenkomst", "Foto-/video-opname", "Vrienden- & familie-evenement", "Anders"],
      },
      labels: {
        nights: "Aantal nachten",
        night: "nacht",
        nightsPlural: "nachten",
        date: "Datum",
        time: "Gewenste tijd",
        guests: "Aantal gasten",
        fullName: "Volledige naam",
        email: "E-mail",
        phoneOptional: "Telefoon (optioneel)",
        notesOptional: "Nog iets dat we moeten weten? (optioneel)",
        total: "Geschatte totaalprijs",
      },
      timeSlotOptions: { fullDay: "Hele dag", morning: "Ochtend", afternoon: "Middag" },
      availability: {
        checking: "Beschikbaarheid controleren…",
        available: "Deze data zijn beschikbaar.",
        unavailableGeneric: "Deze data zijn helaas niet beschikbaar.",
      },
      errors: {
        chooseAvailableDates: "Kies beschikbare data voordat je je aanvraag verstuurt.",
        nameEmailRequired: "Naam en e-mail zijn verplicht.",
        networkError: "Netwerkfout — probeer het opnieuw.",
      },
      submit: { sending: "Aanvraag versturen…", send: "Aanvraag versturen" },
      confirmSent: {
        title: "Aanvraag verzonden",
        body: "Bedankt — we hebben je aanvraag ontvangen en reageren binnen 24 uur om te bevestigen of een ander moment voor te stellen.",
      },
    },
  },
  en: {
    common: {
      nav: { home: "Home", gallery: "Gallery", area: "Area", reviews: "Reviews" },
      bookNow: "Book Now",
      switchToEnglish: "Switch to English",
      switchToDutch: "Switch to Dutch",
      viewOnAirbnb: "View on Airbnb",
    },
    home: {
      hero: {
        headline: "From Relaxed Weekends to Productive Weekdays",
        cta: "Book Your Stay",
        ctaSecondary: "View on Airbnb",
      },
      featureGrid: {
        heading: "One Barn, Three Ways to Use It",
        subheading:
          "Whether you're here to work, to celebrate, or to do nothing at all — the barn adapts.",
        ctaLabel: "Request booking →",
        captions: [
          {
            title: "Workshops & Meetings",
            body: "Book a day or half-day for an offsite, team session, or workshop — a big table, plenty of room, and a setting that keeps everyone focused.",
            bullets: ["Workshops & offsites", "Business meetings", "Photo & video shoots"],
          },
          {
            title: "Weekends & Midweek Getaways",
            body: "3 bedrooms, 9 beds — plenty of room for a group of friends or family to properly unwind for a few days.",
            bullets: ["Overnight stays", "Up to 10 guests", "Instant booking on Airbnb"],
          },
          {
            title: "Parties & Events",
            body: "From birthdays to girls' weekends — the deck and open living space are built for celebrating as a group.",
            bullets: ["Friends & family events", "Girls weekends", "Special gatherings"],
          },
        ],
      },
      howItWorks: {
        heading: "How booking works",
        steps: [
          {
            title: "Your requests and needs",
            body: "Pick a date, time, and what the space is for.",
          },
          {
            title: "We check the calendar",
            body: "We check the availability and possibilities.",
          },
          {
            title: "Confirmed within 24h",
            body: "We'll confirm booking and price within 24 hours.",
          },
        ],
      },
      splitFeature: {
        heading: "More Than a Place to Stay",
        items: [
          {
            title: "Three Bedrooms, Nine Beds",
            body: "A cozy main bedroom with a double bed, an open loft with four single beds, and an enclosed upstairs room with four more single beds.",
          },
          {
            title: "A Different Kind of Meeting Room",
            body: "Book the barn for a day or half-day — a change of scenery for a workshop, offsite, or team session.",
          },
          {
            title: "4.84 out of 5 Stars on Airbnb",
            body: "Superhost Anne Céline has been welcoming guests here for 2 years, with 61 reviews on Airbnb.",
          },
          {
            title: "Between Apeldoorn and Vaassen",
            body: "Forest and heathland minutes away, with the quiet of the countryside right outside the door.",
          },
        ],
      },
      faq: {
        heading: "Common Questions",
        items: [
          {
            q: "How do I book my stay?",
            a: "Head to the Book page, choose Overnight Stay or Partial Day, pick your dates and submit your request. We'll reply within 24 hours to confirm or suggest another time.",
          },
          {
            q: "Can I book just a day for a workshop or meeting?",
            a: "Yes — choose the 'Partial Day' tab on the booking page to reserve a full day or half-day separately from an overnight stay.",
          },
          {
            q: "Is this the same calendar as your Airbnb listing?",
            a: "Yes. Availability here is kept in sync with our Airbnb calendar, so a date that's booked on either side won't be available on the other.",
          },
          {
            q: "What's your cancellation policy?",
            a: "Placeholder — the owner will confirm the exact cancellation/refund policy to publish here.",
          },
        ],
      },
    },
    gallery: {
      heading: "Inside the barn",
      subheading: "The barn, room by room — living and dining, kitchen, bedrooms, and the deck outside.",
      viewAll: "View all photos →",
      categories: {
        all: "All",
        exterior: "Exterior",
        living: "Living",
        kitchen: "Kitchen",
        dining: "Dining",
        bedroom: "Bedrooms",
        bathroom: "Bathroom",
        interior: "Details",
      },
    },
    reviews: {
      heading: "Guest Reviews",
      ratingSuffix: "reviews on Airbnb",
      yearsOnAirbnbSuffix: "years on Airbnb",
      scrollHint: "Scroll to see more →",
    },
    book: {
      heading: "Request a Booking",
      subheading:
        "This is a request, not a confirmed booking — we'll reply within 24 hours to confirm or suggest another time.",
      tabs: { overnight: "Overnight Stay", partial: "Partial Day" },
      calendar: {
        headingOvernight: "Open nights this month",
        headingPartial: "Open days this month",
        subheading: "Click day(s) to add them to your request.",
        weekdays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        legend: { open: "Open — click to select", booked: "Already booked", selected: "Your selection" },
        noteOvernight: "Any night can be requested — we'll confirm against our Airbnb calendar.",
        notePartial: "Availability here is kept in sync with our Airbnb calendar.",
        rangeError: "Those dates include a night that's already booked.",
      },
      occasion: {
        label: "Type of booking",
        placeholder: "Select one…",
        overnightOptions: ["Girls weekend", "Birthday celebration", "Family getaway", "Party", "Other"],
        partialOptions: ["Workshop", "Business meeting", "Photo / video shoot", "Friends & family event", "Other"],
      },
      labels: {
        nights: "Number of nights",
        night: "night",
        nightsPlural: "nights",
        date: "Date",
        time: "Preferred time",
        guests: "Number of guests",
        fullName: "Full name",
        email: "Email",
        phoneOptional: "Phone (optional)",
        notesOptional: "Anything else we should know? (optional)",
        total: "Estimated total",
      },
      timeSlotOptions: { fullDay: "Full day", morning: "Morning", afternoon: "Afternoon" },
      availability: {
        checking: "Checking availability…",
        available: "Those dates are available.",
        unavailableGeneric: "Those dates aren't available.",
      },
      errors: {
        chooseAvailableDates: "Please choose available dates before submitting your request.",
        nameEmailRequired: "Name and email are required.",
        networkError: "Network error — please try again.",
      },
      submit: { sending: "Sending your request…", send: "Send request" },
      confirmSent: {
        title: "Request sent",
        body: "Thanks — we've got it, and we'll reply within 24 hours to confirm or suggest another time.",
      },
    },
  },
};

export const translations: Record<Locale, (typeof dict)["nl"]> = dict;
