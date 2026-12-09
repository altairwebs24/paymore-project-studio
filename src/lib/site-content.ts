export const SITE_MEDIA = {
  logo: "https://oqlmerbofqtdsgnylqst.supabase.co/storage/v1/object/public/paymore-projects-media/brand%2Fpaymore-logo.png",
  heroVideo: {
    src: "https://oqlmerbofqtdsgnylqst.supabase.co/storage/v1/object/public/paymore-projects-media/videos%2Fvision-board-reel.mp4",
    poster:
      "https://oqlmerbofqtdsgnylqst.supabase.co/storage/v1/object/public/paymore-projects-media/videos%2Fvision-board-video-poster.jpg",
  },
  interiorVideo: {
    src: "https://oqlmerbofqtdsgnylqst.supabase.co/storage/v1/object/public/paymore-projects-media/videos%2Fbedroom-design-reel.mp4",
    poster:
      "https://oqlmerbofqtdsgnylqst.supabase.co/storage/v1/object/public/paymore-projects-media/videos%2Fbedroom-design-video-poster.jpg",
  },
  projects: {
    gardenLounge:
      "https://oqlmerbofqtdsgnylqst.supabase.co/storage/v1/object/public/paymore-projects-media/projects%2Fcomposite-deck-lounge.jpg",
    poolsideDeck:
      "https://oqlmerbofqtdsgnylqst.supabase.co/storage/v1/object/public/paymore-projects-media/projects%2Fpoolside-composite-deck.jpg",
    modernTerrace:
      "https://oqlmerbofqtdsgnylqst.supabase.co/storage/v1/object/public/paymore-projects-media/projects%2Fmodern-terrace-deck.jpg",
    slattedPergola:
      "https://oqlmerbofqtdsgnylqst.supabase.co/storage/v1/object/public/paymore-projects-media/projects%2Fslatted-pergola-and-deck.jpg",
    pergolaDetail:
      "https://oqlmerbofqtdsgnylqst.supabase.co/storage/v1/object/public/paymore-projects-media/projects%2Fpergola-project-detail.jpg",
    deckInstallation:
      "https://oqlmerbofqtdsgnylqst.supabase.co/storage/v1/object/public/paymore-projects-media/projects%2Fdeck-installation-detail.jpg",
    poolDeckInstallation:
      "https://oqlmerbofqtdsgnylqst.supabase.co/storage/v1/object/public/paymore-projects-media/projects%2Fpool-deck-installation-detail.jpg",
    courtyardComposite:
      "https://oqlmerbofqtdsgnylqst.supabase.co/storage/v1/object/public/paymore-projects-media/projects%2Fcourtyard-composite-detail.jpg",
    modernCanopy:
      "https://oqlmerbofqtdsgnylqst.supabase.co/storage/v1/object/public/paymore-projects-media/projects%2Fmodern-canopy-detail.jpg",
    coveredWalkway:
      "https://oqlmerbofqtdsgnylqst.supabase.co/storage/v1/object/public/paymore-projects-media/projects%2Fcovered-walkway-detail.jpg",
    timberGate:
      "https://oqlmerbofqtdsgnylqst.supabase.co/storage/v1/object/public/paymore-projects-media/projects%2Ftimber-gate-pergola-detail.jpg",
    gardenDeck:
      "https://oqlmerbofqtdsgnylqst.supabase.co/storage/v1/object/public/paymore-projects-media/projects%2Fgarden-deck-detail.jpg",
  },
} as const;

export const businessDetails = {
  name: "Paymore Projects",
  email: "paymoresibanda8@gmail.com",
  phone: "065 379 9372",
  whatsappNumber: "0653799372",
  address: "36 Joel Road, Johannesburg, Gauteng 2198, South Africa",
  instagram: "https://www.instagram.com/paymoreprojects/",
  instagramLabel: "@paymoreprojects",
} as const;

export const serviceOptions = [
  {
    id: "composite-decking",
    label: "Composite decking",
    description: "New decking and repairs for composite and timber surfaces.",
  },
  {
    id: "pergolas",
    label: "Pergolas",
    description: "Outdoor shade structures that bring shelter and shape to a garden or patio.",
  },
  {
    id: "wall-cladding",
    label: "Wall cladding",
    description: "A considered cladding finish for exterior or interior walls.",
  },
  {
    id: "fluted-panelling",
    label: "Fluted panelling",
    description: "Textured panelling for feature walls and interior details.",
  },
  {
    id: "ceilings-bulkheads",
    label: "Ceilings & bulkheads",
    description: "Finishing work for ceilings, bulkheads and the transitions between them.",
  },
  {
    id: "kitchen-cupboards",
    label: "Kitchen cupboards",
    description: "Practical cabinetry and refreshes tailored to your kitchen.",
  },
  {
    id: "laminate-flooring",
    label: "Laminate flooring",
    description: "A fresh, easy-to-maintain finish for everyday spaces.",
  },
] as const;

export type ProjectImage = {
  title: string;
  service: string;
  image: string;
  alt: string;
  orientation: "landscape" | "portrait";
  featured?: boolean;
};

export const projectImages: ProjectImage[] = [
  {
    title: "Garden deck lounge",
    service: "Composite decking",
    image: SITE_MEDIA.projects.gardenLounge,
    alt: "Composite decking with outdoor lounge seating framed by garden trees.",
    orientation: "portrait",
    featured: true,
  },
  {
    title: "Poolside composite deck",
    service: "Decking & repairs",
    image: SITE_MEDIA.projects.poolsideDeck,
    alt: "Composite deck boards beside a swimming pool during an installation.",
    orientation: "landscape",
    featured: true,
  },
  {
    title: "Modern terrace deck",
    service: "Outdoor living",
    image: SITE_MEDIA.projects.modernTerrace,
    alt: "Raised terrace with light composite decking, glass and garden views.",
    orientation: "portrait",
  },
  {
    title: "Slatted pergola and deck",
    service: "Pergolas",
    image: SITE_MEDIA.projects.slattedPergola,
    alt: "A timber-look slatted pergola built over a raised garden deck.",
    orientation: "landscape",
  },
  {
    title: "Pool deck installation",
    service: "Decking",
    image: SITE_MEDIA.projects.pergolaDetail,
    alt: "A poolside deck and timber feature under construction.",
    orientation: "portrait",
  },
  {
    title: "Decking in progress",
    service: "Composite decking",
    image: SITE_MEDIA.projects.deckInstallation,
    alt: "Deck boards being laid across a backyard patio.",
    orientation: "portrait",
  },
  {
    title: "Poolside finish",
    service: "Decking & repairs",
    image: SITE_MEDIA.projects.poolDeckInstallation,
    alt: "Close view of decking fitted alongside a swimming pool.",
    orientation: "portrait",
  },
  {
    title: "Courtyard composite deck",
    service: "Outdoor living",
    image: SITE_MEDIA.projects.courtyardComposite,
    alt: "Modern home with composite decking across a courtyard patio.",
    orientation: "portrait",
  },
  {
    title: "Covered outdoor area",
    service: "Pergolas & covers",
    image: SITE_MEDIA.projects.modernCanopy,
    alt: "A wide covered structure extending across an outdoor space.",
    orientation: "portrait",
  },
  {
    title: "Covered walkway",
    service: "Decking",
    image: SITE_MEDIA.projects.coveredWalkway,
    alt: "Long composite walkway running alongside a residential building.",
    orientation: "landscape",
  },
  {
    title: "Timber gate and pergola",
    service: "Pergolas",
    image: SITE_MEDIA.projects.timberGate,
    alt: "Timber privacy gate below a slatted pergola frame.",
    orientation: "landscape",
  },
  {
    title: "Garden-side decking",
    service: "Outdoor living",
    image: SITE_MEDIA.projects.gardenDeck,
    alt: "Composite deck and outdoor seating set among trees and garden plants.",
    orientation: "landscape",
  },
];

export const featuredProjects = projectImages.slice(0, 4);