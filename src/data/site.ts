// All editable site content lives here.
// Anything starting with "TODO" still needs real info. List them: grep -rn "TODO" src
//
// Writing tip: keep it in Dad's voice with real specifics (towns, years, actual numbers).
// Avoid slogans and long dashes; write like you'd talk to someone on the phone.

type Photo = { src: string; alt: string; todo: string };

export const site = {
  business: {
    name: "Lighthouse Realty",
    owner: "TODO Dad's full name",
    phone: "TODO (555) 555-5555",
    email: "TODO leads@yourdomain.com",
    address: "TODO mailing address",
    established: "TODO year",
    license: "", // optional: license number or legal disclaimer line
  },

  // Free key from https://web3forms.com. Submissions get emailed to the address used to sign up.
  web3formsKey: "TODO web3forms access key",

  nav: [
    { href: "/#how", label: "How it works" },
    { href: "/#faq", label: "Questions" },
    { href: "/about", label: "About us" },
  ],

  // Real photos matter more than anything else on the site. Put files in public/images/
  // and set src, e.g. "/images/hero.jpg". While src is empty, a labeled placeholder shows.
  photos: {
    hero: { src: "", alt: "", todo: "Wide shot of a house you bought or rebuilt (landscape)" } as Photo,
    construction: { src: "", alt: "", todo: "Crew on a job site, or a Duggan & Sons truck" } as Photo,
    owner: { src: "", alt: "", todo: "Dad, friendly and casual (portrait)" } as Photo,
  },

  area: {
    main: "TODO county or region",
    towns: ["TODO Town", "TODO Town", "TODO Town", "TODO Town", "TODO Town", "TODO Town"],
  },

  hero: {
    eyebrow: "Local, family-owned home buyers",
    heading: "Sell your house as it is, on your timeline.",
    body: "We buy houses directly from owners, so there's nothing to fix, nothing to clean out, and no agent commission. Tell us about the property and we'll get back to you with a straight answer.",
    points: ["No repairs or cleanout", "No commissions or fees", "You choose the closing date"],
  },

  // Big numbers strip. Use real figures only.
  stats: [
    { value: "TODO", label: "Houses bought and renovated" },
    { value: "TODO", label: "Years building in the area" },
    { value: "TODO", label: "Days to close, if you need it fast" },
    { value: "$0", label: "Fees or commissions to you" },
  ],

  steps: [
    { title: "Tell us about the property", body: "Fill out the form or call. An address and a few details is all we need to start." },
    { title: "We walk through it with you", body: "We come out, look at the house, and answer your questions. Usually within a few days." },
    { title: "Get a written offer", body: "If it works for both of us, you get a firm offer in writing. You pick the closing date." },
  ],

  construction: {
    eyebrow: "Duggan & Sons Construction",
    heading: "Condition isn't a problem. We fix houses for a living.",
    body: "Our family also runs Duggan & Sons Construction, so we handle the repairs ourselves after we buy. That's why we can make an offer on houses other buyers walk away from.",
    situations: [
      "Inherited or estate properties",
      "Rentals with tired tenants",
      "Fire, water, or storm damage",
      "Foundation or roof issues",
      "Behind on payments",
      "Divorce or relocation",
    ],
  },

  // Houses you've bought or rebuilt. Placeholders below so the section shows while designing;
  // replace with real ones or empty the array to hide the section.
  projects: [
    { town: "TODO Town", summary: "TODO e.g. 3 bed ranch, full kitchen and roof", year: "TODO", photo: "" },
    { town: "TODO Town", summary: "TODO e.g. Estate sale, cleaned out and rebuilt", year: "TODO", photo: "" },
    { town: "TODO Town", summary: "TODO e.g. Duplex, new siding and windows", year: "TODO", photo: "" },
  ] as { town: string; summary: string; year: string; photo: string }[],

  // Real quotes from past sellers, with permission. Section hides while empty.
  testimonials: [] as { quote: string; name: string; town?: string }[],

  faqs: [
    { q: "How do you come up with a price?", a: "TODO in Dad's words, e.g. what the house is worth fixed up, minus what the work will cost." },
    { q: "Do I pay any fees or commissions?", a: "No. We're buying the house directly, so there's no agent commission. TODO confirm who pays closing costs." },
    { q: "How fast can you close?", a: "TODO typical timeline. Mention you can also wait if the seller needs more time." },
    { q: "Do I need to clean it out or make repairs?", a: "No. Take what you want and leave the rest." },
    { q: "Are you real estate agents?", a: "TODO explain how Lighthouse Realty works (buying directly vs. listing)." },
  ],

  dealSenders: {
    heading: "Agents and wholesalers",
    body: "Have something off-market in our area? Send it over. We look at everything and we'll tell you quickly either way.",
  },

  about: {
    heading: "A local family business",
    intro: "TODO one or two sentences: who you are and why you started Lighthouse Realty.",
    paragraphs: [
      "TODO how Lighthouse Realty got started.",
      "TODO Duggan & Sons Construction: how long, what kind of work, who's involved.",
      "TODO something local and specific. Where you grew up, a house you're proud of.",
    ],
  },
};

export const tel = `tel:${site.business.phone.replace(/[^\d+]/g, "")}`;
