export type GalleryCategory =
  | "exterior"
  | "living"
  | "kitchen"
  | "dining"
  | "bedroom"
  | "bathroom"
  | "interior";

export interface GalleryImage {
  id: string;
  src: string;
  alt: { nl: string; en: string };
  category: GalleryCategory;
  width: number;
  height: number;
}

// Sourced from the professional photoshoot in Clients/Veluws Barnhouse/Pictures.
// Real photos, not placeholders — add more the same way (crop/resize into
// public/images/gallery, then add an entry here) as the owner sends more.
export const galleryImages: GalleryImage[] = [
  { id: "business-working", src: "/images/gallery/business-working.jpg", alt: { nl: "Twee mensen werken aan de eettafel op laptops", en: "Two people working at the dining table on laptops" }, category: "dining", width: 2200, height: 1467 },
  { id: "exterior-deck-lounge", src: "/images/gallery/exterior-deck-lounge.jpg", alt: { nl: "Buitenlounge op het terras met de zwarte gevel van de schuur", en: "Outdoor deck lounge area with the barn's black facade" }, category: "exterior", width: 2200, height: 1467 },
  { id: "exterior-deck-wide", src: "/images/gallery/exterior-deck-wide.jpg", alt: { nl: "Wijds uitzicht over het terras en de tuin", en: "Wide view of the deck and garden" }, category: "exterior", width: 1467, height: 2200 },
  { id: "exterior-facade-detail", src: "/images/gallery/exterior-facade-detail.jpg", alt: { nl: "Close-up van de geschilderde bakstenen topgevel", en: "Close-up of the painted brick gable end" }, category: "exterior", width: 2200, height: 1467 },
  { id: "exterior-entrance", src: "/images/gallery/exterior-entrance.jpg", alt: { nl: "Voordeur omlijst door olijfbomen", en: "Front entrance framed by olive trees" }, category: "exterior", width: 1467, height: 2200 },
  { id: "exterior-deck-dining", src: "/images/gallery/exterior-deck-dining.jpg", alt: { nl: "Eettafel op het terras met de schuur op de achtergrond", en: "Deck dining table with the barn behind" }, category: "exterior", width: 2200, height: 1467 },
  { id: "great-room-overview", src: "/images/gallery/great-room-overview.jpg", alt: { nl: "Open woon-, eet- en keukenruimte onder het gewelfde plafond", en: "Open-plan living, dining and kitchen area beneath the vaulted ceiling" }, category: "living", width: 2200, height: 1467 },
  { id: "living-room-wide", src: "/images/gallery/living-room-wide.jpg", alt: { nl: "Woonkamer met zithoek en zichtbare balken", en: "Living area with sectional sofa and exposed beams" }, category: "living", width: 2200, height: 1467 },
  { id: "living-kitchen-view", src: "/images/gallery/living-kitchen-view.jpg", alt: { nl: "Zicht vanuit de woonkamer richting de keuken", en: "View across the living area toward the kitchen" }, category: "living", width: 2200, height: 1467 },
  { id: "living-room-birdseye", src: "/images/gallery/living-room-birdseye.jpg", alt: { nl: "Zithoek in de woonkamer van bovenaf", en: "Living room seating area from above" }, category: "living", width: 2200, height: 1467 },
  { id: "living-room-lounge", src: "/images/gallery/living-room-lounge.jpg", alt: { nl: "Gezellige loungehoek met fauteuils", en: "Cozy lounge corner with armchairs" }, category: "living", width: 2200, height: 1467 },
  { id: "kitchen-island", src: "/images/gallery/kitchen-island.jpg", alt: { nl: "Kookeiland met rotan barkrukken", en: "Kitchen island with rattan bar stools" }, category: "kitchen", width: 2200, height: 1467 },
  { id: "kitchen-coffee-corner", src: "/images/gallery/kitchen-coffee-corner.jpg", alt: { nl: "Koffiehoek met terracotta tegelwand", en: "Coffee corner with terracotta tile backsplash" }, category: "kitchen", width: 1467, height: 2200 },
  { id: "kitchen-dark-cabinetry", src: "/images/gallery/kitchen-dark-cabinetry.jpg", alt: { nl: "Keuken met donkere kastjes en hanglampen", en: "Kitchen with dark cabinetry and pendant lighting" }, category: "kitchen", width: 2200, height: 1467 },
  { id: "kitchen-styling", src: "/images/gallery/kitchen-styling.jpg", alt: { nl: "Gestylede keukendetail", en: "Styled kitchen counter detail" }, category: "kitchen", width: 2200, height: 1467 },
  { id: "dining-table-long", src: "/images/gallery/dining-table-long.jpg", alt: { nl: "Lange eettafel gedekt voor een groep", en: "Long dining table set for a group" }, category: "dining", width: 1467, height: 2200 },
  { id: "dining-area-wide", src: "/images/gallery/dining-area-wide.jpg", alt: { nl: "Eetkamer onder papieren hanglampen", en: "Dining area beneath paper lantern pendants" }, category: "dining", width: 2200, height: 1467 },
  { id: "bedroom-loft-rattan", src: "/images/gallery/bedroom-loft-rattan.jpg", alt: { nl: "Slaapkamer op de zolder met rotan hoofdbord", en: "Loft bedroom with rattan headboard" }, category: "bedroom", width: 2200, height: 1467 },
  { id: "bedroom-twin-beds", src: "/images/gallery/bedroom-twin-beds.jpg", alt: { nl: "Tweepersoonskamer onder de kap", en: "Twin bed bedroom under the eaves" }, category: "bedroom", width: 2200, height: 1467 },
  { id: "bedroom-double", src: "/images/gallery/bedroom-double.jpg", alt: { nl: "Lichte slaapkamer met tweepersoonsbed", en: "Bright double bedroom" }, category: "bedroom", width: 2200, height: 1467 },
  { id: "bedroom-attic-twin", src: "/images/gallery/bedroom-attic-twin.jpg", alt: { nl: "Zolderkamer met zichtbare balken", en: "Attic bedroom with exposed beams" }, category: "bedroom", width: 2200, height: 1467 },
  { id: "bathroom-vanity", src: "/images/gallery/bathroom-vanity.jpg", alt: { nl: "Badkamermeubel met ronde spiegel", en: "Bathroom vanity with round mirror" }, category: "bathroom", width: 2200, height: 1467 },
  { id: "bathroom-terracotta", src: "/images/gallery/bathroom-terracotta.jpg", alt: { nl: "Badkamer met terracotta tegels en messing kranen", en: "Terracotta-tiled bathroom with brass fixtures" }, category: "bathroom", width: 2200, height: 1467 },
  { id: "bathroom-toilet", src: "/images/gallery/bathroom-toilet.jpg", alt: { nl: "Detail van het gastentoilet", en: "Powder room detail" }, category: "bathroom", width: 1467, height: 2200 },
  { id: "loft-ladder", src: "/images/gallery/loft-ladder.jpg", alt: { nl: "Ladder naar de slaapzolder", en: "Ladder up to the sleeping loft" }, category: "interior", width: 2200, height: 1467 },
  { id: "hallway-barn-door", src: "/images/gallery/hallway-barn-door.jpg", alt: { nl: "Gang met schuifdeur in schuurstijl", en: "Hallway with sliding barn door" }, category: "interior", width: 2200, height: 1467 },
  { id: "styling-corner", src: "/images/gallery/styling-corner.jpg", alt: { nl: "Gestylede hoek met rotan spiegel en stoel", en: "Styled corner with rattan mirror and chair" }, category: "interior", width: 1467, height: 2200 },
  { id: "kitchen-shelf-detail", src: "/images/gallery/kitchen-shelf-detail.jpg", alt: { nl: "Styling op het open keukenschap", en: "Open shelf styling detail" }, category: "interior", width: 2200, height: 1467 },
  { id: "living-shelf-detail", src: "/images/gallery/living-shelf-detail.jpg", alt: { nl: "Zwevende wandplank boven de bank", en: "Floating shelf styling above the sofa" }, category: "interior", width: 1467, height: 2200 },
];

export const heroImage = galleryImages.find((i) => i.id === "living-room-birdseye")!;
// Order matches the canvas design's three cards — Business / Private / Getaway
// weekends — see t.home.featureGrid.captions in translations.ts; keep both in
// sync if either changes.
export const featureGridImages = [
  galleryImages.find((i) => i.id === "business-working")!,
  galleryImages.find((i) => i.id === "exterior-deck-wide")!,
  galleryImages.find((i) => i.id === "bedroom-double")!,
];
