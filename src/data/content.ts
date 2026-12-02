import { images, type Img } from "./images";
import type { Faq } from "./treatments";

/* ---------- FAQs ---------- */
export type FaqCategory = { id: string; title: string; items: Faq[] };

export const faqCategories: FaqCategory[] = [
  {
    id: "appointments",
    title: "Appointments",
    items: [
      { q: "How do I request an appointment?", a: "Use the appointment request form on this website. As DENTORA is a demo clinic, the form only demonstrates the experience and does not schedule a real appointment." },
      { q: "Can I change or cancel a visit?", a: "In a real clinic you would normally contact the team as early as possible by phone or message. Cancellation policies would be confirmed by the clinic." },
      { q: "What should I bring to my first visit?", a: "Typically you would bring any relevant dental records, a list of medicines you take and details of any insurance. The clinic would confirm what it needs." },
      { q: "What are your opening hours?", a: "The demo hours are Monday to Friday 8:30 am – 6:00 pm, Saturday 9:00 am – 2:00 pm and closed on Sundays." },
    ],
  },
  {
    id: "general-dentistry",
    title: "General Dentistry",
    items: [
      { q: "How often should I see a dentist?", a: "Many people benefit from regular check-ups, but the best interval depends on your oral health. Your dentist can recommend a schedule that fits you." },
      { q: "Is a dental examination uncomfortable?", a: "Routine examinations are usually comfortable. If you are nervous, let the team know and they can adapt how they work." },
      { q: "Do you treat children?", a: "Yes, our sample team includes family and pediatric care, with gentle first-visit experiences." },
      { q: "What if I have a dental emergency?", a: "This website cannot provide emergency advice. If you have severe pain, swelling or an injury, please contact a local dentist or emergency service promptly." },
    ],
  },
  {
    id: "cosmetic-dentistry",
    title: "Cosmetic Dentistry",
    items: [
      { q: "Is teeth whitening suitable for everyone?", a: "Not always. Your dentist should check your teeth and gums first, and will explain what to expect, including possible sensitivity." },
      { q: "Do veneers or aligners guarantee a result?", a: "No dental treatment can guarantee a particular outcome. Your dentist will explain what is realistic for your teeth." },
      { q: "Can I discuss options without committing?", a: "Yes. A consultation is a chance to ask questions and consider options. There should be no pressure to decide on the day." },
    ],
  },
  {
    id: "payments",
    title: "Payments",
    items: [
      { q: "How much will my treatment cost?", a: "Costs depend on what you need. In a real clinic, your dentist would give you a written estimate before treatment begins. This demo site lists no prices." },
      { q: "Do you accept dental insurance?", a: "A real clinic would confirm the providers it works with. This is demo content, so no insurance arrangements exist." },
      { q: "Are payment plans available?", a: "A real clinic would explain any payment options during your consultation. None are offered by this fictional demo clinic." },
    ],
  },
  {
    id: "patient-experience",
    title: "Patient Experience",
    items: [
      { q: "I feel anxious about dental visits. Can you help?", a: "Many people feel this way. Tell the team how you feel, and they can go at your pace, explain each step and offer breaks." },
      { q: "Will I understand what is happening?", a: "Clear communication is at the heart of our approach. Your dentist should explain findings and options in plain language and welcome your questions." },
      { q: "Can I bring someone with me?", a: "Yes, bringing a friend or family member for support is generally welcome." },
    ],
  },
];

export const homeFaqs: Faq[] = [
  faqCategories[0].items[0],
  faqCategories[1].items[0],
  faqCategories[3].items[0],
  faqCategories[4].items[0],
  faqCategories[2].items[0],
];

/* ---------- Patient stories (FICTIONAL) ---------- */
export type Story = {
  slug: string;
  name: string;
  context: string;
  treatment: string;
  quote: string;
  body: string[];
};

export const stories: Story[] = [
  {
    slug: "a-calmer-first-visit",
    name: "Maya (sample)",
    context: "Fictional sample story",
    treatment: "General Dentistry",
    quote: "I had avoided the dentist for years. Being listened to made the first step far less daunting.",
    body: [
      "Maya is an imagined patient created to illustrate the kind of experience DENTORA aims for. She had put off dental visits because she felt nervous.",
      "In this sample story, the team took time to talk before any examination, explained each step and agreed a simple signal for taking a break.",
    ],
  },
  {
    slug: "taking-time-to-decide",
    name: "Tomas (sample)",
    context: "Fictional sample story",
    treatment: "Dental Implants",
    quote: "I never felt rushed. Every option, including doing nothing for now, was explained honestly.",
    body: [
      "Tomas is a fictional patient. He wanted to understand how a missing tooth could be replaced without being pushed to commit.",
      "The sample story shows a consultation where alternatives, timelines and costs were laid out in writing for him to consider at home.",
    ],
  },
  {
    slug: "a-gentle-start-for-little-ones",
    name: "The Reed family (sample)",
    context: "Fictional sample story",
    treatment: "Pediatric Dentistry",
    quote: "Our daughter walked in shy and walked out waving to the team.",
    body: [
      "The Reed family is an imagined household created for this demo. Their story illustrates a child's first dental visit.",
      "In the sample, the dentist let the child hold the mirror, count teeth together and decide when to begin.",
    ],
  },
  {
    slug: "planning-a-straighter-smile",
    name: "Priya (sample)",
    context: "Fictional sample story",
    treatment: "Clear Aligners",
    quote: "I appreciated the clear plan and being told what aligners could and could not do.",
    body: [
      "Priya is a fictional adult patient considering orthodontic treatment. Her sample story focuses on understanding the process before deciding.",
      "It shows a consultation that covered suitability, daily wear and review visits, without promising a specific result.",
    ],
  },
  {
    slug: "feeling-fresh-after-a-clean",
    name: "James (sample)",
    context: "Fictional sample story",
    treatment: "Teeth Cleaning",
    quote: "A simple clean and some personal advice made my routine at home much better.",
    body: [
      "James is an imagined patient. His sample story is about a routine hygiene visit and practical home-care tips.",
      "The team showed him a technique for cleaning between teeth and agreed a sensible review schedule.",
    ],
  },
  {
    slug: "understanding-my-gums",
    name: "Helena (sample)",
    context: "Fictional sample story",
    treatment: "Gum Care",
    quote: "I finally understood what was going on with my gums, and what I could do about it.",
    body: [
      "Helena is a fictional patient who noticed her gums bleeding. Her sample story shows a thorough, plain-language explanation.",
      "It describes a personalised cleaning plan and follow-up visits, with no unrealistic promises.",
    ],
  },
];

/* ---------- Gallery ---------- */
export const galleryCategories = ["Clinic", "Reception", "Treatment Rooms", "Team", "Equipment"] as const;
export type GalleryCategory = (typeof galleryCategories)[number];

export type GalleryItem = Img & { id: string; category: GalleryCategory; caption: string };

const g = (id: string, category: GalleryCategory, img: Img, caption: string): GalleryItem => ({
  id,
  category,
  caption,
  ...img,
});

export const galleryItems: GalleryItem[] = [
  g("c1", "Clinic", images.clinic1, "Bright, calm clinic interior"),
  g("c2", "Clinic", images.clinic2, "Natural light and clean lines"),
  g("c3", "Clinic", images.clinic3, "A welcoming treatment space"),
  g("r1", "Reception", images.reception1, "Minimalist front desk"),
  g("r2", "Reception", images.reception2, "A warm welcome at reception"),
  g("r3", "Reception", images.reception3, "Front desk team at work"),
  g("t1", "Treatment Rooms", images.room1, "Treatment room with digital display"),
  g("t2", "Treatment Rooms", images.room2, "Neatly arranged equipment"),
  g("t3", "Treatment Rooms", images.room3, "Sterile, quiet treatment room"),
  g("m1", "Team", images.team1, "Dentist and assistant collaborating"),
  g("m2", "Team", images.team2, "Clinical team in the clinic"),
  g("m3", "Team", images.team3, "Reviewing an x-ray together"),
  g("e1", "Equipment", images.equip1, "Everyday dental instruments"),
  g("e2", "Equipment", images.equip2, "Handpieces on a treatment unit"),
  g("e3", "Equipment", images.equip3, "Modern tools in good light"),
];
