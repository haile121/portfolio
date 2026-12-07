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
  meta?: string;
}

export interface CreatorCaseStudy {
  num: string;
  title: string;
  role: string;
  period: string;
  strategy: string;
  metrics: { value: string; label: string }[];
  highlights: {
    prefix: string;
    links?: CreatorWorkLink[];
    suffix?: string;
  }[];
  channels: CreatorWorkLink[];
  tags: string[];
}

export const creatorCaseStudies: CreatorCaseStudy[] = [
  {
    num: "01",
    title: "Victory Tutor",
    role: "Social Media & Content Strategy Lead",
    period: "2022 – Present",
    strategy:
      "Led multi-channel content operations, educational copywriting, and community engagement across TikTok and Telegram using structured hook-body-CTA frameworks and mindset-focused storytelling for students.",
    metrics: [
      { value: "2,000+", label: "Paid course enrollments" },
      { value: "2M+", label: "Cumulative views" },
      { value: "105.8K+", label: "Top TikTok views" },
      { value: "4,400+", label: "Telegram post views" },
    ],
    highlights: [
      {
        prefix:
          "Generated 2,000+ paid student course enrollments (direct leads and conversions) driven by viral TikTok campaigns, including top videos reaching ",
        links: [
          { label: "105.8K+ views", href: "https://vt.tiktok.com/ZSsTy6yRu/" },
          { label: "54.8K+ views", href: "https://vt.tiktok.com/ZSsTyDWtv/" },
        ],
        suffix: ", contributing to 2M+ cumulative views.",
      },
      {
        prefix:
          "Authored motivational and academic mindset posts on the official Telegram channel (",
        links: [
          { label: "Post #1549", href: "https://t.me/VictoryTutor_7/1549" },
          { label: "Post #1555", href: "https://t.me/VictoryTutor_7/1555" },
        ],
        suffix:
          ") consistently achieving 4,000–4,400+ organic views and 40–45+ positive reactions per post, driving course funnel retention.",
      },
    ],
    channels: [
      { label: "TikTok @victorytutorial", href: "https://www.tiktok.com/@victorytutorial" },
      { label: "Telegram @VictoryTutor_7", href: "https://t.me/VictoryTutor_7" },
    ],
    tags: ["Hook-Body-CTA", "TikTok Growth", "Telegram Funnel", "EdTech Copy"],
  },
  {
    num: "02",
    title: "Bright Mart",
    role: "Social Media Marketer & Content Strategist",
    period: "2026",
    strategy:
      "Developed product-focused content calendars and conversion-oriented promotional copy to increase brand visibility and customer inquiries.",
    metrics: [
      { value: "121.8K+", label: "Breakout post views" },
      { value: "85.2K+", label: "Top product post" },
    ],
    highlights: [
      {
        prefix:
          "Drove sustained organic account growth and brand visibility with breakout product posts hitting ",
        links: [
          { label: "121.8K+ views", href: "https://vt.tiktok.com/ZSsTUfEQy/" },
          { label: "85.2K+ views", href: "https://vt.tiktok.com/ZSsTUD6C1/" },
        ],
        suffix: ".",
      },
    ],
    channels: [
      { label: "TikTok @brightmart_et", href: "https://www.tiktok.com/@brightmart_et" },
    ],
    tags: ["Content Calendars", "Product Marketing", "Conversion Copy", "TikTok"],
  },
  {
    num: "03",
    title: "Penmax",
    role: "Content Writer & Visual Post Designer",
    period: "Apr – May 2025",
    strategy:
      "Directed daily copywriting, visual post design, and audience retention campaigns across the official Telegram channel.",
    metrics: [
      { value: "+100%", label: "Subscriber growth" },
      { value: "3K → 6K+", label: "Channel members" },
    ],
    highlights: [
      {
        prefix:
          "Doubled channel subscribers by 100%, scaling the community from 3,000 to 6,000+ members during tenure.",
      },
    ],
    channels: [
      { label: "Telegram @PennMax25", href: "https://t.me/PennMax25" },
    ],
    tags: ["Daily Copywriting", "Visual Post Design", "Retention", "Telegram"],
  },
  {
    num: "04",
    title: "Agency & Multi-Brand Copywriting",
    role: "Muse Promotion Team & Client Accounts",
    period: "2025 – 2026",
    strategy:
      "Served as a specialized copywriter and content strategist within promotional agency teams, crafting niche-specific scripts, promotional captions, and brand-aligned messaging across beauty, wellness, lifestyle, and home-service verticals.",
    metrics: [
      { value: "10+", label: "Brand accounts" },
      { value: "~70K", label: "Top page followers" },
    ],
    highlights: [
      {
        prefix:
          "Delivered high-retention copy and campaign concepts that fueled organic reach, audience growth, and customer engagement across 10+ commercial and personal brand accounts (including lifestyle pages reaching ~70K followers in one channel).",
      },
    ],
    channels: [
      {
        label: "Lifestyle (~70K)",
        href: "https://www.tiktok.com/@liduuuuuuuuuuuuuuuu",
      },
      {
        label: "Shalom Day Spa",
        href: "https://www.tiktok.com/@shalom_day_spa",
      },
      {
        label: "Bella Day Spa",
        href: "https://www.tiktok.com/@.bella.day.spa",
      },
      {
        label: "Nej Beauty",
        href: "https://www.tiktok.com/@nej_beauty",
      },
      {
        label: "Be Wubet Cleaning",
        href: "https://www.tiktok.com/@be_wubet_cleaningservice",
      },
    ],
    tags: ["Agency Copywriting", "Short-Form Scripts", "Beauty & Lifestyle", "Multi-Brand"],
  },
];

export const creatorProjects = [
  {
    num: "01",
    name: "Victory Tutor — Social Media & Content Strategy Lead",
    desc: "Led multi-channel TikTok & Telegram operations (2022–Present) using hook-body-CTA frameworks. Generated 2,000+ paid student enrollments, 105.8K+ & 54.8K+ viral TikTok views (2M+ cumulative), and 4,000–4,400+ organic views per Telegram post.",
    tags: ["TikTok", "Telegram", "2,000+ Enrollments", "2M+ Views", "Hook-Body-CTA"],
    href: "https://www.tiktok.com/@victorytutorial",
  },
  {
    num: "02",
    name: "Bright Mart — Social Media Marketer & Strategist",
    desc: "Developed product-focused content calendars and conversion-oriented promotional copy, driving sustained organic growth with breakout TikTok product posts hitting 121.8K+ and 85.2K+ views.",
    tags: ["TikTok", "121.8K+ Views", "Content Calendars", "Conversion Copy"],
    href: "https://www.tiktok.com/@brightmart_et",
  },
  {
    num: "03",
    name: "Penmax — Content Writer & Visual Post Designer",
    desc: "Directed daily copywriting, visual post design, and audience retention campaigns on Telegram (Apr–May 2025), doubling subscribers by 100% from 3,000 to 6,000+ members.",
    tags: ["Telegram", "+100% Growth", "6,000+ Members", "Post Design"],
    href: "https://t.me/PennMax25",
  },
  {
    num: "04",
    name: "Agency & Multi-Brand Copywriting (Muse Promotion)",
    desc: "Crafted niche-specific scripts, promotional captions, and brand messaging across 10+ beauty, wellness, lifestyle, and home-service accounts—including a ~70K-follower lifestyle page, Shalom Day Spa, Bella Day Spa, Nej Beauty, and Be Wubet.",
    tags: ["10+ Accounts", "~70K Followers", "Agency Copy", "Short-Form Scripts"],
    href: "https://www.tiktok.com/@liduuuuuuuuuuuuuuuu",
  },
];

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
