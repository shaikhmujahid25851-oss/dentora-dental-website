import type { Img } from "./images";

export type Dentist = {
  slug: string;
  name: string;
  role: string;
  specialty: string;
  bio: string;
  longBio: string[];
  practiceAreas: string[];
  treatmentSlugs: string[];
  education: { title: string; detail: string }[];
  philosophy: string;
  image: Img;
  imagePosition?: string;
};

/** All dentists, qualifications and institutions below are FICTIONAL sample content. */
export const dentists: Dentist[] = [
  {
    slug: "dr-elena-marlowe",
    name: "Dr. Elena Marlowe",
    role: "Principal Dentist (sample profile)",
    specialty: "General & Restorative Dentistry",
    bio: "Elena enjoys building long-term relationships with patients and explaining every step in plain, friendly language.",
    longBio: [
      "Elena is a fictional character created for the DENTORA demo. In this sample profile she leads the clinic's general dentistry team and cares about unhurried appointments and clear explanations.",
      "Her imagined approach is simple: listen first, examine carefully and make sure every patient feels informed and in control of their decisions.",
    ],
    practiceAreas: ["Routine check-ups", "Preventive care", "Restorative dentistry", "Anxious patients"],
    treatmentSlugs: ["general-dentistry", "preventive-dentistry", "teeth-cleaning", "gum-care"],
    education: [
      { title: "Doctor of Dental Surgery (sample)", detail: "Fictional University of Example Dentistry" },
      { title: "Advanced restorative study (sample)", detail: "Fictional Institute of Clinical Practice" },
    ],
    philosophy: "Good dentistry starts with good conversation.",
    image: {
      src: "/images/dentist-a.jpg",
      alt: "Portrait of Dr. Elena Marlowe, a fictional sample dentist in a white coat in a bright clinic",
    },
  },
  {
    slug: "dr-julian-voss",
    name: "Dr. Julian Voss",
    role: "Orthodontic Lead (sample profile)",
    specialty: "Orthodontics & Clear Aligners",
    bio: "Julian focuses on thoughtful alignment planning for teenagers and adults, with a calm, detail-oriented approach.",
    longBio: [
      "Julian is a fictional dentist created for this demo. In his sample profile he leads orthodontic planning, helping patients understand how treatment would fit into everyday life.",
      "He is imagined as a patient explainer who likes to use visual tools so people can understand each stage of their plan.",
    ],
    practiceAreas: ["Orthodontic assessments", "Clear aligners", "Teen and adult alignment", "Retainer planning"],
    treatmentSlugs: ["orthodontics", "clear-aligners", "cosmetic-dentistry"],
    education: [
      { title: "Doctor of Dental Medicine (sample)", detail: "Fictional Northbridge School of Dentistry" },
      { title: "Postgraduate orthodontics (sample)", detail: "Fictional Academy of Orthodontic Studies" },
    ],
    philosophy: "A plan you understand is a plan you can trust.",
    image: {
      src: "/images/dentist-b.jpg",
      alt: "Portrait of Dr. Julian Voss, a fictional sample orthodontist in green scrubs smiling in a bright clinic",
    },
    imagePosition: "50% 60%",
  },
  {
    slug: "dr-marcus-ellery",
    name: "Dr. Marcus Ellery",
    role: "Implant & Restorative Dentist (sample profile)",
    specialty: "Implants & Root Canal Care",
    bio: "Marcus brings a careful, step-by-step style to complex treatments, always outlining alternatives and timelines.",
    longBio: [
      "Marcus is a fictional character in the DENTORA demo. His sample profile focuses on tooth replacement and saving natural teeth where possible.",
      "He is imagined as someone who values transparency: explaining options, risks and costs honestly so patients can decide at their own pace.",
    ],
    practiceAreas: ["Dental implants", "Root canal treatment", "Dental veneers", "Complex restorative planning"],
    treatmentSlugs: ["dental-implants", "root-canal-treatment", "dental-veneers"],
    education: [
      { title: "Bachelor of Dental Surgery (sample)", detail: "Fictional Crestfield University" },
      { title: "Implant dentistry certificate (sample)", detail: "Fictional Centre for Clinical Education" },
    ],
    philosophy: "Clear options, honest advice, unhurried decisions.",
    image: {
      src: "/images/dentist-c.jpg",
      alt: "Portrait of Dr. Marcus Ellery, a fictional sample dentist in navy scrubs in a modern clinic",
    },
  },
  {
    slug: "dr-amara-lindqvist",
    name: "Dr. Amara Lindqvist",
    role: "Family & Pediatric Dentist (sample profile)",
    specialty: "Pediatric & Family Dentistry",
    bio: "Amara makes visits playful and reassuring for young patients, and practical for the parents beside them.",
    longBio: [
      "Amara is a fictional dentist created for this demo. Her sample profile centres on children's first visits and family-friendly care.",
      "She is imagined as a gentle communicator who uses simple words, patience and a little humour to help children feel at ease.",
    ],
    practiceAreas: ["First dental visits", "Children's check-ups", "Teeth whitening advice", "Family care planning"],
    treatmentSlugs: ["pediatric-dentistry", "teeth-whitening", "preventive-dentistry"],
    education: [
      { title: "Doctor of Dental Surgery (sample)", detail: "Fictional Lakeshore College of Dentistry" },
      { title: "Pediatric dentistry programme (sample)", detail: "Fictional Children's Oral Health Institute" },
    ],
    philosophy: "A happy first visit shapes a lifetime of confident smiles.",
    image: {
      src: "/images/dentist-d.jpg",
      alt: "Portrait of Dr. Amara Lindqvist, a fictional sample pediatric dentist in soft blue scrubs smiling",
    },
  },
];

export function getDentist(slug: string): Dentist | undefined {
  return dentists.find((d) => d.slug === slug);
}
