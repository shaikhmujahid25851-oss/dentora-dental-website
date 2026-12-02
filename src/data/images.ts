export type Img = { src: string; alt: string };

/** Photography: bundled in /public/images (Pexels free licence, plus AI-generated portraits & hero). Demo imagery only. */
export const images = {
  hero: {
    src: "/images/hero.jpg",
    alt: "A dentist talking with a relaxed, smiling patient in a bright, modern dental treatment room",
  },
  aboutExam: {
    src: "/images/about-exam.jpg",
    alt: "A dentist carrying out a gentle examination in a bright dental office",
  },
  aboutChair: {
    src: "/images/about-chair.jpg",
    alt: "A dentist standing beside a dental chair while reviewing notes",
  },
  aboutPlan: {
    src: "/images/about-plan.jpg",
    alt: "A dentist and a patient discussing a treatment plan using digital images",
  },
  aboutTablet: {
    src: "/images/about-tablet.jpg",
    alt: "A dental professional showing a digital x-ray on a tablet",
  },
  clinic1: { src: "/images/clinic-1.jpg", alt: "Bright, clean dental clinic interior with a treatment chair" },
  clinic2: { src: "/images/clinic-2.jpg", alt: "Calm, minimal dental treatment space with natural light" },
  clinic3: { src: "/images/clinic-3.jpg", alt: "Modern dental chair in a welcoming clinic room" },
  reception1: { src: "/images/reception-1.jpg", alt: "Clean, minimalist dental clinic reception desk" },
  reception2: { src: "/images/reception-2.jpg", alt: "Dental clinic front desk with a team member assisting a visitor" },
  reception3: { src: "/images/reception-3.jpg", alt: "Front desk team member making notes at a dental reception" },
  room1: { src: "/images/room-1.jpg", alt: "Dental treatment room with chair, monitor and equipment" },
  room2: { src: "/images/room-2.jpg", alt: "White dental equipment arranged neatly beside a wall" },
  room3: { src: "/images/room-3.jpg", alt: "Sterile dental treatment room in monochrome light" },
  team1: { src: "/images/team-1.jpg", alt: "A dentist and assistant standing together in a well-equipped clinic" },
  team2: { src: "/images/team-2.jpg", alt: "Two dentists posing together in a modern clinic" },
  team3: { src: "/images/team-3.jpg", alt: "Two dental professionals reviewing an x-ray on a screen" },
  equip1: { src: "/images/equip-1.jpg", alt: "Dental instruments and equipment in a bright dental office" },
  equip2: { src: "/images/equip-2.jpg", alt: "Close-up of dental handpieces on a treatment unit" },
  equip3: { src: "/images/equip-3.jpg", alt: "Close-up of modern dental tools in a well-lit office" },
} satisfies Record<string, Img>;
