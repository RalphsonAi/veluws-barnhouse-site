export type Locale = "nl" | "en";

const dict = {
  nl: {
    common: {
      nav: { whatWeHost: "Wat wij bieden", pricing: "Prijzen", availability: "Beschikbaarheid", reviews: "Reviews" },
      bookNow: "Boek een datum",
      switchToEnglish: "Overschakelen naar Engels",
      switchToDutch: "Overschakelen naar Nederlands",
      viewOnAirbnb: "Bekijk op Airbnb",
    },
    home: {
      hero: {
        headline: "Rustige Weekenden\nProductieve Weekdagen",
        body: "Boek de schuur via Airbnb voor een weekendje weg — of plan je zakelijke bijeenkomst, privéfeest of fotoshoot doordeweeks.",
        cta: "Boek een datum",
        ctaSecondary: "Boek een overnachting",
      },
      featureGrid: {
        heading: "Onze mogelijkheden",
        subheading: "Een plek voor al je wensen",
        ctaLabel: "Aanvraag indienen →",
        captions: [
          {
            title: "Zakelijk",
            body: "Een werkruimte die geen hotel-vergaderzaal is.",
            bullets: ["Workshops & offsites", "Zakelijke bijeenkomsten", "Foto- & video-opnames"],
          },
          {
            title: "Privé",
            body: "Verzamel de mensen van wie je houdt op een plek die als thuis voelt.",
            bullets: ["Vrienden- & familie-evenementen", "Vriendinnenweekends", "Speciale bijeenkomsten"],
          },
          {
            title: "Weekendjes weg",
            body: "Volledige weekenden & overnachtingen.",
            bullets: ["Overnachtingen", "Tot 10 gasten", "Direct boeken via Airbnb"],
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
    },
    gallery: {
      heading: "Binnen in de schuur",
      subheading: "De schuur, ruimte voor ruimte — woon- en eetkamer, keuken, slaapkamers en het terras buiten.",
      scrollHint: "Scroll voor meer →",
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
      nav: { whatWeHost: "What we host", pricing: "Pricing", availability: "Availability", reviews: "Reviews" },
      bookNow: "Book an event",
      switchToEnglish: "Switch to English",
      switchToDutch: "Switch to Dutch",
      viewOnAirbnb: "View on Airbnb",
    },
    home: {
      hero: {
        headline: "From Relaxed Weekends\nTo Productive Weekdays",
        body: "Book the barn on Airbnb for a weekend away — or plan your business, private events, photoshoots and more.",
        cta: "Book an event",
        ctaSecondary: "Book an overnight stay",
      },
      featureGrid: {
        heading: "Our possibilities",
        subheading: "A home to accommodate all your needs",
        ctaLabel: "Request booking →",
        captions: [
          {
            title: "Business",
            body: "A working space that isn't a hotel conference room.",
            bullets: ["Workshops & offsites", "Business meetings", "Photo & video shoots"],
          },
          {
            title: "Private",
            body: "Gather the people you like in a place that feels like a home.",
            bullets: ["Friends & family events", "Girls weekends", "Special gatherings"],
          },
          {
            title: "Getaway weekends",
            body: "Full weekend & overnight stays.",
            bullets: ["Overnight stays", "Up to 10 guests", "Instant booking on Airbnb"],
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
    },
    gallery: {
      heading: "Inside the barn",
      subheading: "The barn, room by room — living and dining, kitchen, bedrooms, and the deck outside.",
      scrollHint: "Scroll to see more →",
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
