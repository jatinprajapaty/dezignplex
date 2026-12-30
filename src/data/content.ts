// All copy and links below were taken from the live dezignplex.com homepage (Dec 2026).
import { asset } from './asset';
const A = asset('').replace(/\/$/, '');

export const LINKS = {
  bookCall: 'https://cal.com/jatinprajapaty',
  contact: '/contact-us',
  services: '/services',
  work: '/work',
  terms: '/terms-conditions',
  privacy: '/privacy-policy',
  credit: 'https://x.com/MandroDesign',
};

export const NAV = [
  { label: 'About', href: '#about-us' },
  { label: 'Service', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Our Process', href: '#process' },
  { label: 'Reviews', href: '#review' },
  { label: "FAQ's", href: '#faq' },
];

export const HERO = {
  slot: '2 Slot',
  slotText: 'Available This Month',
  line1: 'World-Class Design',
  line2: 'That Converts and Scales',
  sub: 'We craft high-converting websites, brand identities, and digital experiences helping ambitious businesses attract, engage, and scale with measurable results.',
  avatars: [`${A}/avatars/hero-avatar-1.jpg`, `${A}/avatars/hero-avatar-2.jpg`, `${A}/avatars/avatar-sunil-gurjan.jpg`],
  reviews: 'From 25+ reviews',
};

export const GALLERY_ROW_1 = [
  `${A}/images/gallery-video-call.jpg`,
  `${A}/images/gallery-lokin-app.jpg`,
  `${A}/images/work-paratalk.jpg`,
  `${A}/images/work-the-social-brains.jpg`,
];
export const GALLERY_ROW_2 = [
  `${A}/images/gallery-kaliper.jpg`,
  `${A}/images/gallery-skill-school.jpg`,
  `${A}/images/work-get-out.jpg`,
  `${A}/images/work-competishun.jpg`,
  `${A}/images/gallery-emotion-ai.jpg`,
  `${A}/images/gallery-pattani.jpg`,
];

// width/height = rendered size on the live site (px)
export const CLIENTS: { src?: string; w: number; h: number; alt: string; text?: string }[] = [
  { src: `${A}/logos/client-paratalks.png`, w: 165, h: 35, alt: 'ParaTalks' },
  { src: `${A}/logos/client-ott-bharat.png`, w: 103, h: 35, alt: 'OTT Bharat' },
  { src: `${A}/logos/client-neet-kaka-jee.png`, w: 138, h: 35, alt: 'NEET kaka JEE' },
  { src: `${A}/logos/client-alphamojo.png`, w: 171, h: 35, alt: 'Alphamojo' },
  { src: `${A}/logos/client-as.png`, w: 62, h: 35, alt: 'AS' },
  { src: `${A}/logos/client-competishun.png`, w: 62, h: 36, alt: 'Competishun' },
  { src: `${A}/logos/client-chakh-kar-dekho.png`, w: 36, h: 35, alt: 'Chakh Kar Dekho' },
  { src: `${A}/logos/client-kaliper.png`, w: 85, h: 35, alt: 'Kaliper' },
  { src: `${A}/logos/client-clusterx-mark.png`, w: 50, h: 30, alt: 'ClusterX', text: 'Cluster' },
  { src: `${A}/logos/client-creatortube.png`, w: 236, h: 35, alt: 'CreatorTube' },
];

export const ABOUT = {
  text: 'Built on creativity, collaboration, and excellence, Dezignplex is a design-led studio of industry experts focused on delivering high-performing digital experiences and measurable business results.',
  tags: [
    { t: 'Conversion', bg: '#f6fde6', c: '#4d7b0f' },
    { t: 'Strategy', bg: '#f4f2fe', c: '#8624ff' },
    { t: 'Performance', bg: '#fff7ef', c: '#bc3c12' },
    { t: 'Consistency', bg: '#eef5fe', c: '#194ad2' },
    { t: 'Scalability', bg: '#fff3f4', c: '#b71524' },
    { t: 'Branding', bg: '#ebfdfe', c: '#096e8a' },
    { t: 'UI UX Desiging', bg: '#fcf3fe', c: '#9a15a6' },
    { t: 'Logo Designing', bg: '#ffffff', c: '#1b1b21' },
  ],
  stats: [
    { prefix: '+', value: 50, label: 'Client' },
    { prefix: '+', value: 38, label: 'Projects' },
    { prefix: '%', value: 38, label: 'Client Retention Rate' },
  ],
};

export const SERVICES = {
  website: { title: 'Website Design', icon: `${A}/icons/svc-websitedesign.png`, desc: 'We design clean, modern websites that are easy to use and help visitors take action.', img: `${A}/images/work-competishun.jpg` },
  graphic: { title: 'Graphic Design', icon: `${A}/icons/svc-graphicdesign.png`, desc: 'We design graphics that communicate your message and make your brand stand out.' },
  apps: { title: 'Web & Mobile Apps', icon: `${A}/icons/svc-webmobileapps.png`, desc: 'We design simple and smooth app experiences that people enjoy using every day.', img: `${A}/images/service-mobile-app.jpg` },
  logo: { title: 'Logo Design', icon: `${A}/icons/svc-logodesign.png`, desc: 'We design logos that are simple, memorable, and represent your brand clearly.' },
  framer: { title: 'Framer Design', icon: `${A}/icons/svc-framerdesign.png`, desc: 'We build clean and interactive Framer designs that feel smooth and modern.', ticker: [`${A}/images/gallery-pattani.jpg`, `${A}/images/gallery-skill-school.jpg`, `${A}/images/gallery-emotion-ai.jpg`] },
  mvp: { title: 'MVP design & development.', icon: `${A}/icons/svc-mvpdesigndevelopment.png`, desc: 'We help you launch a simple, working product to validate your idea and move forward confidently.', img: `${A}/images/service-clinicbot-dashboard.jpg` },
  cta: 'World-Class Design Experience, Fully Customized to Bring Your Ideas to Life',
};

export const CHIPS_ROW_1 = [
  { t: 'Posters', i: 'chip-posters' },
  { t: 'Copywriting', i: 'chip-copywriting' },
  { t: 'Video & Motion Graphics', i: 'chip-videomotiongraphics' },
  { t: 'Framer Migration', i: 'chip-framermigration' },
];
export const CHIPS_ROW_2 = [
  { t: 'Custom Code', i: 'chip-customcode' },
  { t: 'SEO', i: 'chip-seo' },
  { t: 'Icons', i: 'chip-icons' },
  { t: 'Social Media', i: 'chip-socialmedia' },
  { t: 'Landing Pages', i: 'chip-landingpages' },
  { t: 'Optimization', i: 'chip-optimization' },
];

// `review` points at a testimonial (by name) that is about this project, from the homepage reviews.
export const WORK = [
  { slug: 'get-out', title: 'Get Out', tags: ['App Design', 'Logo Design'], img: `${A}/images/work-get-out.jpg`, review: null },
  { slug: 'paratalk', title: 'Paratalk', tags: ['Web Design', 'Product Designs'], img: `${A}/images/work-paratalk.jpg`, review: 'Prince Singh' },
  { slug: 'competishun', title: 'Competishun', tags: ['Website Design', 'Creatives Design'], img: `${A}/images/work-competishun.jpg`, review: null },
  { slug: 'the-social-brains', title: 'The Social Brains', tags: ['Visual Storytelling', 'Logo Design'], img: `${A}/images/work-the-social-brains.jpg`, review: 'Digraj Singh Rajput' },
];

// Other mock-ups from the homepage gallery, shown on the Work page as "More explorations".
export const EXPLORATIONS = [
  { img: `${A}/images/gallery-video-call.jpg`, alt: 'Video-call app concept' },
  { img: `${A}/images/gallery-lokin-app.jpg`, alt: 'Lokin social app' },
  { img: `${A}/images/gallery-kaliper.jpg`, alt: 'Kaliper brand signage' },
  { img: `${A}/images/gallery-skill-school.jpg`, alt: 'Skill School website' },
  { img: `${A}/images/gallery-emotion-ai.jpg`, alt: 'Emotion AI app' },
  { img: `${A}/images/gallery-pattani.jpg`, alt: 'Pattani eyewear store' },
];

/**
 * Where the contact form sends messages (it opens the visitor's email app).
 * TODO: replace with your real inbox before going live.
 */
export const CONTACT_EMAIL = 'you@yourdomain.com';

export const REVIEW_FEATURED = {
  stat: '8X',
  statLabel: 'Increase in Conversion Rate',
  quote: 'Jatin’s branding and logo work for Alphamojo was clear, strategic, and thoughtfully executed. Every element felt intentional and aligned with our vision. The final identity gave our brand a strong, confident presence.',
  name: 'Sunil Gurjan',
  role: 'Founder at Alphamojo',
  avatar: `${A}/avatars/avatar-sunil-gurjan.jpg`,
  logo: `${A}/logos/review-alphamojo.png`,
};
export const REVIEW_SECOND = {
  stat: '2X',
  statLabel: 'Increased Brand Visibility',
  quote: 'The logo Jatin created was simple, memorable, and perfectly aligned with our brand identity. It captured our vision without unnecessary complexity.',
  name: 'Digraj Singh Rajput',
  role: 'Founder at The Social Brains',
  avatar: `${A}/avatars/avatar-digraj-singh-rajput.jpg`,
  logo: `${A}/logos/review-the-social-brains.png`,
};
export const REVIEW_TICKER = [
  { name: 'Manu Arora', role: 'Founder at Acestich', quote: 'Jatin designed and developed our T-shirt website exactly how we envisioned it. The layout was clean, fast, and conversion-focused. The final site looked premium.', avatar: `${A}/avatars/avatar-manu-arora.png`, logo: `${A}/logos/review-acestech.png` },
  { name: 'Prince Singh', role: 'Founder at Kotamentrs', quote: 'Jatin designed the Paratalk website with a smooth, clean interface. The design looked great, performed well, and users responded very positively.', avatar: `${A}/avatars/avatar-prince-singh.jpg`, logo: `${A}/logos/review-kotamentrs.png` },
  { name: 'Dr. Abhimanyu Kumawat', role: 'Founder at OTT Bharat', quote: 'Jatin designed the OTT Bharat app with sharp clarity and cultural understanding. Every screen felt intuitive and aligned with Indian entertainment habits.', avatar: `${A}/avatars/avatar-abhimanyu-kumawat.jpg`, logo: `${A}/logos/review-ott-bharat.png` },
  { name: 'Yash Rajan', role: 'Founder at Newral', quote: '“We needed a modern, high-converting website, and the Dezignplex team delivered beyond expectations. Their design”', avatar: `${A}/avatars/avatar-yash-rajan.png`, logo: `${A}/logos/review-newral.png` },
  { name: 'Abhinav Jha', role: 'Founder at GT Experience', quote: 'Jatin’s app design work was intuitive and well thought out. He paid attention to user flow and usability, resulting in a clean and practical app interface.', avatar: `${A}/avatars/avatar-abhinav-jha.png`, logo: `${A}/logos/review-gt-experience.png` },
  { name: 'Realhit', role: 'Real Youtuber', quote: 'Jatin’s app design for Paratalks was modern and user-friendly. He paid close attention to detail and translated our vision into a polished product.', avatar: `${A}/avatars/avatar-realhit.jpg`, logo: `${A}/logos/review-paratalks.png` },
  { name: 'Yash Ranjan Mishra', role: 'Founder at CreatorTube', quote: 'Jatin handled our company website design and development with great clarity. He understood our brand quickly and delivered a professional, well-structured site.', avatar: `${A}/avatars/avatar-yash-ranjan-mishra.jpg`, logo: `${A}/logos/review-creatortube.png` },
];

export const PROCESS = [
  { n: '01', title: 'Discover & Understand', desc: 'We start by understanding your ideas & Goals' },
  { n: '02', title: 'Define the Strategy', desc: 'We shape a clear plan defining features & User Flow' },
  { n: '03', title: 'Design & Prototype', desc: 'We create clean, user-friendly designs and interactive prototypes' },
  { n: '04', title: 'Build & Develop', desc: 'We turn designs into a fully functional website or app' },
  { n: '05', title: 'Launch & Improve', desc: 'We test, launch, and refine your product' },
];

export const FAQ = [
  { q: 'What services does Dezign Plex offer?', a: 'We provide website design, app design, logo design, product design, and full product development from idea to launch.' },
  { q: 'Who do you work with?', a: 'We work with startups, founders, creators, and growing businesses who want clean design and strong digital products.' },
  { q: 'Do I need a clear idea before starting?', a: 'Not at all. We help shape your idea, define the direction, and build a clear plan from scratch.' },
  { q: 'How long does a typical project take?', a: 'Timelines depend on scope, but most projects take between 2–6 weeks from start to finish.' },
  { q: 'Can you redesign an existing product?', a: 'Yes. We improve design, usability, and performance while keeping your core idea intact.' },
  { q: 'Do you handle both design and development?', a: 'Yes. We design and build complete products  websites, apps, and MVPs.' },
  { q: 'Will my project be mobile-friendly?', a: 'Absolutely. Every product we create is responsive and optimized for all devices.' },
  { q: 'Can I request revisions?', a: 'Yes. We include revision rounds to ensure the final result matches your vision.' },
];

export const RIBBON_BLUE = ['Website Design', 'Brand Design', 'Logo Design'];
export const RIBBON_BLACK = ['Senior Designer', '10 Years of Experience', 'Over 100 Customers'];

export const FOOTER = {
  blurb: 'Strategic web design, and campaigns tailored to drive result and conversions.',
  company: [
    { label: 'Home', href: '#hero' },
    { label: 'About Us', href: '#about-us' },
    { label: 'Our Work', href: '/work' },
    { label: 'Our Services', href: '/services' },
    { label: 'Contact Us', href: '/contact-us' },
    { label: 'Review', href: '#review' },
    { label: 'FAQ', href: '#faq' },
  ],
  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/dezignplex/' },
    { label: 'Twitter (X)', href: 'https://x.com/DezignPlex' },
    { label: 'Linkedin', href: 'https://www.linkedin.com/in/jatinprajapaty/' },
    { label: 'Peerlist', href: 'https://peerlist.io/dezignplex_' },
    { label: 'Dribble', href: 'https://dribbble.com/dezign-plex' },
  ],
};

// Case studies (recreated from enlightened-pitch-560492.framer.app project pages).
export type CaseBlock = { n: number; kind: 'goal' | 'challenge' | 'result'; title: string; body: string; img: string };
export type CaseData = { slug: string; title: string; intro: string; client: string; service: string; heroImg: string; blocks: CaseBlock[] };

const caseImg = (slug: string, name: string) => `${A}/images/case-${slug}-${name}.jpg`;
const mkBlocks = (slug: string, goal: string, challenge: string, result: string): CaseBlock[] => [
  { n: 1, kind: 'goal', title: 'The Goal:', body: goal, img: caseImg(slug, 'goal') },
  { n: 2, kind: 'challenge', title: 'The Challenge:', body: challenge, img: caseImg(slug, 'challenge') },
  { n: 3, kind: 'result', title: 'The Result', body: result, img: caseImg(slug, 'result') },
];

export const CASES: Record<string, CaseData> = {
  'get-out': {
    slug: 'get-out', title: 'Get out',
    intro: "USA's most energetic hangout app needed an electrifying design identity to attract Gen Z users seeking events and weekend escapes.",
    client: 'Abhinav Jha', service: 'Product Designer', heroImg: caseImg('get-out', 'hero'),
    blocks: mkBlocks('get-out',
      'Build an exciting app interface and vibrant brand identity that captures Gen Z energy and lifestyle. The goal was to make users feel that “GET OUT” is the ultimate fun zone—driving loyalty, daily engagement, and brand obsession.',
      'Designing for Gen Z is no joke—they expect a lightning-fast app, Insta-worthy UI, and a logo that feels like a personal badge. We had to combine social vibes, usability, and aesthetic appeal to make it part of their weekend culture.',
      'We delivered a swipe-friendly, addictive app with a bold lifestyle logo that users instantly loved. The result? A surge in user sign-ups post-launch, increased event participation, and a strong Gen Z community that proudly associates with the brand.'),
  },
  'paratalk': {
    slug: 'paratalk', title: 'Paratalks',
    intro: 'A mindful, expert-led platform designed to help users connect, reflect, and grow through meaningful conversations and guided support.',
    client: 'Yash Rajan Shukla', service: 'Full brand identity + App & Web Design', heroImg: caseImg('paratalk', 'hero'),
    blocks: mkBlocks('paratalk',
      'Design a calm, trustworthy digital platform that makes mindfulness feel accessible and human. The goal was to create a website and app that help users easily connect with experts, feel emotionally safe, and engage without friction. The brand needed to feel warm, modern, and credible — without overwhelming users.',
      'Most mental wellness platforms feel either too clinical or too generic. We had to strike a careful balance between emotional warmth and professional credibility. The experience needed to feel simple, soothing, and intuitive while handling sensitive interactions, expert discovery, and long-term user engagement.',
      'A thoughtfully designed website and app with a calm, modern interface that users immediately felt comfortable using. The branding, logo, and product experience worked together to build trust, encourage exploration, and support mindful engagement. Paratalks launched with a strong identity, smooth user flow, and an experience that aligned perfectly with its purpose.'),
  },
  'competishun': {
    slug: 'competishun', title: 'Competishun',
    intro: "A modern, high-conversion website for India's top JEE/NEET edtech brand to boost online credibility and student engagement.",
    client: 'Mohit Tyagi', service: 'Web Design, Web Development', heroImg: caseImg('competishun', 'hero'),
    blocks: mkBlocks('competishun',
      "Design a premium-looking website that not only feels fast and modern but also inspires trust and drives student sign-ups. The goal was to showcase Competishun's success stories, proven results, and brand credibility in a way that convinces both students and parents to take action immediately.",
      'Most EdTech websites are overcrowded with information and lack emotional connection. We had to break that trend by creating a clean, youthful design that builds trust instantly, reduces decision fatigue, and still delivers powerful performance content like ranks, testimonials, and results.',
      "A stunning, high-speed, mobile-first website that helped the brand build more trust, generate more student inquiries, and improve parent engagement within just 30 days. The interface was intuitive, visually premium, and structured to guide users easily through the brand's offerings and achievements."),
  },
  'the-social-brains': {
    slug: 'the-social-brains', title: 'The Social Brain',
    intro: 'A fresh, intelligent logo for a rising EdTech content channel focused on simplified learning and brain-boosting visuals for students in INDIA.',
    client: 'Digraj Singh Rajput', service: 'Logo Designing', heroImg: caseImg('social-brains', 'hero'),
    blocks: mkBlocks('social-brains',
      'Create a smart yet youthful logo that instantly connects with school and college students. The brand needed to reflect education, innovation, and simplicity—while still looking fun, modern, and highly relatable for the content-first generation.',
      'Finding the perfect balance between playfulness and professionalism was tricky. The design had to stand out in a cluttered creator economy and still feel educational enough to earn student trust. It had to work across all platforms—from thumbnails to Instagram DPs.',
      'A bold, memorable, and clean logo that instantly gave Social Brain a strong visual identity. The brand recognition soared by over 60%, and the logo now proudly represents a channel that students associate with trust, learning, and simplicity.'),
  },
};
