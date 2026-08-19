// Single source of truth for every piece of copy on the site.
// Edit here — never inside the section components.

export const site = {
  name: "Desha",
  tagline: "Desha Digital Marketing",
  // Voice: first person, because this is a solo practice. Flip these two lines
  // to "We"/"our" if Desha becomes a team.
  pronoun: "I",
  description:
    "Meta ads, social media management, SEO and copywriting for small businesses that want visitors to turn into paying customers.",
  email: "deshabalakrishnan40@gmail.com",
  phone: "+91 81227 28793",
  phoneRaw: "918122728793",
  location: "Tamil Nadu, India",
  // Used for JSON-LD and the sitemap. Update after the domain is bought.
  url: "https://deshadigitalmarketing.com",
};

// Pre-filled WhatsApp opener. Most visitors arrive on a phone from the
// Instagram bio link, so removing the "what do I even say" pause matters.
export const whatsappText =
  "Hi Desha, I saw your website. I run a business and I want more enquiries — can we talk?";

export const whatsappHref = `https://wa.me/${site.phoneRaw}?text=${encodeURIComponent(
  whatsappText,
)}`;

export const socials = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/deshabalu",
    handle: "@deshabalu",
    icon: "instagram",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61593257677430",
    handle: "Desha Digital Marketing",
    icon: "facebook",
  },
  {
    label: "WhatsApp",
    href: whatsappHref,
    handle: site.phone,
    icon: "whatsapp",
  },
  {
    label: "Email",
    href: `mailto:${site.email}`,
    handle: site.email,
    icon: "mail",
  },
];

export const nav = {
  left: [
    { label: "Work", href: "#work" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
  ],
  right: [
    { label: "Process", href: "#process" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ],
};

// The scrolling strip under the hero.
export const ticker = [
  "Meta Ads",
  "Social Media Strategy",
  "Local SEO",
  "Content & Copywriting",
  "Email Campaigns",
  "Performance Reporting",
];

export const services = [
  {
    title: "Meta Ads",
    blurb:
      "Instagram and Facebook campaigns built around one goal — enquiries, not vanity likes.",
    tags: ["Campaign Setup", "Audience Targeting", "Creative Testing"],
    glow: "#5b8cff",
  },
  {
    title: "Social Media",
    blurb:
      "A month of content planned, written and posted, with replies handled so pages stay alive.",
    tags: ["Content Calendar", "Posting", "Community Replies"],
    glow: "#ff8a3d",
  },
  {
    title: "SEO Basics",
    blurb:
      "On-page fixes, keyword research and a Google Business Profile that shows up in local searches.",
    tags: ["On-Page SEO", "Keyword Research", "Google Business"],
    glow: "#a970ff",
  },
  {
    title: "Copywriting",
    blurb:
      "Captions, landing page copy and email newsletters written to move people to act.",
    tags: ["Captions", "Landing Pages", "Newsletters"],
    glow: "#4ecb8d",
  },
];

// Also-available services — offered, but not headlined.
export const alsoAvailable = [
  "Email Marketing Setup",
  "Monthly Analytics Reports",
  "Landing Page Builds",
  "Google Business Profile Setup",
];

// NOTE: These are self-directed practice projects, labelled honestly as samples.
// Replace with real client work as it lands — keep `sample: false` for those.
export const work = [
  {
    title: "Food Delivery Launch",
    category: "Meta Ads · Sample",
    blurb:
      "A three-week ad concept for a local cloud kitchen: audience map, five creative variants and a budget plan.",
    sample: true,
    accent: "#ff8a3d",
    image: "/img/food.jpg",
  },
  {
    title: "Salon Social Refresh",
    category: "Social Media · Sample",
    blurb:
      "A 30-day content calendar with captions, hashtag sets and a posting schedule built for a neighbourhood salon.",
    sample: true,
    accent: "#a970ff",
    image: "/img/salon.jpg",
  },
  {
    title: "Local Gym SEO Audit",
    category: "SEO · Sample",
    blurb:
      "On-page audit, keyword map and a Google Business Profile rebuild aimed at 'gym near me' searches.",
    sample: true,
    accent: "#5b8cff",
    image: "/img/gym.jpg",
  },
];

// IMPORTANT(desha): the answers about cost, ad spend, timelines and cancellation
// are commitments to real clients. They reflect standard freelance practice, but
// Desha must confirm each one reads true for how she actually works before this
// site goes live.
export const faq = [
  {
    q: "What does it cost?",
    a: "It depends on what you need, so I do not publish fixed packages yet. After a free call I send a written quote with a fixed monthly price, so you know the number before anything starts.",
  },
  {
    q: "Is the ad budget included in your fee?",
    a: "No. My fee covers strategy, setup, creative and management. The ad budget is paid by you directly to Meta or Google, so the spending always sits in your own account where you can see it.",
  },
  {
    q: "How long before I see results?",
    a: "Paid ads can bring enquiries in the first week or two. SEO and organic social are slower — usually two to three months before the trend is clear. I will tell you which one actually suits your goal rather than selling you both.",
  },
  {
    q: "Do you shoot the photos and videos?",
    a: "I write the captions, ad copy and content plan, and I can work with photos you already have. If your business genuinely needs a proper shoot, I will say so rather than making do.",
  },
  {
    q: "What if it is not working?",
    a: "We review the numbers every month. If a campaign is not paying for itself we change it or stop it. There is no long lock-in contract.",
  },
  {
    q: "Which businesses do you work with?",
    a: "Mostly small local businesses — restaurants, salons, gyms, clinics and shops. I am based in Tamil Nadu and work remotely with clients across India.",
  },
];

export const process = [
  {
    step: "01",
    title: "Understand the business",
    body: "A free call to learn what you sell, who buys it, and what a good month actually looks like for you.",
  },
  {
    step: "02",
    title: "Build the plan",
    body: "A written plan — channels, budget, content and the one number we are trying to move. No jargon.",
  },
  {
    step: "03",
    title: "Run and report",
    body: "Campaigns go live, I watch them weekly, and you get a plain-English report at the end of each month.",
  },
];
