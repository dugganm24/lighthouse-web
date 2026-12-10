// All editable site content lives here.
// Anything starting with "TODO" still needs real info. List them: grep -rn "TODO" src
//
// Ground rules for anything on this site (it's seller-facing):
// - Never name the construction company. To sellers, Chris is a local family builder.
// - Tone is calm and helpful, never pushy "we buy houses fast". For people behind on payments,
//   the first goal is helping them keep their home if they can. Don't assume they work or have family.
// - Never post a seller's address, photos of their house, or their story without written permission.
// - Same logo, phone and email as the letters and social accounts.
// - Write in Chris's voice with real specifics. Avoid slogans and long dashes.

type Photo = { src: string; alt: string; todo: string };

export const site = {
  business: {
    name: "Lighthouse Real Estate Solutions",
    shortName: "Lighthouse",
    owner: "Chris Duggan",
    ownerFirst: "Chris",
    phone: "(978) 618-7129",
    email: "chris@lighthouseres.net",
    address: "572 Boston Rd, Unit 26, Billerica, MA 01821",
    license: "",
  },

  // Free key from https://web3forms.com. Sign up with chris@lighthouseres.net so messages go to Chris.
  web3formsKey: "TODO web3forms access key",

  nav: [
    { href: "/#how", label: "How it works" },
    { href: "/#faq", label: "Questions" },
    { href: "/about", label: "About Chris" },
  ],

  // Real photos matter more than anything else on the site. Put files in public/images/
  // and set src, e.g. "/images/hero.jpg". While src is empty, a labeled placeholder shows.
  // No seller houses without written permission. Job sites and Chris's own builds are fine.
  photos: {
    hero: { src: "", alt: "", todo: "Wide shot of a finished renovation or rebuild (landscape)" } as Photo,
    builder: { src: "", alt: "", todo: "Chris on a job site (no company truck or signage)" } as Photo,
    owner: { src: "", alt: "", todo: "Chris, friendly and casual (portrait)" } as Photo,
  },

  area: {
    main: "Massachusetts",
    // Towns you work in most. Section shows these as a list.
    towns: ["Billerica", "TODO Town", "TODO Town", "TODO Town", "TODO Town", "TODO Town"],
  },

  hero: {
    eyebrow: "A local builder who buys houses",
    heading: "Selling a house that needs work? Talk to a builder.",
    body: "I'm Chris Duggan. I've spent more than 30 years in residential construction, and I buy 1 to 4 family homes around Massachusetts in any condition. You don't have to fix anything or clean it out. And if selling isn't the right move for you, I'll tell you that too.",
    points: ["Any condition, as-is", "No commissions or agent fees", "A real estate attorney handles closing"],
  },

  stats: [
    { value: "30+", label: "Years in residential construction" },
    { value: "1 to 4", label: "Family homes, any condition" },
    { value: "$0", label: "Commissions or agent fees" },
    { value: "1", label: "Person to deal with, start to finish" },
  ],

  steps: [
    { title: "Reach out", body: "Call, text, or send a message. An address and a little about the house is plenty to start." },
    { title: "Walk through it together", body: "I come out, look at the house with you, and answer your questions." },
    { title: "Decide on your terms", body: "If it makes sense, you get a written offer. You pick the closing date, and an attorney handles the closing." },
  ],

  builder: {
    eyebrow: "Why a builder",
    heading: "I know what repairs really cost, so condition doesn't scare me off.",
    body: "Most buyers walk away from a bad roof, an old foundation or a gutted kitchen. I've been fixing and rebuilding houses for more than 30 years, so I can look at a house the way it is and make a fair offer on it.",
    badge: { big: "30+ years", small: "building homes" },
    situations: [
      "Inherited houses",
      "Tired landlords",
      "Fire, water or storm damage",
      "Roof or foundation problems",
      "Houses that need more than you can take on",
      "Behind on the mortgage",
    ],
  },

  // Friendly "before you decide" section, for everyone.
  options: {
    eyebrow: "Before you decide",
    heading: "Not sure if selling is the right move?",
    intro: "Selling a house is a big decision. I'm happy to walk through it with you and give you an honest take, even if you don't end up selling to me.",
    items: [
      { title: "A builder's eye on the house", body: "I'll walk through it with you and tell you what the repairs would really cost, so you're working with real numbers." },
      { title: "All your options on the table", body: "Sell as-is, fix it up and list it, or hold onto it. We'll talk through what makes sense for you." },
      { title: "No obligation", body: "If another option makes more sense, I'll tell you. Talking it through doesn't commit you to anything." },
    ],
    outro: "Have questions about your house? Call or text me anytime.",
  },

  // Chris's own builds and job sites (not seller houses without written permission).
  // Replace with real ones, or empty the array to hide the section.
  projects: [
    { town: "TODO Town", summary: "TODO e.g. Full gut renovation of a two-family", year: "TODO", photo: "" },
    { town: "TODO Town", summary: "TODO e.g. Tear-down and new single-family build", year: "TODO", photo: "" },
    { town: "TODO Town", summary: "TODO e.g. New roof, siding and windows", year: "TODO", photo: "" },
  ] as { town: string; summary: string; year: string; photo: string }[],

  // Real quotes from past sellers, only with written permission. Section hides while empty.
  testimonials: [] as { quote: string; name: string; town?: string }[],

  faqs: [
    { q: "How do you come up with a price?", a: "I look at what the house would be worth fixed up, and what it would really cost to get it there. Being a builder, I can usually estimate repairs accurately, so I don't have to pad the number. TODO Chris to confirm wording." },
    { q: "Do I pay any fees or commissions?", a: "No agent commissions. TODO confirm who pays closing costs." },
    { q: "Who handles the closing?", a: "A real estate attorney handles every closing, so the paperwork is done properly and your interests are protected." },
    { q: "Who actually buys the house?", a: "TODO confirm wording with attorney. Most of the time we buy and renovate the house ourselves. If a house isn't a fit for us, we may bring in another investor, and we'll tell you up front." },
    { q: "Do I need to clean it out or make repairs?", a: "No. Take what you want and leave the rest." },
    { q: "What if I'm behind on my mortgage?", a: "If you can keep your home, that's usually the best outcome, so talk to your lender early. They often have options like a repayment plan or loan modification, and HUD-approved housing counselors can help you sort through them for free. If selling turns out to be the better choice, I'm happy to talk it through. TODO add link to HUD counselor search." },
    { q: "What if I'm not sure I want to sell?", a: "That's fine. Talking it through doesn't commit you to anything, and if another option makes more sense for you, I'll say so." },
  ],

  dealSenders: {
    heading: "Agents and investors",
    body: "Have a 1 to 4 family property in Massachusetts that needs work? Send it over. We look at everything and we'll tell you quickly either way.",
  },

  about: {
    heading: "A local builder who buys houses",
    intro: "I'm Chris Duggan. I've been building and renovating homes in Massachusetts for more than 30 years.",
    paragraphs: [
      "TODO Chris's story in his own words: where he grew up, how he got into construction, what kind of work he does.",
      "When I buy a house, I usually renovate it or rebuild it myself. That's why I can buy houses in any condition, and why I can give you a straight answer about what a house needs.",
      "TODO why Chris started Lighthouse and what he wants sellers to know about working with him.",
      "You'll deal with me directly, from the first call through closing, and a real estate attorney handles the closing.",
    ],
  },
};

export const tel = `tel:${site.business.phone.replace(/[^\d+]/g, "")}`;
