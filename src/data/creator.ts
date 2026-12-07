export const creatorNavLinks = [
  "About",
  "Services",
  "Experience",
  "Work",
  "Testimonials",
  "Contact",
];

export const creatorStats = [
  { num: "4+", label: "Years creating" },
  { num: "100K+", label: "Top TikTok views" },
  { num: "2M+", label: "Estimated reach" },
  { num: "∞", label: "Ideas explored" },
];

export const creatorToolBox = [
  "Adobe Photoshop",
  "CapCut",
  "Canva",
  "Figma",
  "After Effects",
  "Notion",
  "Google Docs",
  "HubSpot",
];

// icon is a string key — mapped to lucide components in CreatorServices.tsx
export const creatorServices = [
  {
    icon: "PenTool",
    name: "Social Media Strategy & Management",
    desc: "Content planning, platform growth, and audience engagement strategies that strengthen brand visibility and build consistent online presence across Instagram, TikTok, Telegram, Facebook, and other social media platforms.",
    tags: ["Social Media", "Strategy", "Audience Growth", "Brand Visibility"],
  },
  {
    icon: "Sparkles",
    name: "Content Planning & Calendars",
    desc: "Development of structured content calendars, campaign themes, and monthly plans that keep messaging aligned, timely, and performance-focused.",
    tags: ["Content Planning", "Calendars", "Campaigns", "Brand Messaging"],
  },
  {
    icon: "Palette",
    name: "Content Creation & Copywriting",
    desc: "Writing compelling captions, storytelling-led social posts, and promotional copy designed to connect with audiences and drive action.",
    tags: ["Copywriting", "Storytelling", "Captions", "Marketing Copy"],
  },
  {
    icon: "TrendingUp",
    name: "Audience Engagement & Community Growth",
    desc: "Building community momentum through meaningful interactions, responsive communication, and content that keeps audiences invested in the brand.",
    tags: ["Community Growth", "Engagement", "Analytics", "Retention"],
  },
  {
    icon: "LayoutTemplate",
    name: "Graphic Design & Visual Branding",
    desc: "Designing social media posts, visual creatives, and digital assets that make messages clearer, stronger, and more memorable.",
    tags: ["Graphic Design", "Branding", "Post Design", "Visual Content"],
  },
  {
    icon: "Play",
    name: "Short-Form Video Content",
    desc: "Creating attention-grabbing short-form videos and editing content for platform-native storytelling that performs and converts.",
    tags: ["TikTok", "Reels", "Video Editing", "Social Content"],
  },
];

export const creatorExperience = [
  {
    date: "2022 — Present",
    role: "Content Creator & Social Media Marketer",
    company: "Victory Tutor",
    bullets: [
      "Create and manage social media content for Instagram, TikTok, Telegram, and Facebook to support brand visibility and audience engagement.",
      "Develop content ideas, write compelling captions and promotional copy, and design platform-appropriate posts to strengthen audience connection.",
      "Contribute to the growth of TikTok and Telegram channels through consistent, audience-focused content production and strategic publishing.",
      "Produced a TikTok video with more than 100,000 views; estimated cumulative views across content exceed 2 million.",
    ],
    desc: "Create and manage social media content for Instagram, TikTok, Telegram, and Facebook to strengthen brand visibility, audience engagement, and channel growth.",
  },
  {
    date: "Apr 2025 — May 2025",
    role: "Content Writer & Post Designer",
    company: "Penmax · United States",
    bullets: [
      "Wrote and developed social media content designed to support digital communication and brand promotion.",
      "Designed posts and marketing visuals using copywriting and visual-design skills to create engaging promotional materials.",
      "Created clear, audience-focused content that supported brand presentation and online marketing effectiveness.",
    ],
    desc: "Created branded social content and post designs to support digital communication and promotional storytelling.",
  },
  {
    date: "May 2025 — Jun 2026",
    role: "Content Creator",
    company: "Muse Promotion Team · Adama, Ethiopia",
    bullets: [
      "Created promotional and audience-focused content for the team's social media and marketing campaigns.",
      "Supported brand communication through creative storytelling, engaging content development, and consistent campaign messaging.",
      "Crafted content aligned with audience interests to strengthen brand visibility and engagement across digital channels.",
    ],
    desc: "Produced promotional, audience-focused social content that supported campaign visibility and brand communication.",
  },
  {
    date: "Apr 2026 — Jul 2026",
    role: "Content Writer",
    company: "Bright Mart · United States & Ethiopia",
    bullets: [
      "Developed written content for marketing and promotional communication across audiences in both the United States and Ethiopia.",
      "Used clear, audience-aware messaging to support brand presentation, engagement, and online awareness.",
      "Created content that aligned with brand goals while maintaining clarity, relevance, and persuasive communication across channels.",
    ],
    desc: "Produced marketing and promotional content with audience-aware messaging tailored to both local and international audiences.",
  },
];

export interface CreatorWorkLink {
  label: string;
  href: string;
}

export interface CreatorWorkItem {
  num: string;
  name: string;
  role: string;
  desc: string;
  href: string;
  links: CreatorWorkLink[];
  tags: string[];
}

export const creatorWorks: CreatorWorkItem[] = [
  {
    num: "01 — Featured",
    name: "Victory Tutor",
    role: "Social Media & Content Strategy Lead · 2022 – Present",
    desc: "Led multi-channel content operations, educational copywriting, and community engagement across TikTok and Telegram using hook-body-CTA storytelling. Produced a wide library of student-focused videos and posts contributing to 2,000+ paid course enrollments and 2M+ cumulative views—with standout videos reaching 105.8K+ and 54.8K+ views alongside Telegram mindset posts averaging 4,000–4,400+ organic views.",
    href: "https://www.tiktok.com/@victorytutorial",
    links: [
      { label: "TikTok (@victorytutorial)", href: "https://www.tiktok.com/@victorytutorial" },
      { label: "Telegram (@VictoryTutor_7)", href: "https://t.me/VictoryTutor_7" },
      { label: "Sample Video (105.8K+)", href: "https://vt.tiktok.com/ZSsTy6yRu/" },
      { label: "Sample Video (54.8K+)", href: "https://vt.tiktok.com/ZSsTyDWtv/" },
      { label: "Telegram #1549", href: "https://t.me/VictoryTutor_7/1549" },
      { label: "Telegram #1555", href: "https://t.me/VictoryTutor_7/1555" },
    ],
    tags: ["TikTok", "Telegram", "2,000+ Enrollments", "2M+ Views", "Hook-Body-CTA"],
  },
  {
    num: "02",
    name: "Bright Mart",
    role: "Social Media Marketer & Content Strategist",
    desc: "Developed product-focused content calendars and conversion-oriented promotional copy to increase brand visibility and customer inquiries. Produced ongoing TikTok product campaigns across the account, with top sample videos reaching 121.8K+ and 85.2K+ views.",
    href: "https://www.tiktok.com/@brightmart_et",
    links: [
      { label: "TikTok (@brightmart_et)", href: "https://www.tiktok.com/@brightmart_et" },
      { label: "Sample Video (121.8K+)", href: "https://vt.tiktok.com/ZSsTUfEQy/" },
      { label: "Sample Video (85.2K+)", href: "https://vt.tiktok.com/ZSsTUD6C1/" },
    ],
    tags: ["Content Calendars", "Product Marketing", "Conversion Copy", "TikTok"],
  },
  {
    num: "03",
    name: "Penmax",
    role: "Content Writer & Visual Post Designer · Apr – May 2025",
    desc: "Directed daily copywriting, visual post design, and audience retention campaigns across Telegram—doubling channel subscribers by 100% from 3,000 to 6,000+ members during my tenure.",
    href: "https://t.me/PennMax25",
    links: [
      { label: "Telegram (@PennMax25)", href: "https://t.me/PennMax25" },
    ],
    tags: ["Daily Copywriting", "Visual Post Design", "3K → 6K+ Members", "Telegram"],
  },
  {
    num: "04",
    name: "Agency & Multi-Brand Copywriting",
    role: "Muse Promotion Team & Client Accounts · 2025 – 2026",
    desc: "Crafted niche scripts, promotional captions, and brand-aligned messaging across 10+ commercial and personal brand accounts in beauty, wellness, lifestyle, and home services—supporting pages including a ~70K-follower lifestyle channel.",
    href: "https://www.tiktok.com/@liduuuuuuuuuuuuuuuu",
    links: [
      { label: "Lifestyle (~70K)", href: "https://www.tiktok.com/@liduuuuuuuuuuuuuuuu" },
      { label: "Shalom Day Spa", href: "https://www.tiktok.com/@shalom_day_spa" },
      { label: "Bella Day Spa", href: "https://www.tiktok.com/@.bella.day.spa" },
      { label: "Nej Beauty", href: "https://www.tiktok.com/@nej_beauty" },
      { label: "Be Wubet Cleaning", href: "https://www.tiktok.com/@be_wubet_cleaningservice" },
    ],
    tags: ["10+ Accounts", "~70K Followers", "Short-Form Scripts", "Agency Copy"],
  },
];

export const creatorProjects = creatorWorks.map(({ num, name, desc, tags, href }) => ({
  num,
  name,
  desc,
  tags,
  href,
}));

export const creatorContactLinks = [
  {
    label: "Email",
    href: "mailto:haileag8@gmail.com",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/hailemariam-agabzie",
  },
  {
    label: "Telegram",
    href: "https://t.me/Mati_12021",
  },
];

export const creatorMarqueeItems = [
  "Senior Content Creator",
  "Social Media Manager",
  "Content Strategy",
  "Copywriting",
  "Graphic Design",
  "Short-Form Video",
  "Storytelling",
  "Audience Growth",
];

export const creatorTestimonials = [
  {
    text: "Hailemariam brought both creative spark and real strategy to our social presence at Victory Tutor. From high-performing TikTok videos to consistent Telegram and Instagram campaigns, his content helped us reach over two million views and connect with students at scale.",
    author: "Yitbarek",
    role: "CEO & Founder, Victory Tutor",
    avatar: "Y",
  },
  {
    text: "Working with Hailemariam on our promotional campaigns elevated how we communicate with our audience. He combines sharp storytelling, scroll-stopping visuals, and platform-native strategy that consistently drives real engagement.",
    author: "Muse Promotion Team",
    role: "Campaign & Brand Promotion",
    avatar: "MP",
  },
  {
    text: "Hailemariam has a rare gift for tailoring brand messaging across different audiences. His copywriting and promotional content gave Bright Mart a sharper, more persuasive voice across both our US and Ethiopian channels.",
    author: "Samuel",
    role: "Bright Mart · United States & Ethiopia",
    avatar: "S",
  },
];
