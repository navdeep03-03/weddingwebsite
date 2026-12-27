const base = import.meta.env.BASE_URL;
export const image = (file) => `${base}images/${file}`;
export const video = (file) => `${base}video/${file}`;

export const studio = {
  wordmark: "Milan",
  descriptor: "Events",
  location: "India",
  email: "",
  phone: "",
  instagram: "",
  pinterest: "",
};

export const studioName = [studio.wordmark, studio.descriptor]
  .filter(Boolean)
  .join(" ");

export const navigation = [
  ["Our Story", "about"],
  ["Weddings", "weddings"],
  ["Services", "services"],
  ["Destinations", "destinations"],
  ["Gallery", "gallery"],
];

export const gallery = [
  {
    id: "palace",
    category: "Royal Rajasthani Weddings",
    title: "Vows in a palace courtyard",
    photo: "palace-vows.webp",
    alt: "Wedding seating in an Indian palace courtyard seen through a carved arch",
    detail: {
      photo: "terrace-florals.webp",
      title: "Flowers at the palace",
      alt: "An outdoor wedding setup and floral arrangements at a grand palace in Udaipur",
    },
  },
  {
    id: "traditional",
    category: "Traditional Indian Weddings",
    title: "The rituals we carry with us",
    photo: "garland-ritual.webp",
    alt: "An Indian couple holding floral garlands at their ceremony",
    detail: {
      photo: "brass-and-flowers.webp",
      title: "Flowers for the ceremony",
      alt: "Brass vases and floral details at a wedding ceremony",
    },
  },
  {
    id: "luxury",
    category: "Contemporary Luxury Weddings",
    title: "A quieter kind of grandeur",
    photo: "under-the-lights.webp",
    alt: "An Indian couple posing together under warm garden lights",
    detail: {
      photo: "after-dark.webp",
      title: "An evening portrait",
      alt: "A bride and groom sharing an embrace at night",
    },
  },
  {
    id: "destination",
    category: "Destination Weddings",
    title: "A gathering far from home",
    photo: "lake-pichola.webp",
    alt: "Udaipur City Palace in warm evening light across Lake Pichola",
    detail: {
      photo: "palace-across-water.webp",
      title: "An evening by the water",
      alt: "A view of the palace on the shores of Lake Pichola",
    },
  },
  {
    id: "haldi",
    category: "Haldi & Mehendi",
    title: "The colour before the vows",
    photo: "haldi-portrait.webp",
    alt: "A bride in yellow with floral jewellery at her haldi celebration",
    detail: {
      photo: "haldi-stage.webp",
      title: "Flowers for the haldi",
      alt: "Pink flowers and wicker chairs arranged for a haldi ceremony",
    },
  },
  {
    id: "reception",
    category: "Sangeet & Reception",
    title: "When the evening comes alive",
    photo: "wedding-reception.webp",
    alt: "A wedding couple seated on a stage with a floral backdrop",
    detail: {
      photo: "indoor-reception.webp",
      title: "A reception in Jaipur",
      alt: "An ornate indoor wedding venue with suspended greenery",
    },
  },
];

export const experiences = [
  {
    title: "Royal Palace Weddings",
    place: "Rajasthan",
    item: "palace",
    photo: "palace-vows.webp",
    weddingType: "Royal palace wedding",
    details:
      "A welcome dinner in a sandstone courtyard, a floral mandap under carved arches and a reception by candlelight. We plan each part of the celebration around the character of the palace.",
  },
  {
    title: "Garden Celebrations",
    place: "Open-air venues",
    item: "traditional",
    photo: "garden-ceremony.webp",
    weddingType: "Garden celebration",
    details:
      "A mandap framed by trees, seasonal flowers and a long table under the evening sky. We design around the garden and plan for weather, lighting and guest movement.",
  },
  {
    title: "Luxury Indoor Weddings",
    place: "Ballrooms & banquets",
    item: "reception",
    photo: "indoor-reception.webp",
    weddingType: "Luxury indoor wedding",
    details:
      "A ballroom that changes pace from a quiet ceremony to a candlelit dinner and an evening of music. We bring together lighting, florals, seating and entertainment in one plan.",
  },
  {
    title: "Destination Weddings",
    place: "Across India",
    item: "destination",
    photo: "lake-pichola.webp",
    weddingType: "Destination wedding",
    details:
      "Bring your guests together for a few days in a place you love. We coordinate the venue, room blocks, arrivals and celebrations so everyone can settle in and enjoy the time together.",
  },
];

export const services = [
  {
    title: "Weddings & Celebrations",
    photo: "flower-shower.webp",
    alt: "A bride and groom surrounded by guests and flower petals",
    description:
      "Complete wedding planning, from intimate ceremonies and destination celebrations to grand receptions.",
    details:
      "We shape the celebration around your families, traditions and priorities, then manage venues, vendors, timelines and production from the first site visit to the farewell.",
  },
  {
    title: "Design & Experiences",
    photo: "brass-and-flowers.webp",
    alt: "Gold vases and flowers at an Indian wedding",
    description:
      "Bespoke décor, floral styling and entertainment that feel at home in your setting and true to your story.",
    details:
      "We develop a visual direction for each event, commission floral and décor details, and curate entertainment to suit the setting, pace and mood of the celebration.",
  },
  {
    title: "Guest Hospitality",
    photo: "terrace-florals.webp",
    alt: "A palace terrace arranged for wedding guests",
    description:
      "Considered guest management, luxury stays, transportation and a warm welcome at every turn.",
    details:
      "We coordinate arrivals, accommodation, transfers, welcome notes and on-site guest support so your family and friends can settle in and enjoy the occasion.",
  },
];

export const stories = [
  {
    names: "Ananya & Rohan",
    place: "A palace celebration in Rajasthan",
    photo: "evening-couple.webp",
    quote:
      "We wanted a wedding that felt like us. Seeing our families together in that courtyard is the moment I’ll remember most.",
  },
  {
    names: "Meher & Kabir",
    place: "An intimate destination celebration",
    photo: "garden-couple.webp",
    quote:
      "Our guests had travelled from everywhere. By the time we sat down to dinner, it felt like everybody had known one another for years.",
  },
  {
    names: "Ishita & Arjun",
    place: "A celebration of love and tradition",
    photo: "pink-florals.webp",
    quote:
      "They understood the traditions that mattered to our families and gave us room to make the day feel entirely our own.",
  },
];

export const films = [
  {
    title: "Where Heritage Meets Love",
    category: "Wedding highlight reel",
    photo: "heritage-preview.webp",
    file: "heritage-cinematic.webm",
    description:
      "A short edit of Indian wedding footage and original palace-inspired imagery.",
  },
  {
    title: "Hand in Hand",
    category: "Couple entrance",
    photo: "entrance-preview.webp",
    file: "couple-entrance.mp4",
    description:
      "A couple walking hand in hand in traditional South Indian wedding attire.",
  },
  {
    title: "A Palace in Bloom",
    category: "Royal venue study",
    photo: "venue-preview.webp",
    file: "palace-venues.webm",
    description:
      "A visual study of palace settings, candlelight and a traditional floral mandap.",
  },
  {
    title: "Flowers & Flame",
    category: "Décor cinematography",
    photo: "decor-preview.webp",
    file: "floral-details.mp4",
    description:
      "Fresh flowers and a brass lamp arranged for a traditional South Indian wedding.",
  },
  {
    title: "Under the Mandap",
    category: "Wedding ceremony",
    photo: "ceremony-preview.webp",
    file: "ceremony.mp4",
    description:
      "A traditional Indian wedding ceremony, captured by Suresh Photography.",
  },
];
