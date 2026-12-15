export const restaurant = {
  name: "Les 4 sens",
  address: "25 rue Cazault, 61000 Alençon, France",
  phone: "02 33 28 06 97",
  phoneLink: "+33233280697",
  email: "Les-4-sens@orange.fr",
  hours: [
    ["Lundi", "Fermé"], ["Mardi", "12h00–13h30 · 19h00–21h30"],
    ["Mercredi", "12h00–13h30 · 19h00–21h30"], ["Jeudi", "12h00–13h30 · 19h00–21h30"],
    ["Vendredi", "12h00–13h30 · 19h00–21h30"], ["Samedi", "12h00–13h30 · 19h00–21h30"], ["Dimanche", "Fermé"],
  ],
  mapUrl: "https://www.openstreetmap.org/search?query=25%20rue%20Cazault%2061000%20Alen%C3%A7on",
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=25+rue+Cazault%2C+61000+Alen%C3%A7on",
} as const;

export const images = {
  hero: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2200&q=85",
  dish: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=85",
  room: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=85",
  table: "https://images.unsplash.com/photo-1515003197210-e0cd7184f8b5?auto=format&fit=crop&w=1200&q=85",
} as const;
