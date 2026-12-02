import { images, type Img } from "./images";

export type Faq = { q: string; a: string };

export type Treatment = {
  slug: string;
  name: string;
  icon: string;
  short: string;
  overview: string;
  explanation: string[];
  consultWhen: string[];
  expect: string[];
  faqs: Faq[];
  image: Img;
  featured?: boolean;
};

export const treatments: Treatment[] = [
  {
    slug: "general-dentistry",
    name: "General Dentistry",
    icon: "stethoscope",
    short: "Routine check-ups, examinations and everyday dental care for the whole family.",
    overview:
      "General dentistry is the foundation of oral health. It covers regular examinations, advice on daily care and the monitoring and management of common concerns such as cavities or worn fillings.",
    explanation: [
      "A general dental visit usually starts with a conversation about your health and comfort, followed by an examination of your teeth, gums and mouth. Your dentist may suggest x-rays where they are clinically appropriate.",
      "Depending on what is found, your dentist can talk through options such as fillings, repairs, preventive advice or referral to a specialist. Recommendations are always personal and should be discussed openly with you.",
    ],
    consultWhen: [
      "You have not had a dental check-up for a while",
      "You notice sensitivity, discomfort or a change in how your teeth feel",
      "A filling feels rough, chipped or loose",
      "You would like advice on caring for your teeth at home",
    ],
    expect: [
      "A friendly conversation about your goals, concerns and general health",
      "A gentle visual examination of your teeth, gums and mouth",
      "A clear explanation of what your dentist sees, in plain language",
      "A discussion of options, timing and costs before anything is started",
    ],
    faqs: [
      { q: "How often should I have a check-up?", a: "Many people benefit from regular check-ups, but the right interval differs from person to person. Your dentist will suggest a schedule based on your oral health." },
      { q: "Will the examination hurt?", a: "A routine examination is usually painless. If you feel anxious or have sensitive teeth, tell the team so they can adapt how they work." },
    ],
    image: images.aboutExam,
    featured: true,
  },
  {
    slug: "preventive-dentistry",
    name: "Preventive Dentistry",
    icon: "shield",
    short: "Guidance and routine care that help you keep problems from developing.",
    overview:
      "Preventive dentistry focuses on helping you maintain healthy teeth and gums over time through regular reviews, tailored home-care advice and early attention to small concerns.",
    explanation: [
      "Prevention is often simpler and more comfortable than treating an advanced problem. It combines professional care with habits you can build at home, such as brushing technique, cleaning between teeth and thoughtful food and drink choices.",
      "Your dentist may also talk with you about protective options for particular situations, for example for children or for people who grind their teeth. Suitability varies and is always assessed individually.",
    ],
    consultWhen: [
      "You would like a personalised home-care routine",
      "You are prone to plaque build-up or frequent cavities",
      "You grind or clench your teeth",
      "You want to protect your child's developing teeth",
    ],
    expect: [
      "A review of your current routine and any habits that affect your teeth",
      "A practical demonstration of brushing and interdental cleaning if helpful",
      "Advice on products and techniques that suit your mouth",
      "A suggested review plan agreed together",
    ],
    faqs: [
      { q: "Is preventive care only for children?", a: "No. People of all ages can benefit from preventive advice and regular reviews." },
      { q: "What can I do at home?", a: "Your dentist can give personalised advice. In general, careful daily cleaning, including between teeth, and regular dental visits are widely recommended." },
    ],
    image: images.aboutPlan,
  },
  {
    slug: "teeth-cleaning",
    name: "Teeth Cleaning",
    icon: "sparkles",
    short: "Professional cleaning to remove plaque and polish teeth for a fresh, comfortable feel.",
    overview:
      "A professional dental clean removes plaque and tartar that daily brushing can miss, and leaves your teeth feeling smooth and fresh.",
    explanation: [
      "During a clean, a dental professional uses specialised instruments to gently remove build-up from the surfaces of your teeth and along the gumline, followed by polishing.",
      "It is also a good moment to ask questions about home care. If your gums need extra attention, your dentist may recommend a different plan, which will be explained before it begins.",
    ],
    consultWhen: [
      "Your teeth feel rough or you notice tartar build-up",
      "You would like a fresher feel before a special occasion",
      "Your gums bleed when you brush or floss",
      "It has been a while since your last professional clean",
    ],
    expect: [
      "A short check of your mouth before starting",
      "Gentle removal of plaque and tartar, with breaks if you need them",
      "Polishing of the tooth surfaces",
      "Personal advice to help you keep your teeth clean between visits",
    ],
    faqs: [
      { q: "Does a professional clean hurt?", a: "Most people find it comfortable, though sensitive teeth or gums can feel tender. Let the clinician know and they can adjust their approach." },
      { q: "Will it change the colour of my teeth?", a: "A clean removes surface build-up and some surface staining. It is not the same as whitening, which is a separate treatment." },
    ],
    image: images.equip2,
    featured: true,
  },
  {
    slug: "cosmetic-dentistry",
    name: "Cosmetic Dentistry",
    icon: "smile",
    short: "Considered options to refine the look of your smile, planned around your goals.",
    overview:
      "Cosmetic dentistry covers treatments that focus on how your teeth look, such as colour, shape and alignment, always balanced with long-term oral health.",
    explanation: [
      "Every smile is different, so cosmetic planning begins with listening to what you would like to change and what you would like to keep. Your dentist can explain the options that may suit your teeth and your priorities.",
      "Options might include whitening, bonding, veneers or orthodontic treatment. Results vary between individuals and no particular outcome can be promised.",
    ],
    consultWhen: [
      "You feel self-conscious about the colour, shape or spacing of your teeth",
      "You have chipped or worn teeth you would like to discuss",
      "You are curious about the range of cosmetic options",
      "You want a considered, step-by-step plan rather than a quick fix",
    ],
    expect: [
      "A relaxed discussion about what you would like to change",
      "An examination to check that your teeth and gums are healthy",
      "An explanation of realistic options, limitations and maintenance",
      "A written plan and estimate to take away and think about",
    ],
    faqs: [
      { q: "Can I see what my smile might look like?", a: "Depending on the treatment, your dentist may be able to show photos or discuss digital planning. They will explain what is and is not predictable." },
      { q: "Is cosmetic treatment safe for my teeth?", a: "Your dentist will assess your oral health first and discuss benefits, risks and alternatives so you can make an informed decision." },
    ],
    image: images.team2,
    featured: true,
  },
  {
    slug: "teeth-whitening",
    name: "Teeth Whitening",
    icon: "sun",
    short: "Professionally supervised options to lighten the shade of natural teeth.",
    overview:
      "Teeth whitening is a cosmetic treatment designed to lighten the shade of natural teeth. It is best carried out after a dental check to make sure your teeth and gums are suitable.",
    explanation: [
      "Teeth can darken over time because of food, drink, ageing and other factors. Professionally supervised whitening uses controlled products and methods that your dentist selects for your situation.",
      "Whitening does not change the colour of fillings, crowns or veneers, and some people notice temporary sensitivity. Results differ from person to person.",
    ],
    consultWhen: [
      "You are unhappy with the shade of your natural teeth",
      "You would like to compare in-clinic and take-home approaches",
      "You have existing fillings or crowns and want to know how they may be affected",
      "You have sensitive teeth and want safe advice first",
    ],
    expect: [
      "A check that your teeth and gums are healthy enough for whitening",
      "A conversation about realistic expectations and possible sensitivity",
      "An explanation of the method recommended for you",
      "Aftercare advice, including food and drink to be mindful of",
    ],
    faqs: [
      { q: "Is whitening permanent?", a: "No. Teeth can gradually darken again, depending on habits and diet. Your dentist can discuss ways to maintain your shade." },
      { q: "Will whitening make my teeth sensitive?", a: "Some people experience temporary sensitivity. Tell your dentist if you already have sensitive teeth." },
    ],
    image: images.clinic3,
    featured: true,
  },
  {
    slug: "dental-veneers",
    name: "Dental Veneers",
    icon: "gem",
    short: "Thin, custom-made shells that may change the shape, colour or appearance of front teeth.",
    overview:
      "Veneers are thin, custom-made coverings placed on the front surface of teeth to change their appearance. They are considered carefully because preparing a tooth can be irreversible.",
    explanation: [
      "Veneers may be made from porcelain or composite materials. Your dentist will explain the differences, including how long they may last, how they are cared for and what they would involve for your teeth.",
      "Not everyone is a suitable candidate. Your dentist will check your bite, gums and tooth structure, and may recommend other options first.",
    ],
    consultWhen: [
      "You have chipped, uneven or discoloured front teeth",
      "You would like to understand veneers compared with other options",
      "You want to know what preparation involves",
      "You grind your teeth and want to know how that may matter",
    ],
    expect: [
      "A detailed examination, and possibly photographs or impressions",
      "A frank discussion of benefits, limitations and alternatives",
      "A step-by-step outline of the visits involved",
      "Guidance on cleaning and caring for veneers over time",
    ],
    faqs: [
      { q: "Are veneers reversible?", a: "Some approaches remove a small amount of tooth surface, which cannot be undone. Your dentist will explain this clearly before you decide." },
      { q: "How long do veneers last?", a: "This varies with the material, your bite and your care. Your dentist can give general guidance but cannot guarantee a lifespan." },
    ],
    image: images.room1,
  },
  {
    slug: "orthodontics",
    name: "Orthodontics",
    icon: "sliders",
    short: "Assessment and treatment to help straighten teeth and improve how they bite together.",
    overview:
      "Orthodontics focuses on the position of teeth and jaws. Treatment may help with crowding, spacing or bite concerns, for both teenagers and adults.",
    explanation: [
      "Teeth that are straighter can be easier to clean, and a well-aligned bite may feel more comfortable. Treatment might involve fixed braces, removable appliances or aligners, depending on what is needed.",
      "Orthodontic care takes time and relies on regular visits and good home hygiene. Your dentist can explain the likely timeline and commitment in your case.",
    ],
    consultWhen: [
      "Your teeth are crowded, crooked or spaced",
      "Your top and bottom teeth do not meet comfortably",
      "You are an adult curious about straightening your teeth",
      "You would like an early opinion about your child's developing teeth",
    ],
    expect: [
      "A conversation about your goals and any bite concerns",
      "An examination, and records such as photos or scans where appropriate",
      "A discussion of treatment types, timelines and responsibilities",
      "A clear overview of costs and review visits",
    ],
    faqs: [
      { q: "Am I too old for orthodontic treatment?", a: "Many adults have orthodontic treatment. Suitability depends on the health of your teeth and gums, which your dentist can check." },
      { q: "Do I need to wear a retainer afterwards?", a: "Retainers are commonly recommended to help hold teeth in position. Your dentist will explain what applies to you." },
    ],
    image: images.team3,
  },
  {
    slug: "clear-aligners",
    name: "Clear Aligners",
    icon: "layers",
    short: "Removable, near-invisible aligners used to gradually move teeth, where suitable.",
    overview:
      "Clear aligners are a series of custom-made, removable trays that move teeth in small steps. They suit some, but not all, alignment concerns.",
    explanation: [
      "Aligners are usually worn for most of the day and changed regularly according to a plan. Because they are removable, they need to be worn consistently and taken out for eating and cleaning.",
      "Your dentist will assess whether aligners are appropriate. More complex cases may need other approaches, and results cannot be guaranteed.",
    ],
    consultWhen: [
      "You would like a more discreet way to straighten teeth",
      "You are comparing aligners and braces",
      "You have mild to moderate crowding or spacing",
      "You want to know how aligners fit around everyday life",
    ],
    expect: [
      "A check of your teeth, gums and bite",
      "A digital scan or impressions if you wish to proceed",
      "An overview of the planned stages and likely timeframe",
      "Advice on wear time, cleaning and follow-up visits",
    ],
    faqs: [
      { q: "Are aligners suitable for everyone?", a: "No. Suitability depends on the position of your teeth and bite. Your dentist can explain whether they may help." },
      { q: "How long must I wear them each day?", a: "Wear time is set in your treatment plan and is usually most of the day. Following it closely matters for progress." },
    ],
    image: images.aboutTablet,
  },
  {
    slug: "dental-implants",
    name: "Dental Implants",
    icon: "anchor",
    short: "A considered, longer-term option to replace one or more missing teeth.",
    overview:
      "A dental implant is a small post placed in the jawbone to support a crown, bridge or denture. It is one of several ways to replace missing teeth and is not right for everyone.",
    explanation: [
      "Implant treatment usually happens in stages and over several months. Your dentist will assess your oral health, gums and the amount of bone available, often using x-rays or 3D imaging.",
      "Implants need careful long-term cleaning and regular check-ups. Alternatives such as bridges or dentures will be explained so you can choose what feels right for you.",
    ],
    consultWhen: [
      "You have lost a tooth and want to understand your replacement options",
      "Your dentures feel unstable or uncomfortable",
      "You are curious about the stages and timeline involved",
      "You smoke or have a health condition and want to know how it may affect treatment",
    ],
    expect: [
      "A thorough examination and a discussion of your medical and dental history",
      "Imaging, where appropriate, to assess the area",
      "A balanced comparison of implants and alternatives",
      "A written plan with stages, timing, risks and costs",
    ],
    faqs: [
      { q: "Is implant treatment painful?", a: "Treatment is generally carried out with local anaesthetic, and some soreness afterwards is common. Your dentist will explain what to expect and how to manage it." },
      { q: "Is everyone suitable for implants?", a: "No. Gum health, bone volume and general health all matter. An assessment is needed before any recommendation." },
    ],
    image: images.room3,
    featured: true,
  },
  {
    slug: "root-canal-treatment",
    name: "Root Canal Treatment",
    icon: "activity",
    short: "Treatment that aims to save a tooth when the inner pulp is infected or inflamed.",
    overview:
      "Root canal treatment is carried out when the soft tissue inside a tooth becomes infected or inflamed. The aim is to clean the inside of the tooth so it can be kept rather than removed.",
    explanation: [
      "The procedure involves removing affected tissue from inside the tooth, cleaning the canals and sealing them. A crown may be recommended afterwards to protect the tooth.",
      "Local anaesthetic is used, and many people find it feels similar to having a filling. Whether a tooth can be saved depends on the individual case, which your dentist will assess.",
    ],
    consultWhen: [
      "You have ongoing toothache or pain when biting",
      "A tooth is sensitive to heat or cold for a long time",
      "You notice swelling near a tooth or a darkening tooth",
      "You have had a knock to a tooth",
    ],
    expect: [
      "An examination and, usually, an x-ray of the affected tooth",
      "An explanation of what is happening and what your options are",
      "A discussion about the number of visits and aftercare",
      "A plan for protecting the tooth afterwards",
    ],
    faqs: [
      { q: "Will a root canal hurt?", a: "The tooth is numbed with local anaesthetic. Some tenderness afterwards is common and your dentist will advise on managing it." },
      { q: "What if I have swelling or severe pain?", a: "Please contact a dentist or local urgent dental service promptly. This website cannot provide emergency advice." },
    ],
    image: images.room2,
    featured: true,
  },
  {
    slug: "pediatric-dentistry",
    name: "Pediatric Dentistry",
    icon: "baby",
    short: "Gentle, child-friendly dental care that helps young patients feel at ease.",
    overview:
      "Pediatric dentistry supports the dental health of babies, children and teenagers, with a calm approach that helps young patients build positive habits and trust.",
    explanation: [
      "Early visits are often about getting comfortable: meeting the team, sitting in the chair and learning how teeth are looked after. Examinations are kept short and explained at a child's level.",
      "Your dentist can give parents guidance on brushing, diet, dummies and thumb-sucking, and on protective options that may suit your child.",
    ],
    consultWhen: [
      "Your child's first teeth are coming through",
      "Your child feels nervous about the dentist",
      "You have noticed marks, pain or sensitivity in your child's teeth",
      "You would like guidance on brushing and healthy habits",
    ],
    expect: [
      "A friendly introduction for your child, at their own pace",
      "A gentle look at their teeth and gums",
      "Simple explanations and encouragement throughout",
      "Practical tips for parents and carers to use at home",
    ],
    faqs: [
      { q: "When should my child first visit?", a: "Many dental teams welcome children from when their first teeth appear. Your dentist can advise on timing." },
      { q: "How can I prepare my child?", a: "Keep the conversation positive and simple, and let the team know about any worries so they can adapt the visit." },
    ],
    image: images.aboutChair,
    featured: true,
  },
  {
    slug: "gum-care",
    name: "Gum Care",
    icon: "leaf",
    short: "Support for healthy gums, from early signs of irritation to ongoing maintenance.",
    overview:
      "Healthy gums are essential for healthy teeth. Gum care covers advice and treatment for gum irritation and for conditions affecting the tissues that support your teeth.",
    explanation: [
      "Gum problems often develop gradually and may be painless at first. Early irritation can often be improved with better cleaning and professional care, while more advanced concerns need a tailored plan.",
      "Your dentist or hygienist can measure the health of your gums, explain what they find and agree a plan that fits your needs.",
    ],
    consultWhen: [
      "Your gums bleed, look red or feel swollen",
      "You have persistent bad breath",
      "Your gums seem to be moving back from your teeth",
      "Your teeth feel loose",
    ],
    expect: [
      "A gentle check of your gums, including measurements around each tooth",
      "A clear explanation of what the findings may mean",
      "A personalised cleaning plan and professional care if needed",
      "A schedule of follow-up visits to monitor progress",
    ],
    faqs: [
      { q: "Is bleeding gums normal?", a: "Bleeding is a sign that gums may be irritated and is worth discussing with a dentist rather than ignoring." },
      { q: "Can gum problems be reversed?", a: "Early gum inflammation can often be improved with good care. More advanced conditions are usually managed rather than reversed. Your dentist can explain your situation." },
    ],
    image: images.clinic1,
  },
];

export const featuredTreatments = treatments.filter((t) => t.featured);

export function getTreatment(slug: string): Treatment | undefined {
  return treatments.find((t) => t.slug === slug);
}
