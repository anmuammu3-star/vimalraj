export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'Digital Marketing' | 'Website Development' | 'Branding';
  features: string[];
  starting_price: string;
}

export interface Industry {
  id: string;
  name: string;
  description: string;
  icon: string;
  image: string;
  services_offered: string[];
}

export interface PortfolioProject {
  id: string;
  slug: string;
  client_name: string;
  title: string;
  industry: string;
  description: string;
  banner_image: string;
  services_used: string[];
  duration: string;
  technology: string[];
  results: { metric: string; value: string }[];
  before_image: string;
  after_image: string;
  gallery: string[];
}

export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  client_name: string;
  industry: string;
  client_background: string;
  challenge: string;
  research: string;
  strategy: string;
  execution: string;
  seo_work: string;
  paid_ads: string;
  social_strategy: string;
  analytics: string;
  results: string[];
  client_review: {
    name: string;
    role: string;
    review: string;
    image: string;
  };
  cover_image: string;
  duration?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  company: string;
  role: string;
  image: string;
  rating: number;
  review: string;
  success_story: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  suitable_for: string;
  features: { name: string; included: boolean }[];
  highlighted: boolean;
  cta_label: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  socials: {
    linkedin?: string;
    twitter?: string;
    instagram?: string;
  };
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  cover_image: string;
  author_name: string;
  author_image: string;
  reading_time: number;
  tags: string[];
  created_at: string;
}

export const services: Service[] = [
  {
    id: 'seo',
    title: 'Search Engine Optimization',
    description:
      'Data-driven SEO strategies that propel your website to the top of Google search results. We combine technical SEO audits, on-page optimization, and authoritative link-building to drive sustainable organic traffic growth. Our process includes comprehensive keyword research, competitor analysis, content gap identification, and continuous performance monitoring to ensure your business captures high-intent traffic that converts.',
    icon: 'Search',
    category: 'Digital Marketing',
    features: [
      'In-depth keyword research & competitor analysis',
      'Technical SEO audit & Core Web Vitals optimization',
      'On-page SEO including meta tags, headers & structured data',
      'Content strategy & blog optimization',
      'Local SEO with Google Business Profile management',
      'White-hat link building & digital PR',
      'Monthly performance reports & insights',
    ],
    starting_price: '₹12,000/month',
  },
  {
    id: 'local-seo',
    title: 'Local SEO',
    description:
      'Dominate local search results and attract customers in your neighborhood. We optimize your Google Business Profile, manage local citations, build local links, and ensure consistent NAP across all directories. Perfect for businesses that serve specific geographic areas like restaurants, clinics, salons, and retail stores.',
    icon: 'MapPin',
    category: 'Digital Marketing',
    features: [
      'Google Business Profile optimization & management',
      'Local citation building & NAP consistency',
      'Local keyword targeting & geo-specific content',
      'Review management & reputation monitoring',
      'Local link building & community partnerships',
      'Google Maps ranking improvement',
      'Hyperlocal ad campaigns',
    ],
    starting_price: '₹8,000/month',
  },
  {
    id: 'google-ads',
    title: 'Google Ads Management',
    description:
      'Maximize your ROI with expertly managed Google Ads campaigns. From Search and Display to Shopping and YouTube, we build, launch, and optimize campaigns that target the right audience at the right time. Our approach focuses on conversion tracking, A/B testing, negative keyword refinement, and bid optimization to reduce your cost per acquisition while scaling profitable campaigns.',
    icon: 'MousePointerClick',
    category: 'Digital Marketing',
    features: [
      'Comprehensive keyword & audience research',
      'Search, Display, Shopping & YouTube campaign setup',
      'Conversion tracking & Google Tag Manager setup',
      'A/B ad copy & landing page testing',
      'Negative keyword management & bid optimization',
      'Remarketing campaign strategy',
      'Weekly performance reviews & monthly reporting',
    ],
    starting_price: '₹15,000/month',
  },
  {
    id: 'meta-ads',
    title: 'Meta Ads (Facebook & Instagram)',
    description:
      'Create high-converting Facebook and Instagram ad campaigns that drive sales, leads, and brand awareness. We leverage advanced audience targeting, creative strategy, and funnel optimization to deliver measurable results. From prospecting to retargeting, our campaigns are built on data-driven decisions with continuous A/B testing and creative refresh cycles.',
    icon: 'Facebook',
    category: 'Digital Marketing',
    features: [
      'Audience research & custom audience creation',
      'Lookalike audience modeling',
      'Ad creative strategy & copywriting',
      'Carousel, video & dynamic product ads',
      'A/B testing of audiences, creatives & placements',
      'Funnel strategy: prospecting → retargeting → conversion',
      'Detailed analytics & ROAS reporting',
    ],
    starting_price: '₹15,000/month',
  },
  {
    id: 'instagram-marketing',
    title: 'Instagram Marketing',
    description:
      'Build a visually compelling Instagram presence that grows your community and drives business results. We handle content strategy, Reels production, story engagement, influencer collaborations, and paid promotions. Our goal is to transform your Instagram profile into a powerful sales and branding channel that resonates with your target audience.',
    icon: 'Camera',
    category: 'Digital Marketing',
    features: [
      'Instagram content strategy & calendar planning',
      'Reel creation & short-form video production',
      'Story engagement & interactive sticker campaigns',
      'Influencer outreach & collaboration management',
      'Hashtag research & optimization',
      'Instagram Shopping setup & product tagging',
      'Growth analytics & audience insights',
    ],
    starting_price: '₹10,000/month',
  },
  {
    id: 'facebook-marketing',
    title: 'Facebook Marketing',
    description:
      'Leverage the world\'s largest social platform to build brand loyalty and generate leads. Our Facebook marketing services include page management, community engagement, organic content strategy, and paid advertising. We help businesses create meaningful connections with their audience through compelling storytelling and data-backed content strategies.',
    icon: 'MessageCircle',
    category: 'Digital Marketing',
    features: [
      'Facebook page optimization & branding',
      'Community management & audience engagement',
      'Organic content creation & scheduling',
      'Facebook Groups strategy & management',
      'Event promotion & live session management',
      'Messenger chatbot setup for lead generation',
      'Page insights & performance analytics',
    ],
    starting_price: '₹8,000/month',
  },
  {
    id: 'youtube-marketing',
    title: 'YouTube Marketing',
    description:
      'Tap into the power of video marketing with end-to-end YouTube channel management. From keyword-optimized video SEO to channel art, content strategy, and paid promotions, we help you build a subscriber base that drives traffic and conversions. Video content is the highest-converting format, and we ensure your channel is optimized for discoverability.',
    icon: 'Video',
    category: 'Digital Marketing',
    features: [
      'Channel audit, optimization & branding',
      'Video SEO: titles, descriptions, tags & thumbnails',
      'Content strategy & scripting assistance',
      'YouTube Shorts strategy',
      'YouTube Ads & bumper campaigns',
      'Analytics tracking & growth reporting',
      'Community engagement & comment management',
    ],
    starting_price: '₹12,000/month',
  },
  {
    id: 'linkedin-marketing',
    title: 'LinkedIn Marketing',
    description:
      'Establish thought leadership and generate B2B leads through strategic LinkedIn marketing. We optimize company pages, create professional content, run LinkedIn Ads, and help executives build personal brands that attract opportunities. LinkedIn is the premier platform for professional networking, and we help you leverage it for business growth.',
    icon: 'Linkedin',
    category: 'Digital Marketing',
    features: [
      'LinkedIn company page optimization',
      'Thought leadership content creation',
      'LinkedIn Ads: Sponsored Content, InMail & Text Ads',
      'Lead generation forms & CRM integration',
      'Personal branding for executives',
      'LinkedIn Sales Navigator strategy',
      'Engagement analytics & lead tracking',
    ],
    starting_price: '₹12,000/month',
  },
  {
    id: 'email-marketing',
    title: 'Email Marketing',
    description:
      'Nurture leads and drive repeat business with strategic email marketing campaigns. We design automated workflows, craft compelling newsletters, and build segmented lists that deliver the right message to the right person at the right time. Email remains one of the highest-ROI marketing channels when done correctly.',
    icon: 'Mail',
    category: 'Digital Marketing',
    features: [
      'Email list segmentation & hygiene',
      'Welcome sequences & drip campaign setup',
      'Newsletter design & copywriting',
      'Abandoned cart & re-engagement workflows',
      'A/B subject line & content testing',
      'CRM integration (HubSpot, Zoho, etc.)',
      'Open rate, CTR & conversion reporting',
    ],
    starting_price: '₹7,000/month',
  },
  {
    id: 'whatsapp-marketing',
    title: 'WhatsApp Marketing',
    description:
      'Connect with your customers on India\'s most-used messaging platform. Our WhatsApp marketing services include broadcast campaigns, chatbot automation, order updates, and personalized customer support. With 98% open rates, WhatsApp is the most direct way to reach your audience and drive engagement.',
    icon: 'MessageSquare',
    category: 'Digital Marketing',
    features: [
      'WhatsApp Business API setup & integration',
      'Broadcast campaign management',
      'Chatbot automation for lead qualification',
      'Order updates & delivery notifications',
      'Personalized offers & abandoned cart recovery',
      'Click-to-WhatsApp ad integration',
      'Analytics & response time tracking',
    ],
    starting_price: '₹6,000/month',
  },
  {
    id: 'content-marketing',
    title: 'Content Marketing',
    description:
      'Fuel your digital presence with high-quality, SEO-optimized content that educates, engages, and converts. We create blog posts, whitepapers, infographics, videos, and social media content that positions your brand as an authority in your industry. Our content marketing strategies are built around your buyer\'s journey and SEO goals.',
    icon: 'FileText',
    category: 'Digital Marketing',
    features: [
      'Content strategy development & editorial calendar',
      'SEO-optimized blog writing & publishing',
      'Infographic & visual content creation',
      'E-book & whitepaper production',
      'Guest posting & content syndication',
      'Content repurposing across channels',
      'Content performance tracking & optimization',
    ],
    starting_price: '₹10,000/month',
  },
  {
    id: 'business-website',
    title: 'Business Website',
    description:
      'A professional, mobile-responsive business website that establishes your online credibility and drives inquiries. We design clean, fast-loading websites with clear calls-to-action, contact forms, and service showcases tailored to your industry. Your website is your digital storefront — we make sure it leaves a lasting impression.',
    icon: 'Briefcase',
    category: 'Website Development',
    features: [
      'Custom responsive design (mobile-first)',
      '5-10 pages including Home, About, Services, Contact',
      'Contact form with email integration',
      'Google Maps integration',
      'SEO-optimized structure & meta tags',
      'Social media integration',
      'Fast loading speed & Core Web Vitals optimization',
    ],
    starting_price: '₹25,000',
  },
  {
    id: 'corporate-website',
    title: 'Corporate Website',
    description:
      'A sophisticated corporate website that reflects your brand\'s professionalism and scale. Designed for established businesses, our corporate websites feature advanced functionalities like team portals, investor relations pages, career sections, and multi-language support. We create digital presences that inspire trust among stakeholders.',
    icon: 'Building2',
    category: 'Website Development',
    features: [
      'Custom corporate design with brand guidelines',
      '10-20 pages with advanced page builder',
      'Team directory & individual profiles',
      'Career portal with job listing integration',
      'Investor relations & media kit sections',
      'Multi-language support',
      'CMS integration for easy content updates',
    ],
    starting_price: '₹60,000',
  },
  {
    id: 'portfolio-website',
    title: 'Portfolio Website',
    description:
      'A stunning portfolio website that showcases your creative work and attracts high-quality clients. Ideal for photographers, designers, artists, architects, and creative professionals. We build visually immersive experiences with masonry galleries, lightbox previews, and smooth animations that let your work speak for itself.',
    icon: 'Image',
    category: 'Website Development',
    features: [
      'Visually immersive design with custom animations',
      'Masonry gallery with lightbox preview',
      'Project showcase pages with case study format',
      'Client testimonial integration',
      'Contact & inquiry form',
      'Social media & Behance/Dribbble integration',
      'SEO optimization for creative professionals',
    ],
    starting_price: '₹20,000',
  },
  {
    id: 'landing-page',
    title: 'Landing Page Design',
    description:
      'High-converting landing pages designed for specific campaigns, product launches, or lead generation goals. We apply conversion-centered design principles, persuasive copywriting, and strategic CTAs to maximize your conversion rates. Every element — from headlines to button colors — is optimized for action.',
    icon: 'Layout',
    category: 'Website Development',
    features: [
      'Single-page focused design with clear CTA',
      'AIDA framework copywriting',
      'Lead capture form with validation',
      'Countdown timers & urgency elements',
      'Trust badges, testimonials & social proof',
      'A/B testing variant creation',
      'Integration with CRM & email marketing tools',
    ],
    starting_price: '₹12,000',
  },
  {
    id: 'ecommerce-website',
    title: 'E-commerce Website',
    description:
      'A fully functional online store that makes shopping seamless for your customers and management effortless for you. We build e-commerce solutions on Shopify, WooCommerce, and custom platforms with secure payment gateways, inventory management, and mobile-optimized shopping experiences.',
    icon: 'ShoppingCart',
    category: 'Website Development',
    features: [
      'Product catalog with categories & filters',
      'Secure payment gateway integration (Razorpay, Stripe)',
      'Shopping cart & checkout optimization',
      'Inventory & order management system',
      'Customer account & wishlist functionality',
      'Mobile-responsive design with fast loading',
      'SEO optimization for product pages',
    ],
    starting_price: '₹40,000',
  },
  {
    id: 'web-application',
    title: 'Web Application',
    description:
      'Custom web applications built with modern frameworks to solve your unique business challenges. From customer portals and booking systems to CRM dashboards and SaaS platforms, we develop scalable, secure, and performant web applications tailored to your workflow requirements.',
    icon: 'Monitor',
    category: 'Website Development',
    features: [
      'Custom architecture & technology stack',
      'User authentication & role-based access',
      'Database design & API development',
      'Real-time features with WebSockets',
      'Admin dashboard with analytics',
      'Third-party integrations',
      'Scalable cloud deployment (AWS/Vercel)',
    ],
    starting_price: '₹80,000',
  },
  {
    id: 'website-maintenance',
    title: 'Website Maintenance',
    description:
      'Keep your website secure, fast, and up-to-date with our comprehensive maintenance plans. We handle regular backups, security updates, performance optimization, content updates, and technical monitoring so you can focus on running your business without worrying about your website.',
    icon: 'Wrench',
    category: 'Website Development',
    features: [
      'Weekly backups & disaster recovery',
      'CMS & plugin updates',
      'Security scanning & malware removal',
      'Performance monitoring & speed optimization',
      'Content updates & page additions',
      'Broken link checking & fix',
      'Monthly technical reports',
    ],
    starting_price: '₹5,000/month',
  },
  {
    id: 'logo-design',
    title: 'Logo Design',
    description:
      'Memorable logo designs that capture your brand\'s essence and leave a lasting impression. Our design process includes moodboarding, concept sketching, digital rendering, and multiple revision rounds to ensure the final logo perfectly represents your business values and vision.',
    icon: 'Palette',
    category: 'Branding',
    features: [
      'Brand discovery & competitor analysis',
      '3-5 initial logo concept designs',
      'Unlimited revisions until finalization',
      'Multiple format deliverables (AI, PNG, SVG, EPS)',
      'Color variations (full color, monochrome, inverted)',
      'Typography & font selection guidance',
      'Brand usage guidelines document',
    ],
    starting_price: '₹10,000',
  },
  {
    id: 'brand-identity',
    title: 'Brand Identity Design',
    description:
      'A complete brand identity system that ensures consistency across all touchpoints. We design logos, color palettes, typography systems, stationery, packaging, signage, and digital assets that work together to create a cohesive and recognizable brand presence.',
    icon: 'Sparkles',
    category: 'Branding',
    features: [
      'Logo design & variations',
      'Color palette & typography system',
      'Business card, letterhead & envelope design',
      'Brand guidelines & style guide documentation',
      'Social media kit (profile pics, covers, templates)',
      'Packaging design (where applicable)',
      'Brand collateral templates (presentations, invoices)',
    ],
    starting_price: '₹25,000',
  },
  {
    id: 'graphic-design',
    title: 'Graphic Design',
    description:
      'Eye-catching graphic design for all your marketing materials. From brochures and flyers to banners and presentations, we create visual assets that communicate your message effectively and reinforce your brand identity across print and digital mediums.',
    icon: 'PenTool',
    category: 'Branding',
    features: [
      'Brochure, flyer & catalog design',
      'Social media post & story templates',
      'Presentation deck design',
      'Print ads & billboard design',
      'E-book & report layout design',
      'Infographic design',
      'All print-ready & web-optimized files',
    ],
    starting_price: '₹5,000',
  },
  {
    id: 'social-media-design',
    title: 'Social Media Design',
    description:
      'Consistent, scroll-stopping social media visuals that build brand recognition across platforms. We design post templates, story templates, cover images, and ad creatives that follow your brand guidelines while optimized for each platform\'s unique requirements and best practices.',
    icon: 'Share2',
    category: 'Branding',
    features: [
      'Custom social media post templates (10+ designs/month)',
      'Story & Reel cover templates',
      'Profile & cover photo optimization',
      'Ad creative design for Facebook, Instagram & LinkedIn',
      'Animated social media graphics',
      'Carousel post design',
      'Brand-compliant design system for social',
    ],
    starting_price: '₹8,000/month',
  },
  {
    id: 'motion-graphics',
    title: 'Motion Graphics',
    description:
      'Dynamic motion graphics that bring your brand stories to life. We create animated logos, explainer videos, promotional animations, and social media motion content that captures attention and communicates complex ideas in an engaging, memorable way.',
    icon: 'PlayCircle',
    category: 'Branding',
    features: [
      'Animated logo intros & outros',
      'Product explainer animations (60-90 seconds)',
      'Social media motion graphics & GIFs',
      'Typography animation for quotes & statistics',
      'Whiteboard animation videos',
      'Lottie animation files for web',
      'Music, voiceover & sound design integration',
    ],
    starting_price: '₹15,000',
  },
  {
    id: 'video-editing',
    title: 'Video Editing',
    description:
      'Professional video editing services for YouTube, social media, ads, and corporate films. We handle cutting, color grading, transitions, effects, captions, and audio clean-up to produce polished videos that engage viewers and drive action. From raw footage to finished masterpiece, we handle it all.',
    icon: 'Film',
    category: 'Branding',
    features: [
      'Full video cutting & trimming',
      'Color grading & correction',
      'Transitions, effects & motion graphics overlay',
      'Subtitle & caption addition',
      'Background music & audio clean-up',
      'Intro & outro animation',
      'Export in all required formats & resolutions',
    ],
    starting_price: '₹8,000',
  },
];

export const industries: Industry[] = [
  {
    id: 'hospitals',
    name: 'Hospitals & Healthcare',
    description:
      'Help patients find your hospital when they need it most. Our healthcare marketing strategies focus on local SEO, Google Business Profile optimization, patient reviews management, and targeted ad campaigns for specific medical specialties. We help hospitals build trust online and attract more patients across departments.',
    icon: 'HeartPulse',
    image: 'https://picsum.photos/seed/healthcare-industry/400/300',
    services_offered: ['Local SEO', 'Google Ads', 'Facebook Marketing', 'Content Marketing', 'Website Development', 'Reputation Management'],
  },
  {
    id: 'schools',
    name: 'Schools & Education',
    description:
      'Attract enrollments with a strong digital presence that showcases your school\'s facilities, faculty, and achievements. We help schools reach parents through targeted social media campaigns, SEO-optimized websites, virtual tour integrations, and admission funnel strategies that drive inquiries and conversions.',
    icon: 'BookOpen',
    image: 'https://picsum.photos/seed/school-industry/400/300',
    services_offered: ['SEO', 'Meta Ads', 'Instagram Marketing', 'Website Development', 'Brand Identity', 'Video Editing'],
  },
  {
    id: 'colleges',
    name: 'Colleges & Universities',
    description:
      'Stand out in the competitive higher education landscape with comprehensive digital marketing. From admission campaign optimization to virtual campus tours and student testimonials, we help colleges attract the right students across undergraduate and postgraduate programs through multi-channel strategies.',
    icon: 'GraduationCap',
    image: 'https://picsum.photos/seed/college-industry/400/300',
    services_offered: ['Google Ads', 'YouTube Marketing', 'LinkedIn Marketing', 'Email Marketing', 'Website Development', 'Content Marketing'],
  },
  {
    id: 'restaurants',
    name: 'Restaurants & Cafes',
    description:
      'Fill your tables with hungry customers discovering you online. Our restaurant marketing services include mouth-watering food photography, Google Business Profile optimization, Zomato/Swiggy integration, Instagram Reels, and geo-targeted ads that bring diners through your door.',
    icon: 'UtensilsCrossed',
    image: 'https://picsum.photos/seed/restaurant-industry/400/300',
    services_offered: ['Local SEO', 'Instagram Marketing', 'Facebook Marketing', 'Google Ads', 'Graphic Design', 'Website Development'],
  },
  {
    id: 'hotels',
    name: 'Hotels & Hospitality',
    description:
      'Drive direct bookings and reduce dependence on OTAs with a powerful digital marketing strategy. We help hotels showcase their rooms, amenities, and experiences through stunning visuals, targeted ads, SEO-optimized booking engines, and review management that builds traveler trust.',
    icon: 'Hotel',
    image: 'https://picsum.photos/seed/hotel-industry/400/300',
    services_offered: ['SEO', 'Google Ads', 'Instagram Marketing', 'Website Development', 'Email Marketing', 'Motion Graphics'],
  },
  {
    id: 'construction',
    name: 'Construction & Real Estate Development',
    description:
      'Showcase your projects and attract buyers with a strong digital presence. From property listing websites to 3D virtual tours and targeted real estate ads, we help developers and construction companies generate qualified leads and build trust with potential homebuyers and investors.',
    icon: 'HardHat',
    image: 'https://picsum.photos/seed/construction-industry/400/300',
    services_offered: ['Website Development', 'Google Ads', 'Facebook Marketing', 'Instagram Marketing', 'Brand Identity', 'Video Editing'],
  },
  {
    id: 'real-estate',
    name: 'Real Estate Agencies',
    description:
      'Help homebuyers and renters find their perfect property through your agency. Our real estate marketing services include property listing optimization, virtual tour creation, targeted buyer ads, email drip campaigns for leads, and branded websites that position your agency as the go-to broker in your market.',
    icon: 'Home',
    image: 'https://picsum.photos/seed/realestate-industry/400/300',
    services_offered: ['SEO', 'Google Ads', 'Instagram Marketing', 'Email Marketing', 'Website Development', 'Motion Graphics'],
  },
  {
    id: 'retail-shops',
    name: 'Retail Shops & Stores',
    description:
      'Bring foot traffic and online sales to your retail business. We create hyperlocal campaigns, Google Shopping ads, social media storefronts, and loyalty programs that keep customers coming back. Our retail marketing strategies bridge the gap between your physical store and digital presence.',
    icon: 'Store',
    image: 'https://picsum.photos/seed/retail-industry/400/300',
    services_offered: ['Local SEO', 'Google Ads', 'Meta Ads', 'WhatsApp Marketing', 'Graphic Design', 'E-commerce Website'],
  },
  {
    id: 'jewellery',
    name: 'Jewellery & Luxury Goods',
    description:
      'Showcase your exquisite collections with premium digital marketing. We create visually stunning campaigns that highlight craftsmanship and design, leveraging Instagram and Facebook\'s visual platforms, Google Shopping for product discovery, and SEO for bridal and occasion-based search queries.',
    icon: 'Gem',
    image: 'https://picsum.photos/seed/jewellery-industry/400/300',
    services_offered: ['Instagram Marketing', 'Facebook Marketing', 'Google Ads', 'Website Development', 'Video Editing', 'Brand Identity'],
  },
  {
    id: 'finance',
    name: 'Financial Services',
    description:
      'Build trust and attract clients in the competitive financial services sector. We help banks, NBFCs, insurance providers, and financial advisors establish credibility through thought leadership content, targeted LinkedIn campaigns, SEO for high-intent financial queries, and compliant ad strategies.',
    icon: 'TrendingUp',
    image: 'https://picsum.photos/seed/finance-industry/400/300',
    services_offered: ['SEO', 'Google Ads', 'LinkedIn Marketing', 'Content Marketing', 'Email Marketing', 'Corporate Website'],
  },
  {
    id: 'automobile',
    name: 'Automobile & Automotive',
    description:
      'Drive sales with digital marketing that puts your vehicles in the spotlight. We create immersive showroom experiences online, run targeted ads for test drive bookings, optimize for "near me" searches, and produce video content that showcases vehicle features and performance.',
    icon: 'Car',
    image: 'https://picsum.photos/seed/automobile-industry/400/300',
    services_offered: ['Google Ads', 'YouTube Marketing', 'Instagram Marketing', 'Facebook Marketing', 'Website Development', 'Video Editing'],
  },
  {
    id: 'startups',
    name: 'Startups',
    description:
      'Accelerate your startup\'s growth with lean, scalable marketing strategies. We help early-stage startups build brand awareness, acquire their first customers, and establish product-market fit through growth hacking, performance marketing, and compelling brand stories that resonate with investors and users alike.',
    icon: 'Rocket',
    image: 'https://picsum.photos/seed/startup-industry/400/300',
    services_offered: ['Brand Identity', 'SEO', 'Google Ads', 'Content Marketing', 'Web Application', 'Social Media Design'],
  },
  {
    id: 'it-companies',
    name: 'IT Companies & SaaS',
    description:
      'Generate qualified B2B leads and establish thought leadership in the tech space. We help IT companies and SaaS businesses with content marketing, LinkedIn outreach, targeted PPC campaigns, product demo optimization, and developer-focused community building strategies.',
    icon: 'Cpu',
    image: 'https://picsum.photos/seed/tech-industry/400/300',
    services_offered: ['SEO', 'LinkedIn Marketing', 'Google Ads', 'Content Marketing', 'Web Application', 'Brand Identity'],
  },
  {
    id: 'freelancers',
    name: 'Freelancers & Solopreneurs',
    description:
      'Build your personal brand and attract high-paying clients with a professional digital presence. We help freelancers create portfolio websites, optimize their LinkedIn profiles, develop content strategies that showcase expertise, and run targeted outreach campaigns to land their ideal clients.',
    icon: 'UserCheck',
    image: 'https://picsum.photos/seed/freelancer-industry/400/300',
    services_offered: ['Portfolio Website', 'Brand Identity', 'LinkedIn Marketing', 'Instagram Marketing', 'Graphic Design', 'Content Marketing'],
  },
];

export const portfolioProjects: PortfolioProject[] = [
  {
    id: 'project-1',
    slug: 'vibgyor-hospitals-digital-transformation',
    client_name: 'Vibgyor Hospitals',
    title: 'Digital Transformation for a Multi-Specialty Hospital',
    industry: 'Hospitals & Healthcare',
    description:
      'Vibgyor Hospitals, a 150-bed multi-specialty hospital in Pune, wanted to increase patient inquiries and build trust among local residents. We executed a comprehensive digital marketing strategy including local SEO, Google Ads for high-intent medical queries, a new patient-friendly website, and a reputation management system that showcased patient success stories.',
    banner_image: 'https://picsum.photos/seed/vibgyor-banner/800/600',
    services_used: ['SEO', 'Local SEO', 'Google Ads', 'Website Development', 'Content Marketing'],
    duration: '6 months',
    technology: ['Next.js', 'Tailwind CSS', 'Google Tag Manager', 'Google Analytics 4', 'WordPress'],
    results: [
      { metric: 'Increase in organic traffic', value: '340%' },
      { metric: 'New patient inquiries', value: '1,200+/month' },
      { metric: 'Google Business Profile views', value: '28,000/month' },
      { metric: 'Reduction in cost per lead', value: '45%' },
    ],
    before_image: 'https://picsum.photos/seed/vibgyor-before/800/600',
    after_image: 'https://picsum.photos/seed/vibgyor-after/800/600',
    gallery: [
      'https://picsum.photos/seed/vibgyor-g1/800/600',
      'https://picsum.photos/seed/vibgyor-g2/800/600',
      'https://picsum.photos/seed/vibgyor-g3/800/600',
    ],
  },
  {
    id: 'project-2',
    slug: 'spice-kitchen-restaurant-brand-launch',
    client_name: 'Spice Kitchen',
    title: 'Restaurant Brand Launch & Online Ordering Boom',
    industry: 'Restaurants & Cafes',
    description:
      'Spice Kitchen, a new fine-dining Indian restaurant in Bangalore, needed to create buzz before opening and establish a steady stream of customers post-launch. We crafted a pre-launch Instagram campaign, Google Ads for "best Indian restaurant near me" searches, a visually stunning website with online ordering, and a Zomato/Swiggy optimization strategy.',
    banner_image: 'https://picsum.photos/seed/spicekitchen-banner/800/600',
    services_used: ['Instagram Marketing', 'Google Ads', 'Local SEO', 'Website Development', 'Graphic Design'],
    duration: '4 months',
    technology: ['Shopify', 'React', 'Google Maps API', 'Zomato API', 'Instagram API'],
    results: [
      { metric: 'Pre-launch waitlist signups', value: '3,500+' },
      { metric: 'Monthly online orders', value: '2,800+' },
      { metric: 'Instagram followers (first 90 days)', value: '12,000+' },
      { metric: 'Google Maps ranking', value: 'Top 3 for local keywords' },
    ],
    before_image: 'https://picsum.photos/seed/spicekitchen-before/800/600',
    after_image: 'https://picsum.photos/seed/spicekitchen-after/800/600',
    gallery: [
      'https://picsum.photos/seed/spicekitchen-g1/800/600',
      'https://picsum.photos/seed/spicekitchen-g2/800/600',
      'https://picsum.photos/seed/spicekitchen-g3/800/600',
    ],
  },
  {
    id: 'project-3',
    slug: 'sharma-realty-property-portal',
    client_name: 'Sharma Realty',
    title: 'Premium Real Estate Portal with VR Tours',
    industry: 'Real Estate Agencies',
    description:
      'Sharma Realty, a leading real estate agency in Jaipur, wanted to digitize their property listing process and reduce dependency on third-party portals. We built a custom property listing website with 3D virtual tours, mortgage calculators, neighborhood guides, and an AI-powered property recommendation engine that matched buyers with their ideal homes.',
    banner_image: 'https://picsum.photos/seed/sharmarealty-banner/800/600',
    services_used: ['Website Development', 'SEO', 'Google Ads', 'Instagram Marketing', 'Email Marketing'],
    duration: '8 months',
    technology: ['Next.js', 'Node.js', 'PostgreSQL', 'Three.js (3D Tours)', 'Google Maps API', 'Redis'],
    results: [
      { metric: 'Direct property inquiries', value: '850+/month' },
      { metric: 'Website visitors', value: '45,000+/month' },
      { metric: 'Reduction in portal dependency', value: '65%' },
      { metric: 'Lead conversion rate', value: '12.5%' },
    ],
    before_image: 'https://picsum.photos/seed/sharmarealty-before/800/600',
    after_image: 'https://picsum.photos/seed/sharmarealty-after/800/600',
    gallery: [
      'https://picsum.photos/seed/sharmarealty-g1/800/600',
      'https://picsum.photos/seed/sharmarealty-g2/800/600',
      'https://picsum.photos/seed/sharmarealty-g3/800/600',
    ],
  },
  {
    id: 'project-4',
    slug: 'meenakshi-jewellers-ecommerce-store',
    client_name: 'Meenakshi Jewellers',
    title: 'E-commerce Store for a Heritage Jewellery Brand',
    industry: 'Jewellery & Luxury Goods',
    description:
      'Meenakshi Jewellers, a 40-year-old jewellery brand from Chennai, wanted to expand online without diluting their premium brand image. We designed an elegant e-commerce store with high-resolution product zoom, virtual try-on for rings and necklaces, bridal collection galleries, and a WhatsApp-first customer support system that made luxury shopping accessible online.',
    banner_image: 'https://picsum.photos/seed/meenakshi-banner/800/600',
    services_used: ['E-commerce Website', 'Instagram Marketing', 'Facebook Marketing', 'Google Ads', 'Brand Identity'],
    duration: '5 months',
    technology: ['Shopify Plus', 'Liquid', 'Algolia Search', 'Razorpay', 'Twilio WhatsApp API'],
    results: [
      { metric: 'Monthly online revenue', value: '₹85 Lakhs' },
      { metric: 'Average order value', value: '₹42,000' },
      { metric: 'Instagram engagement rate', value: '6.8%' },
      { metric: 'Returning customer rate', value: '38%' },
    ],
    before_image: 'https://picsum.photos/seed/meenakshi-before/800/600',
    after_image: 'https://picsum.photos/seed/meenakshi-after/800/600',
    gallery: [
      'https://picsum.photos/seed/meenakshi-g1/800/600',
      'https://picsum.photos/seed/meenakshi-g2/800/600',
      'https://picsum.photos/seed/meenakshi-g3/800/600',
    ],
  },
  {
    id: 'project-5',
    slug: 'eduvator-learning-management-system',
    client_name: 'EduVator Learning',
    title: 'Custom LMS Platform for Test Prep Startup',
    industry: 'Colleges & Universities',
    description:
      'EduVator Learning, a Mumbai-based test preparation startup, needed a custom platform to deliver live classes, mock tests, and study material to students preparing for competitive exams. We built a full-featured Learning Management System with video streaming, real-time doubt resolution, AI-powered performance analytics, and a mobile-responsive interface.',
    banner_image: 'https://picsum.photos/seed/eduvator-banner/800/600',
    services_used: ['Web Application', 'Brand Identity', 'Content Marketing', 'Google Ads'],
    duration: '7 months',
    technology: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'WebRTC', 'AWS S3', 'Cloudflare'],
    results: [
      { metric: 'Registered students', value: '12,000+' },
      { metric: 'Average daily active users', value: '4,500+' },
      { metric: 'Student satisfaction score', value: '4.7/5' },
      { metric: 'Exam pass rate improvement', value: '28%' },
    ],
    before_image: 'https://picsum.photos/seed/eduvator-before/800/600',
    after_image: 'https://picsum.photos/seed/eduvator-after/800/600',
    gallery: [
      'https://picsum.photos/seed/eduvator-g1/800/600',
      'https://picsum.photos/seed/eduvator-g2/800/600',
      'https://picsum.photos/seed/eduvator-g3/800/600',
    ],
  },
  {
    id: 'project-6',
    slug: 'greenleaf-organic-brand-identity',
    client_name: 'GreenLeaf Organics',
    title: 'Complete Brand Identity for an Organic Food Brand',
    industry: 'Retail Shops & Stores',
    description:
      'GreenLeaf Organics, a startup selling organic groceries in Delhi NCR, needed a complete brand identity and digital presence from scratch. We designed their logo, packaging, social media templates, and a Shopify store that communicated their farm-to-table philosophy. The brand identity focused on earthy tones, botanical illustrations, and transparent sourcing stories.',
    banner_image: 'https://picsum.photos/seed/greenleaf-banner/800/600',
    services_used: ['Brand Identity', 'Logo Design', 'Graphic Design', 'E-commerce Website', 'Instagram Marketing'],
    duration: '3 months',
    technology: ['Shopify', 'Figma', 'Illustrator', 'After Effects'],
    results: [
      { metric: 'Brand awareness (Delhi NCR)', value: '62% within 6 months' },
      { metric: 'Instagram community', value: '18,500 followers' },
      { metric: 'Online store conversions', value: '8.2%' },
      { metric: 'Repeat purchase rate', value: '45%' },
    ],
    before_image: 'https://picsum.photos/seed/greenleaf-before/800/600',
    after_image: 'https://picsum.photos/seed/greenleaf-after/800/600',
    gallery: [
      'https://picsum.photos/seed/greenleaf-g1/800/600',
      'https://picsum.photos/seed/greenleaf-g2/800/600',
      'https://picsum.photos/seed/greenleaf-g3/800/600',
    ],
  },
];

export const caseStudies: CaseStudy[] = [
  {
    id: 'cs-1',
    slug: 'vibgyor-hospitals-seo-ads-transformation',
    title: 'How Vibgyor Hospitals Tripled Patient Inquiries with SEO & Google Ads',
    client_name: 'Vibgyor Hospitals',
    industry: 'Hospitals & Healthcare',
    client_background:
      'Vibgyor Hospitals is a 150-bed multi-specialty hospital located in Kharadi, Pune, offering departments including cardiology, orthopedics, neurology, gastroenterology, and pediatrics. Despite having excellent medical infrastructure and a team of renowned doctors, the hospital relied heavily on walk-in patients and referrals from local clinics. Their digital presence was minimal — an outdated static website with no SEO optimization and no paid advertising strategy. The hospital management wanted to reduce their dependency on referral channels and build a direct digital pipeline for patient inquiries.',
    challenge:
      'The hospital faced several interconnected challenges. First, their website was not optimized for search engines, meaning potential patients searching for "best cardiologist in Pune" or "orthopedic hospital near Kharadi" could not find them. Second, they had no Google Business Profile optimization, so they appeared poorly in local map results. Third, they had no system to capture and nurture inquiries — contact forms went to personal emails that were often missed. Fourth, the hospital had negative reviews on Google that were going unaddressed, damaging their online reputation. Lastly, the hospital\'s management was skeptical about digital marketing ROI and wanted clear, measurable results before committing to a long-term partnership.',
    research:
      'We conducted a comprehensive 3-week audit that included: analyzing 200+ high-intent medical keywords with keyword research tools, auditing the hospital\'s backlink profile and domain authority, reviewing 45+ competitor hospital websites and their digital strategies, surveying 100+ patients to understand how they searched for healthcare providers, analyzing the hospital\'s Google Business Profile insights and review patterns, and studying the patient journey from symptom search to appointment booking. The research revealed that 78% of patients in Pune started their healthcare journey with a Google search, 62% read at least 3 reviews before choosing a hospital, and the average patient visited 2.4 hospital websites before making a decision.',
    strategy:
      'Our strategy was built on three pillars. First, Local SEO dominance: optimize the Google Business Profile with accurate information, regular posts, Q&A management, and a systematic review-generation process. Create location-specific landing pages for each department targeting "near me" and Pune-specific keywords. Second, Content-driven authority: publish detailed condition-specific and treatment-specific articles, doctor interview videos, patient recovery stories, and health guides that established Vibgyor as a trusted medical resource. Third, Precision Google Ads: launch targeted Search campaigns for high-intent keywords across all major departments, with separate campaigns for emergency vs. planned care, and remarketing for users who visited the site but did not inquire.',
    execution:
      'Over 6 months, we executed a phased rollout. Phase 1 (Month 1-2): Website redesign with modern UI/UX, improved site speed, mobile responsiveness, and clear conversion paths including prominent contact buttons, WhatsApp integration, and a multi-step inquiry form. Phase 2 (Month 2-3): GBP optimization with 50+ high-quality photos, virtual tour, services listing, and weekly posts. We implemented a review management system that generated 15-20 positive reviews monthly. Phase 3 (Month 3-4): Content creation — we published 30 condition-specific articles, 12 doctor interview videos, and 8 patient success story articles. Phase 4 (Month 4-6): Google Ads launch with carefully structured campaigns, A/B tested ad copy, and conversion tracking via Google Tag Manager. Monthly budget of 1.2 Lakhs was allocated across departments based on performance.',
    seo_work:
      'Technical SEO included fixing 47 crawl errors, implementing schema markup (LocalBusiness, Physician, FAQ, Article), optimizing Core Web Vitals (LCP reduced from 4.2s to 1.8s), creating an XML sitemap, and fixing mobile usability issues. On-page SEO involved optimizing all 23 service pages with target keywords, meta descriptions, header tags, and internal linking. Off-page SEO included building 35 high-quality backlinks from medical directories, health blogs, and local business associations. Local SEO efforts resulted in appearing in the Google 3-Pack for 18 high-value keyword clusters.',
    paid_ads:
      'We launched 15 Google Search campaigns organized by department. Each campaign had 5-10 ad groups with tightly themed keywords. We used responsive search ads with 15 headlines and 4 descriptions per ad group. Negative keyword lists excluded job seekers, research students, and irrelevant medical queries. Bid adjustments were made based on device, location, hour of day, and audience demographics. Monthly impressions grew from 0 to 85,000+ with an average CTR of 4.8% and conversion rate of 6.2%. Cost per lead decreased from 480 in month 1 to 265 in month 6.',
    social_strategy:
      'While social media was a secondary channel for this healthcare client, we maintained an active Facebook and Instagram presence with educational content, health tips, doctor introductions, facility tours, and patient testimonials. We ran small-scale Facebook lead generation campaigns targeting users in a 15km radius with interests in healthcare, fitness, and wellness. These campaigns generated an additional 120-150 inquiries per month at a low cost per lead.',
    analytics:
      'We used Google Analytics 4, Google Search Console, Google Business Profile Insights, and a custom dashboard built with Google Data Studio. Key metrics tracked included: organic sessions, keyword rankings, GBP views and actions, phone call clicks, direction requests, website inquiry form submissions, ad impressions and clicks, cost per lead, lead-to-appointment conversion rate, and patient acquisition cost. Monthly review meetings with the hospital management reviewed these metrics against targets, and strategies were adjusted based on data insights.',
    results: [
      'Organic traffic increased by 340% from 2,100 to 9,300 monthly visitors',
      'Patient inquiries grew from 280 to 1,240 per month (342% increase)',
      'Google Business Profile views reached 28,000 per month with 1,800+ direction requests',
      'Cost per lead reduced by 45% from 480 to 265 over 6 months',
      'Website domain authority improved from 12 to 28',
      '28 keywords ranked in top 3 positions on Google, 52 in top 10',
      'Online reputation score improved from 3.2 to 4.5 stars with 190+ new reviews',
      'Patient acquisition cost decreased by 35% across all channels',
    ],
    client_review: {
      name: 'Dr. Sanjay Patil',
      role: 'Director, Vibgyor Hospitals',
      review:
        'When we started with Vimal, I was honestly skeptical about whether digital marketing would work for a hospital. But the results have been remarkable. Our patient inquiries have more than tripled, and the quality of leads has been excellent. The team took time to understand our medical specialties, our doctors\' expertise, and what makes Vibgyor unique. The monthly reporting is transparent — we see exactly where every rupee is spent and what results it delivers. I appreciate that they never pushed for budget increases without demonstrating ROI first. Six months in, digital has become our largest source of new patients, surpassing referrals. I highly recommend Vimal to any healthcare provider looking to build a strong digital presence.',
      image: 'https://ui-avatars.com/api/?name=Dr.+Sanjay+Patil&background=2563EB&color=fff&size=200',
    },
    cover_image: 'https://picsum.photos/seed/cs-vibgyor-cover/800/600',
  },
  {
    id: 'cs-2',
    slug: 'spice-kitchen-restaurant-instagram-launch',
    title: 'Spice Kitchen: 12,000 Instagram Followers Before Opening Day',
    client_name: 'Spice Kitchen',
    industry: 'Restaurants & Cafes',
    client_background:
      'Spice Kitchen was a new fine-dining Indian restaurant concept in Indiranagar, Bangalore, founded by chef-entrepreneur Arjun Mehta. The restaurant featured a modern take on traditional Indian cuisine with a focus on regional specialties from Kerala, Lucknow, and Punjab. With a seating capacity of 120 and an average ticket size of 1,800 per person, Spice Kitchen needed to attract a discerning clientele who appreciated gourmet dining. The restaurant was still 3 months from opening when Arjun approached us, wanting to build anticipation and ensure a full house on day one.',
    challenge:
      'The primary challenge was building buzz and a customer base before the restaurant even opened its doors. Spice Kitchen had no brand awareness, no existing customer base, and was entering a highly competitive Bangalore restaurant scene with dozens of established fine-dining options. The budget was constrained since most capital was invested in the physical restaurant setup. We needed to create a compelling brand story, generate waitlist signups, and build a community of food enthusiasts who would become repeat customers — all before the first dish was served.',
    research:
      'We conducted extensive market research including: analyzing the Instagram strategies of 30+ successful restaurants in Bangalore, surveying 500+ fine-dining restaurant patrons about what influences their dining decisions, studying Zomato and Google search trends for cuisine preferences, identifying key food bloggers and influencers with genuine engagement, analyzing peak dining times and reservation patterns at competitor restaurants, and researching trending food photography and video styles on Instagram and YouTube. Key insight: 73% of fine-dining diners discovered new restaurants through Instagram, and 68% decided to visit based on food photography and ambiance visuals.',
    strategy:
      'Our pre-launch strategy had four components. First, Brand story building: we created a compelling brand narrative around "Rediscovering India\'s Forgotten Recipes" and designed a visual identity with warm amber tones, copper accents, and artisanal textures. Second, Content teaser campaign: a 60-day Instagram content calendar with daily posts featuring mood shots of ingredients, chef preparation videos, table setting reveals, and "coming soon" countdown posts. Third, Influencer seeding program: identified 25 micro and macro food influencers in Bangalore, invited them for exclusive pre-opening tasting sessions, and incentivized organic content creation. Fourth, Waitlist and pre-booking system: a simple landing page with email and phone capture, offering exclusive discounts for early signups.',
    execution:
      'The execution spanned 4 months. Pre-launch phase (Month 1-2): We designed and launched the Instagram profile with 30 high-quality posts created from curated stock ingredients shots, custom graphics, and behind-the-scenes content from the kitchen setup. We ran Instagram Stories with polls, quizzes about regional cuisines, and countdown stickers. We collaborated with 15 food bloggers who created pre-opening feature content. The waitlist landing page was promoted through Instagram bio link and targeted ads. Launch phase (Month 3): On opening day, we had 1,200+ waitlist signups. We ran opening week Instagram and Facebook ads with a 50,000 budget targeting food enthusiasts in a 5km radius. Post-launch phase (Month 4): We shifted to ongoing content creation — daily food shots, customer experience videos, chef special features, and weekend event promotions.',
    seo_work:
      'For Spice Kitchen, SEO focused on local and discovery search. We optimized the Google Business Profile with 80+ photos, complete menu, services (dine-in, takeaway, delivery), and attribute tags. We built backlinks from Bangalore restaurant directories, food blogs, and event listings. On-page SEO for the website included menu schema markup, FAQ schema about cuisine and ingredients, and location-specific meta tags. Within 3 months, Spice Kitchen ranked in the top 5 for "fine dining Indiranagar," "best Indian restaurant Bangalore," and "romantic dinner Bangalore" keyword clusters.',
    paid_ads:
      'We ran a mix of Instagram Feed ads, Stories ads, and Explore ads with mouth-watering food videos shot by a professional food photographer. Campaigns were geo-targeted to a 5km radius around Indiranagar with interest targeting for food lovers, fine dining, and Indian cuisine enthusiasts. We used dynamic creative testing with 15+ combinations of visuals and copy. The opening week campaign generated 2.8M impressions at a CPM of 180, driving 4,500+ website visits and 350+ reservation bookings. Monthly ad spend stabilized at 60,000 with a ROAS of 8.5x based on average customer lifetime value.',
    social_strategy:
      'Instagram was the primary channel with a focus on Reels (short-form food videos), carousel posts (recipe stories, ingredient highlights), and Stories (daily specials, behind-the-scenes). We maintained a posting cadence of 1 Reel + 2 feed posts + 4-6 Stories daily. Content pillars included: Food Porn (plated dishes), Chef\'s Table (kitchen stories), Ingredient Stories (sourcing narratives), Customer Moments (user-generated content), and Culture (restaurant ambiance, music, art). Engagement rate averaged 6.2% with Reels reaching 50,000-200,000 views.',
    analytics:
      'We tracked Instagram insights (reach, engagement, follower growth, saves), Google Analytics 4 (website traffic, booking form submissions), Google Business Profile (views, searches, direction requests), Zomato/Swiggy analytics (profile views, order conversions), and custom reservation tracking. Monthly reports showed customer acquisition cost, channel attribution, repeat visit rate, and average spend per customer. The data showed Instagram drove 68% of new customer discovery, Google searches contributed 22%, and word-of-mouth was 10%.',
    results: [
      '12,000 Instagram followers before opening day (organic)',
      '1,200+ waitlist signups through pre-launch campaign',
      '90% capacity on opening weekend with 2-hour wait times',
      '8.5x ROAS on ongoing ad spend by month 4',
      '4.8-star Google rating with 120+ reviews in first 3 months',
      'Top 3 Google Maps ranking for "fine dining Indiranagar"',
      '35% repeat customer rate by month 3',
      'Featured in 8 food publications and blogs',
    ],
    client_review: {
      name: 'Arjun Mehta',
      role: 'Founder & Chef, Spice Kitchen',
      review:
        'Vimal didn\'t just market our restaurant — they helped us build a community before we even opened. The pre-launch campaign created genuine excitement and anticipation. On opening day, we had people lining up who had been following our Instagram journey for months. What impressed me most was their understanding of the food and hospitality space. They knew exactly what kind of content resonates with food lovers, which influencers actually drive real customers, and how to convert social media engagement into restaurant bookings. The team is creative, responsive, and genuinely invested in their clients\' success.',
      image: 'https://ui-avatars.com/api/?name=Arjun+Mehta&background=2563EB&color=fff&size=200',
    },
    cover_image: 'https://picsum.photos/seed/cs-spicekitchen-cover/800/600',
  },
  {
    id: 'cs-3',
    slug: 'sharma-realty-property-portal-leads',
    title: 'From Portal Dependency to Direct Leads: Sharma Realty\'s Digital Pivot',
    client_name: 'Sharma Realty',
    industry: 'Real Estate Agencies',
    client_background:
      'Sharma Realty, founded in 2012 by Rohan Sharma, is a full-service real estate agency based in Jaipur with a portfolio spanning residential apartments, villas, commercial spaces, and plotted developments across the city. With a team of 45 agents, they were one of Jaipur\'s top-performing agencies but faced a critical problem: over 70% of their leads came from third-party portals like 99acres, MagicBricks, and Housing.com. These platforms charged hefty listing fees, took a commission on closed deals, and owned the customer relationship. Rohan wanted to build a direct-to-customer channel that would give Sharma Realty control over the lead pipeline, reduce costs, and build a brand that customers would remember.',
    challenge:
      'The real estate market in Jaipur was heating up with new projects launching monthly. Sharma Realty\'s reliance on third-party portals meant they were paying escalating fees while competing with dozens of other agencies listing the same properties. Their brand was invisible — customers remembered the portal, not the agency. Additionally, the quality of portal leads was declining, with 60% being non-serious inquiries or mismatched requirements. The agency had no way to nurture leads over time, no system to track customer preferences, and no digital presence that could compete with the portals. They needed a complete digital transformation: a property listing website that was as good as the portals, a lead management system, and a marketing strategy that drove direct traffic.',
    research:
      'Our 5-week research phase included: analyzing the digital strategies of 25 top real estate agencies across India, surveying 500+ recent homebuyers in Jaipur about their property search journey, studying the features that made portals sticky (filtering, saved searches, alerts, virtual tours), auditing Sharma Realty\'s existing website, CRM, and lead management processes, mapping the customer journey from initial search to deal closure, and evaluating technology options for building a scalable property listing platform. Key findings: 82% of buyers visited at least 5-7 websites before deciding, 67% preferred dealing directly with an agency if the website experience matched portal quality.',
    strategy:
      'We designed a three-phase strategy. Phase 1: Build a world-class property portal experience with advanced search, filters, saved searches, property comparisons, neighborhood guides, and virtual tours. The website would be branded as a premium real estate destination, not just a brokerage site. Phase 2: Launch a multi-channel traffic generation strategy using SEO for organic property searches, Google Ads for high-intent buyer keywords, and Instagram/Facebook for visual property showcases. Phase 3: Implement a CRM-powered lead management system with automated follow-ups, personalized property recommendations, and performance tracking for each agent.',
    execution:
      'The project was executed over 8 months. Website development (Month 1-4): We built a custom Next.js property portal with server-side rendering for SEO, PostgreSQL for property data, Algolia for instant search, and Three.js for 3D virtual tours. The platform included 15+ filter parameters (budget, BHK, size, location, furnishing, possession, etc.), interactive maps, EMI calculators, neighborhood ratings, and agent profiles. Content and SEO (Month 3-6): We published 50+ locality guides, project review articles, and home-buying guides optimized for Jaipur real estate keywords. Paid campaigns (Month 4-8): Google Ads campaigns targeted "flats in Jaipur," "villas for sale Jaipur," and 100+ long-tail keywords.',
    seo_work:
      'Technical SEO focused on property listing schema (Product, RealEstateListing, Place), optimized faceted navigation for search engines, automated XML sitemaps for each property and locality page, and Core Web Vitals optimization achieving 90+ PageSpeed scores. On-page SEO targeted 250+ location-property type keyword combinations. Local SEO included GBP optimization for each of the 6 branch offices. Within 6 months, the website ranked in top 5 positions for 35 high-value keywords including "flats in Jaipur" (position 3), "villas in Jaipur" (position 2), and "real estate agents Jaipur" (position 1).',
    paid_ads:
      'Google Ads campaigns were structured by property type (residential, commercial, plotted) and budget range. We used Performance Max campaigns for broad reach and Search campaigns for high-intent queries. Shopping-like feed ads showcased properties with price, BHK, and location. Monthly ad spend was 1.5 Lakhs generating 2,800+ leads with an average cost per lead of 535. Remarketing campaigns targeted users who viewed properties but didn\'t inquire, showing them similar listings and special offers. Instagram lead ads generated 450+ additional leads per month at 280 per lead.',
    social_strategy:
      'Instagram was the primary visual channel with a focus on property walkthrough Reels, before/after renovation content, neighborhood highlight carousels, and customer testimonial videos. Facebook hosted longer-form content including project launch announcements, market trend analyses, and live Q&A sessions. Content pillars: Property Showcase (50% of content), Market Insights (20%), Customer Stories (15%), Agent Spotlights (10%), and Community Features (5%). Instagram engagement maintained at 4.5% with Reels averaging 35,000+ views.',
    analytics:
      'We tracked everything through a custom Google Data Studio dashboard combining GA4, Google Ads, Search Console, CRM data, and social media insights. Key metrics: direct website traffic, lead volume by source, cost per lead by channel, lead-to-site-visit conversion, site-visit-to-booking conversion, average deal size, customer acquisition cost, and channel attribution. Monthly reviews with the Sharma Realty team led to continuous optimization.',
    results: [
      'Direct website traffic grew from 0 to 45,000+ monthly visitors in 6 months',
      'Direct leads increased from 850 to 2,400 per month (182% increase)',
      'Portal dependency reduced from 72% to 28% of total leads',
      'Cost per lead decreased by 58% from 1,280 (portal) to 535 (direct)',
      'Average deal closure rate improved from 3.2% to 5.8%',
      'Website ranked top 5 for 35+ high-value Jaipur real estate keywords',
      '3D virtual tour listings had 3.5x more inquiries than standard listings',
      'Monthly savings on portal fees exceeded 2.8 Lakhs',
    ],
    client_review: {
      name: 'Rohan Sharma',
      role: 'Founder & CEO, Sharma Realty',
      review:
        'Working with Vimal has been a game-changer for our business. They understood our frustration with portal dependency and built a solution that truly competes with the big real estate portals. Our own website now generates more and better-quality leads than any third-party platform. The team\'s expertise in real estate marketing is evident in every aspect of their work — from the SEO strategy that put us on page 1 for critical keywords, to the Instagram content that showcases properties beautifully. The CRM integration streamlined our entire sales process. We\'ve saved crores in portal fees and built a valuable digital asset that will serve us for years.',
      image: 'https://ui-avatars.com/api/?name=Rohan+Sharma&background=2563EB&color=fff&size=200',
    },
    cover_image: 'https://picsum.photos/seed/cs-sharmarealty-cover/800/600',
  },
  {
    id: 'cs-4',
    slug: 'meenakshi-jewellers-ecommerce-luxury',
    title: 'Taking a 40-Year-Old Jewellery Brand from Storefront to Digital Storefront',
    client_name: 'Meenakshi Jewellers',
    industry: 'Jewellery & Luxury Goods',
    client_background:
      'Meenakshi Jewellers is a heritage jewellery brand established in 1984 in Chennai\'s iconic T. Nagar shopping district. Founded by S. Meenakshi Sundaram, the brand is renowned for its authentic South Indian gold jewellery, particularly temple jewellery, diamond collections, and bridal sets. With two physical stores in Chennai and one in Coimbatore, Meenakshi Jewellers had a loyal customer base that had been shopping with them for generations. However, the next generation of leadership — Sundaram\'s daughter Priya — recognized that the brand was missing out on the digital-first younger buyers who preferred browsing and buying online.',
    challenge:
      'Luxury jewellery e-commerce presents unique challenges: customers need to see intricate details, verify authenticity, and trust the brand before making high-value purchases (average order value 42,000). Meenakshi\'s existing customers were older, traditional, and not digitally native, while younger customers were hesitant to buy expensive jewellery online from a brand they discovered digitally. The inventory was vast — 15,000+ SKUs across gold, diamond, and gemstone categories — requiring a robust catalog management system. The brand also needed to maintain its premium positioning while competing with digitally native D2C jewellery brands.',
    research:
      'Our research spanned 6 weeks and included: analyzing the e-commerce strategies of 20+ jewellery brands including Tanishq, CaratLane, BlueStone, and GIVA; surveying 400+ jewellery buyers across Chennai, Bangalore, and Hyderabad about their online jewellery buying preferences; conducting focus groups with existing Meenakshi customers to understand brand perception; studying the bridal jewellery purchase journey (a key segment accounting for 40% of revenue); evaluating e-commerce platforms for luxury brand suitability; and analyzing visual content performance metrics across jewellery brands. Critical insight: 71% of jewellery buyers aged 25-35 would buy high-value jewellery online if the brand offered virtual try-on, easy returns, and certification guarantees.',
    strategy:
      'Our strategy centered on "Digital Trust Building" with five pillars. First, Premium e-commerce experience: a Shopify Plus store with high-resolution product imagery, 360-degree product views, virtual try-on for rings and necklaces, and detailed certification information for each piece. Second, Content that sells: professional jewellery photography, styling guides, bridal lookbooks, and "behind the craftsmanship" videos. Third, Trust architecture: Hallmark certification badges, customer reviews with photos, transparent return and exchange policies, and live video consultation booking for high-value purchases. Fourth, Targeted acquisition: Google Shopping for product discovery, Instagram for visual inspiration, and Facebook for retargeting. Fifth, WhatsApp-first customer experience.',
    execution:
      'The project was executed over 5 months. Platform development (Month 1-3): We built the Shopify Plus store with custom Liquid theme, Algolia-powered search with filters for gold purity (18K, 22K, 24K), diamond clarity, price range, and occasion (wedding, engagement, festival, daily wear). Virtual try-on was implemented using AR technology. Photography (Month 2-3): We shot 5,000+ SKUs with a specialist jewellery photographer using light tents, macro lenses, and consistent styling. Each product had 5-8 images including white-background shots, lifestyle images, and detail close-ups. Marketing launch (Month 3-5): We launched Google Shopping campaigns, Instagram campaigns with carousel ads, and Facebook dynamic remarketing.',
    seo_work:
      'E-commerce SEO included optimizing 5,000+ product pages with unique titles, descriptions, and meta tags including weight, purity, stone type, and occasion keywords. Category pages targeted high-volume terms like "Temple Jewellery Chennai," "Diamond Necklace Set," and "Gold Bangles for Wedding." Technical SEO included faceted navigation optimization, schema markup for Product, Offer, and JewelryType, and automated XML sitemaps. We also created a bridal jewellery guide section with 40+ educational articles targeting pre-wedding search queries. Within 4 months, the store ranked in top 10 for 120+ product and category keywords.',
    paid_ads:
      'Google Shopping ads were the primary performance channel with optimized product feeds including custom labels for margin, bestseller status, and seasonality. Search campaigns targeted brand terms, generic jewellery terms, and occasion-specific queries. Monthly ad spend of 2 Lakhs generated 12.5 Lakhs in direct revenue (6.25x ROAS). Instagram campaigns focused on collection launches and festive season promotions with carousel and video ads. Retargeting campaigns used dynamic product ads showing users the exact products they viewed. Diwali campaign saw peak performance with 8.2x ROAS.',
    social_strategy:
      'Instagram was the hero channel showcasing jewellery through high-quality photos, Reels featuring model try-ons, carousel posts detailing craftsmanship, and Stories with behind-the-scenes from the workshop and store. Content pillars: Product Showcase (40%), Craftsmanship Stories (20%), Bridal Inspiration (20%), Customer Moments (10%), and Festive Collections (10%). Tamil and English bilingual content maximized local reach. Instagram engagement rate averaged 4.8%. We also built an active Facebook community for older demographics.',
    analytics:
      'We tracked the full customer journey through GA4, Shopify Analytics, Google Ads, Facebook Ads Manager, and WhatsApp Business analytics. Key metrics: traffic by source, product views, add-to-cart rate, checkout abandonment, conversion rate, average order value, customer acquisition cost, return on ad spend, lifetime value, and repeat purchase rate. We set up enhanced e-commerce tracking for detailed funnel analysis and cohort analysis to understand customer retention patterns.',
    results: [
      'Monthly online revenue reached 85 Lakhs within 6 months of launch',
      'Average order value of 42,000 (higher than industry benchmark of 28,000)',
      '5,000+ products live on the store with complete photography and SEO',
      'Google Shopping ROAS maintained at 6.25x with peak of 8.2x during Diwali',
      'Instagram following grew to 65,000 with 4.8% engagement rate',
      '38% repeat purchase rate (industry average is 20-25%)',
      'Virtual try-on used by 22% of visitors with 3.2x higher conversion rate',
      'Customer satisfaction score of 4.7/5 based on 850+ post-purchase surveys',
    ],
    client_review: {
      name: 'Priya Meenakshi',
      role: 'Director, Meenakshi Jewellers',
      review:
        'Taking our 40-year-old family business online was both exciting and nerve-wracking. We had a legacy of trust to protect while reaching a new generation of customers. Vimal understood this balance perfectly. They didn\'t push us to be something we\'re not — instead, they amplified our heritage while making us relevant to digital-first buyers. The e-commerce store they built is beautiful and functional, and the marketing strategy has brought customers who had never heard of us before. What I value most is their commitment to quality: the product photography is museum-grade, the content reflects our brand\'s dignity, and the customer experience online mirrors the warm service we\'re known for in our stores.',
      image: 'https://ui-avatars.com/api/?name=Priya+Meenakshi&background=2563EB&color=fff&size=200',
    },
    cover_image: 'https://picsum.photos/seed/cs-meenakshi-cover/800/600',
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Rohan Sharma',
    company: 'Sharma Realty',
    role: 'Founder & CEO',
    image: 'https://ui-avatars.com/api/?name=Rohan+Sharma&background=2563EB&color=fff&size=200',
    rating: 5,
    review:
      'Vimal transformed our entire digital presence from a basic website to a full-fledged property portal that generates more leads than any third-party platform. Their understanding of the real estate market in Jaipur is exceptional. The SEO strategy put us on page 1 for critical keywords within months, and the Google Ads campaigns deliver consistently high-quality leads at a fraction of what we were paying portals. What sets them apart is their data-driven approach — every decision is backed by analytics, and they\'re transparent about performance.',
    success_story:
      'Reduced portal dependency from 72% to 28% while increasing total monthly leads by 182%. The custom property portal saves us over 2.8 Lakhs per month in portal fees.',
  },
  {
    id: 'test-2',
    name: 'Priya Meenakshi',
    company: 'Meenakshi Jewellers',
    role: 'Director',
    image: 'https://ui-avatars.com/api/?name=Priya+Meenakshi&background=2563EB&color=fff&size=200',
    rating: 5,
    review:
      'When we decided to take our heritage jewellery brand online, we needed a partner who understood luxury and trust as much as they understood digital marketing. Vimal delivered beyond expectations. The e-commerce store they built captures the elegance of our brand, and the marketing strategy has brought in customers who had never heard of us before. The virtual try-on feature has been a game-changer, and their understanding of the jewellery customer journey is remarkable.',
    success_story:
      'Launched a premium e-commerce store that generates 85 Lakhs in monthly revenue with an average order value of 42,000. Achieved 38% repeat purchase rate and 4.7/5 customer satisfaction.',
  },
  {
    id: 'test-3',
    name: 'Arjun Mehta',
    company: 'Spice Kitchen',
    role: 'Founder & Chef',
    image: 'https://ui-avatars.com/api/?name=Arjun+Mehta&background=2563EB&color=fff&size=200',
    rating: 5,
    review:
      'Vimal helped us build a community before we even opened our doors. The pre-launch Instagram campaign generated genuine excitement, and we had 12,000 followers and 1,200 waitlist signups by opening day. Their content strategy for the food and hospitality space is exceptional — they know exactly what visuals, stories, and engagement tactics drive real foot traffic. Our restaurant has been running at 90%+ capacity since launch.',
    success_story:
      'Built 12,000 Instagram followers and 1,200+ waitlist signups before opening day. Achieved 90% capacity on opening weekend and maintained 8.5x ROAS on ad spend.',
  },
  {
    id: 'test-4',
    name: 'Dr. Sanjay Patil',
    company: 'Vibgyor Hospitals',
    role: 'Director',
    image: 'https://ui-avatars.com/api/?name=Dr.+Sanjay+Patil&background=2563EB&color=fff&size=200',
    rating: 5,
    review:
      'I was initially skeptical about digital marketing for healthcare, but Vimal proved me wrong with real, measurable results. Our patient inquiries have more than tripled, and the quality of leads is excellent. The team took time to understand our medical specialties and what makes Vibgyor unique. Their local SEO work made us visible to patients searching for healthcare in Pune, and the Google Ads campaigns deliver a steady stream of inquiries.',
    success_story:
      'Increased patient inquiries by 342% from 280 to 1,240 per month. Reduced cost per lead by 45% and improved online reputation from 3.2 to 4.5 stars with 190+ new reviews.',
  },
  {
    id: 'test-5',
    name: 'Neha Kapoor',
    company: 'Kapoor Fashion Studio',
    role: 'Creative Director',
    image: 'https://ui-avatars.com/api/?name=Neha+Kapoor&background=2563EB&color=fff&size=200',
    rating: 5,
    review:
      'Vimal redesigned our brand identity and website, and the transformation has been incredible. Our old website looked dated and wasn\'t converting visitors into clients. The new site is visually stunning, fast, and has doubled our inquiry rate. Their branding work — from the logo to the color palette to the typography — perfectly captures our creative spirit. They\'re not just vendors; they\'re true creative partners.',
    success_story:
      'Doubled website inquiry rate through complete brand redesign. Grew Instagram following by 300% in 4 months with a 5.2% engagement rate.',
  },
  {
    id: 'test-6',
    name: 'Vikram Patel',
    company: 'Patel Constructions',
    role: 'Managing Director',
    image: 'https://ui-avatars.com/api/?name=Vikram+Patel&background=2563EB&color=fff&size=200',
    rating: 4,
    review:
      'The construction industry is traditional, and I wasn\'t sure digital marketing would work for us. Vimal proved otherwise. They built a stunning project showcase website with 3D walkthroughs that our customers love. The Google Ads campaigns targeting homebuyers in Ahmedabad have been extremely effective, generating 200+ qualified inquiries per month. Their understanding of the real estate and construction sector is impressive.',
    success_story:
      'Generated 200+ qualified buyer inquiries per month through targeted Google Ads. Built an immersive project website with 3D walkthroughs that increased on-site visit conversions by 65%.',
  },
  {
    id: 'test-7',
    name: 'Ananya Reddy',
    company: 'Reddy Academy',
    role: 'Founder & Academic Director',
    image: 'https://ui-avatars.com/api/?name=Ananya+Reddy&background=2563EB&color=fff&size=200',
    rating: 5,
    review:
      'As an educational institution, we needed a digital presence that parents would trust. Vimal built a website that beautifully showcases our campus, faculty, and curriculum. Their local SEO strategy ensured that parents searching for schools in Hyderabad find us first. The Google Ads campaigns for admission inquiries have been running at a 40% lower cost per lead than our previous agency. Our enrollment inquiries have increased by 280%.',
    success_story:
      'Increased enrollment inquiries by 280% through comprehensive SEO and Google Ads strategy. Achieved 40% lower cost per lead compared to previous agency partnership.',
  },
  {
    id: 'test-8',
    name: 'Karan Joshi',
    company: 'Joshi Tech Solutions',
    role: 'CEO',
    image: 'https://ui-avatars.com/api/?name=Karan+Joshi&background=2563EB&color=fff&size=200',
    rating: 5,
    review:
      'Vimal has been our digital marketing partner for over a year, and the results have been outstanding. Their LinkedIn marketing strategy positioned me as a thought leader in the SaaS space, generating speaking invitations and partnership opportunities. The content marketing they produce for our blog drives 15,000+ monthly organic visitors. Their Google Ads campaigns for B2B lead generation consistently deliver qualified leads at a cost we can scale.',
    success_story:
      'Drove 15,000+ monthly organic blog visitors through content marketing. Generated 180+ qualified B2B leads monthly through LinkedIn and Google Ads with a 12% demo booking conversion rate.',
  },
];

export const pricingPlans: PricingPlan[] = [
  {
    id: 'plan-starter',
    name: 'Starter',
    price: '₹999',
    period: '/month',
    description:
      'Perfect for small businesses and startups looking to establish their digital presence with essential marketing services.',
    suitable_for: 'Small businesses, local shops, freelancers, and startups with basic digital marketing needs.',
    features: [
      { name: 'SEO optimization (up to 10 keywords)', included: true },
      { name: 'Google Business Profile management', included: true },
      { name: 'Social media management (2 platforms)', included: true },
      { name: 'Monthly 8 social media posts', included: true },
      { name: 'Monthly performance report', included: true },
      { name: 'Email support (48hr response)', included: true },
      { name: 'Google Ads management', included: false },
      { name: 'Content marketing (blog posts)', included: false },
      { name: 'Website development', included: false },
      { name: 'Brand identity design', included: false },
      { name: 'Video content creation', included: false },
      { name: 'Dedicated account manager', included: false },
      { name: 'WhatsApp marketing', included: false },
      { name: 'Competitor analysis', included: true },
    ],
    highlighted: false,
    cta_label: 'Get Started',
  },
  {
    id: 'plan-professional',
    name: 'Professional',
    price: '₹2,499',
    period: '/month',
    description:
      'Our most popular plan for growing businesses that want a comprehensive digital marketing strategy with dedicated support.',
    suitable_for:
      'Established businesses, e-commerce stores, and growing brands ready to scale with multi-channel marketing.',
    features: [
      { name: 'SEO optimization (up to 30 keywords)', included: true },
      { name: 'Google Business Profile management', included: true },
      { name: 'Social media management (4 platforms)', included: true },
      { name: 'Monthly 20 social media posts', included: true },
      { name: 'Weekly performance reports', included: true },
      { name: 'Priority email & WhatsApp support (12hr response)', included: true },
      { name: 'Google Ads management (up to 50k ad spend)', included: true },
      { name: 'Monthly 2 SEO blog posts', included: true },
      { name: 'Website maintenance & updates', included: true },
      { name: 'Brand identity refresh', included: false },
      { name: 'Monthly 2 short-form videos', included: true },
      { name: 'Dedicated account manager', included: true },
      { name: 'WhatsApp marketing setup', included: true },
      { name: 'Quarterly competitor analysis', included: true },
      { name: 'Conversion rate optimization', included: true },
      { name: 'Email marketing setup', included: true },
    ],
    highlighted: true,
    cta_label: 'Start Scaling',
  },
  {
    id: 'plan-enterprise',
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description:
      'Tailored solutions for large organizations with complex needs. Custom strategy, dedicated team, and unlimited possibilities.',
    suitable_for:
      'Large enterprises, multi-location businesses, hospitals, educational institutions, and corporations.',
    features: [
      { name: 'Unlimited keyword SEO optimization', included: true },
      { name: 'Multi-location GBP management', included: true },
      { name: 'Social media management (all platforms)', included: true },
      { name: 'Unlimited social media content', included: true },
      { name: 'Real-time dashboard & weekly reviews', included: true },
      { name: '24/7 priority support with dedicated team', included: true },
      { name: 'Full Google Ads management (unlimited spend)', included: true },
      { name: 'Weekly content marketing (blogs, whitepapers, videos)', included: true },
      { name: 'Custom website development', included: true },
      { name: 'Complete brand identity design', included: true },
      { name: 'Monthly video production (up to 8 videos)', included: true },
      { name: 'Senior account manager + creative team', included: true },
      { name: 'Full WhatsApp marketing & automation', included: true },
      { name: 'Monthly competitor & market analysis', included: true },
      { name: 'Advanced CRO & A/B testing', included: true },
      { name: 'Email marketing automation & CRM integration', included: true },
      { name: 'Influencer marketing management', included: true },
      { name: 'Reputation management & ORM', included: true },
    ],
    highlighted: false,
    cta_label: 'Contact Us',
  },
];

export const teamMembers: TeamMember[] = [
  {
    id: 'member-1',
    name: 'Vimal',
    role: 'Founder & CEO',
    image: 'https://ui-avatars.com/api/?name=Vimal&background=2563EB&color=fff&size=200',
    bio: 'Visionary digital marketing strategist with 12+ years of experience helping businesses across India build their digital presence. Vimal founded Vimal Digital Marketing with a mission to make enterprise-grade digital marketing accessible to businesses of all sizes. Under his leadership, Vimal has grown from a two-person operation to a team of 25+ digital experts serving 100+ clients nationwide.',
    socials: {
      linkedin: 'https://linkedin.com/in/vimalsakrix',
      twitter: 'https://twitter.com/vimalsakrix',
      instagram: 'https://instagram.com/vimalsakrix',
    },
  },
  {
    id: 'member-2',
    name: 'Priya Mehta',
    role: 'Head of Digital Strategy',
    image: 'https://ui-avatars.com/api/?name=Priya+Mehta&background=2563EB&color=fff&size=200',
    bio: 'Priya leads our digital strategy team with 8 years of experience in performance marketing and brand strategy. She has managed Google Ads campaigns worth over 5 Crores in annual ad spend across healthcare, real estate, and e-commerce verticals. Her data-driven approach and deep understanding of consumer behavior consistently deliver 3x+ ROAS for clients.',
    socials: {
      linkedin: 'https://linkedin.com/in/priyamehta',
      instagram: 'https://instagram.com/priyamehta',
    },
  },
  {
    id: 'member-3',
    name: 'Arun Kumar',
    role: 'Head of SEO & Content',
    image: 'https://ui-avatars.com/api/?name=Arun+Kumar&background=2563EB&color=fff&size=200',
    bio: 'Arun is our SEO and content marketing expert with 7+ years of experience in organic growth strategies. He has helped 50+ businesses achieve top 3 Google rankings for high-value keywords in competitive industries. An avid writer and speaker, Arun frequently contributes to digital marketing publications and conducts SEO workshops for businesses.',
    socials: {
      linkedin: 'https://linkedin.com/in/arunkumar-seo',
      twitter: 'https://twitter.com/arunkumar_seo',
    },
  },
  {
    id: 'member-4',
    name: 'Sneha Reddy',
    role: 'Creative Director & Brand Strategist',
    image: 'https://ui-avatars.com/api/?name=Sneha+Reddy&background=2563EB&color=fff&size=200',
    bio: 'Sneha brings 9 years of creative design and brand strategy experience to Vimal. She has led brand identity projects for 30+ businesses across diverse industries, from luxury jewellery to tech startups. Her design philosophy centers on creating emotionally resonant brand experiences that connect with target audiences and drive business growth.',
    socials: {
      linkedin: 'https://linkedin.com/in/snehareddy',
      instagram: 'https://instagram.com/snehareddy_designs',
    },
  },
  {
    id: 'member-5',
    name: 'Rahul Joshi',
    role: 'Head of Web Development',
    image: 'https://ui-avatars.com/api/?name=Rahul+Joshi&background=2563EB&color=fff&size=200',
    bio: 'Rahul is a full-stack developer with 10+ years of experience building high-performance websites and web applications. He specializes in React, Next.js, Node.js, and Shopify development. Rahul has delivered 80+ web projects ranging from simple landing pages to complex SaaS platforms, always prioritizing speed, accessibility, and user experience.',
    socials: {
      linkedin: 'https://linkedin.com/in/rahuljoshi-dev',
    },
  },
  {
    id: 'member-6',
    name: 'Kavita Sharma',
    role: 'Social Media & Video Director',
    image: 'https://ui-avatars.com/api/?name=Kavita+Sharma&background=2563EB&color=fff&size=200',
    bio: 'Kavita leads our social media and video content team with 6 years of experience in creating viral content strategies for brands. She has managed social media accounts with a combined following of 500K+ and has produced 200+ video campaigns including Reels, YouTube videos, and broadcast ads. Her expertise in short-form video trends keeps our clients ahead of the curve.',
    socials: {
      linkedin: 'https://linkedin.com/in/kavitasharma',
      instagram: 'https://instagram.com/kavitasharma_creative',
    },
  },
];

export const faqItems: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'What is SEO and why does my business need it?',
    answer:
      'SEO (Search Engine Optimization) is the process of optimizing your website to rank higher in search engine results like Google. When potential customers search for products or services you offer, you want your business to appear at the top of the results. Higher rankings lead to more visibility, more traffic, and ultimately more customers. With 68% of online experiences beginning with a search engine, SEO is one of the most cost-effective marketing channels available. Unlike paid advertising, organic SEO delivers compounding returns — the work you do today continues to benefit you for months and years to come. At Vimal, we focus on ethical, white-hat SEO techniques that build sustainable rankings and long-term digital assets for your business.',
    category: 'SEO',
  },
  {
    id: 'faq-2',
    question: 'How long does it take to see SEO results?',
    answer:
      'SEO is a long-term investment, and results typically take 3 to 6 months to become noticeable, with significant improvements visible by month 6 to 12. The timeline depends on several factors including the competitiveness of your industry, the current state of your website, the quality of your backlink profile, and the consistency of our SEO efforts. A brand-new website in a competitive market like real estate or healthcare may take longer than an established site in a niche industry. We provide monthly progress reports showing keyword ranking improvements, traffic growth, and technical SEO fixes so you can see the incremental progress.',
    category: 'SEO',
  },
  {
    id: 'faq-3',
    question: 'What is the difference between on-page and off-page SEO?',
    answer:
      'On-page SEO refers to optimization factors that you control on your own website. This includes keyword-optimized content, meta titles and descriptions, header tags (H1, H2, H3), image alt text, URL structure, internal linking, page speed, mobile responsiveness, and schema markup. Off-page SEO refers to factors outside your website that influence rankings, primarily backlinks from other reputable websites. When other sites link to yours, Google interprets these as votes of confidence in your content\'s quality and relevance. A comprehensive SEO strategy requires both — on-page optimization ensures your site is technically sound, while off-page SEO builds the authority needed to outrank competitors.',
    category: 'SEO',
  },
  {
    id: 'faq-4',
    question: 'How much should I spend on Google Ads for my business?',
    answer:
      'The ideal Google Ads budget varies widely based on your industry, target keywords, geographic location, and business goals. For small local businesses in India, a monthly budget of 15,000 to 30,000 is often sufficient to test and optimize campaigns. For competitive industries like real estate, healthcare, or legal services in major cities, budgets of 50,000 to 2,00,000 per month may be needed. We recommend starting with a test budget for 4-6 weeks to gather data, identify top-performing keywords, and optimize your campaigns before scaling. A well-optimized campaign with a 30,000 monthly budget can outperform a poorly managed campaign spending 1,00,000.',
    category: 'Google Ads',
  },
  {
    id: 'faq-5',
    question: 'What is the difference between Google Search Ads and Display Ads?',
    answer:
      'Google Search Ads appear at the top and bottom of Google search results when users search for specific keywords. These are intent-based — users are actively looking for what you offer, making Search Ads highly effective for capturing demand. You pay per click, and the ads are text-based with headlines, descriptions, and extensions. Display Ads appear on websites, apps, and YouTube videos across Google\'s vast Display Network (reaching 90% of internet users worldwide). These are visual ads that target users based on interests, demographics, or past behavior (remarketing). Display Ads are better for building brand awareness and retargeting users who have visited your site.',
    category: 'Google Ads',
  },
  {
    id: 'faq-6',
    question: 'How do you measure the success of Google Ads campaigns?',
    answer:
      'We measure Google Ads success through multiple metrics aligned with your business goals. Primary metrics include Click-Through Rate (CTR), which measures how compelling your ads are; Conversion Rate, which measures how many clicks turn into desired actions; Cost Per Conversion (CPA), which measures efficiency; and Return on Ad Spend (ROAS), which measures profitability. We also track Quality Score (Google\'s rating of your ad relevance), Impression Share, and assisted conversions. Our reporting goes beyond vanity metrics — we connect ad performance to actual business outcomes like revenue generated and customer acquisition cost.',
    category: 'Google Ads',
  },
  {
    id: 'faq-7',
    question: 'Which social media platform is best for my business?',
    answer:
      'The best social media platform depends on your business type, target audience, and marketing goals. For B2B businesses and professional services, LinkedIn is typically the most effective platform for generating leads and building thought leadership. For consumer businesses and visually-oriented products (jewellery, fashion, restaurants, real estate), Instagram offers the highest engagement rates. Facebook remains valuable for community building and targeting older demographics. YouTube is ideal for educational content and product demonstrations. For local businesses in India, WhatsApp marketing has become essential for direct customer communication. We identify the 2-3 platforms where your audience is most active.',
    category: 'Social Media Marketing',
  },
  {
    id: 'faq-8',
    question: 'How often should I post on social media?',
    answer:
      'Consistency matters more than frequency. For most businesses, we recommend: Instagram — 1 feed post + 2-3 Stories daily, plus 3-4 Reels per week; Facebook — 1-2 posts daily; LinkedIn — 3-5 posts per week (for B2B); YouTube — 1-2 videos per week. However, quality always trumps quantity. It\'s better to post 4 high-quality, valuable pieces of content per week than 14 low-quality posts. We develop a custom content calendar for each client based on their bandwidth, audience preferences, and platform algorithms, handling the entire content creation and scheduling process.',
    category: 'Social Media Marketing',
  },
  {
    id: 'faq-9',
    question: 'What is Instagram Marketing and how can it help my business?',
    answer:
      'Instagram Marketing involves using Instagram\'s platform to promote your brand through visual content. With 400+ million monthly active users in India alone, Instagram offers enormous reach for businesses. Key features include: Feed posts for product showcases and brand storytelling; Stories for time-sensitive content and daily engagement; Reels for short-form video that can go viral; Instagram Shopping for direct product sales; and Instagram Ads for targeted paid promotion. Instagram is particularly effective for visually-driven businesses like restaurants, fashion, jewellery, travel, real estate, and lifestyle brands.',
    category: 'Social Media Marketing',
  },
  {
    id: 'faq-10',
    question: 'How long does it take to build a website?',
    answer:
      'Website development timelines vary based on complexity. A basic 5-page business website typically takes 2-4 weeks from design approval to launch. A corporate website with 10-20 pages and custom functionality takes 6-10 weeks. An e-commerce store with 100+ products can take 8-16 weeks depending on catalog size and integrations. A custom web application may take 3-6 months or more. At Vimal, we follow an agile development process with weekly milestones and progress updates, ensuring complete transparency throughout the project.',
    category: 'Web Development',
  },
  {
    id: 'faq-11',
    question: 'Do I need a website if I have a social media presence?',
    answer:
      'Yes, absolutely. While social media is essential for engagement and community building, your website is your digital headquarters — the one place you have complete control over. Social media platforms can change algorithms, restrict organic reach, or shut down accounts without warning. Your website is an asset you own entirely. Additionally, a website serves as the central hub for your digital marketing efforts: SEO drives traffic to your site, not your social media page; Google Ads link to landing pages on your site; email marketing directs subscribers to your website. A professional website and active social media presence work together.',
    category: 'Web Development',
  },
  {
    id: 'faq-12',
    question: 'What is the difference between a landing page and a website?',
    answer:
      'A landing page is a single, focused page designed for a specific marketing campaign or goal, such as promoting a new product or capturing leads for a webinar. Landing pages have no navigation menus or distractions — every element drives visitors toward a single Call-to-Action (CTA). A website is a collection of interconnected pages (Home, About, Services, Blog, Contact, etc.) that provides comprehensive information about your business and serves multiple visitor intents. Think of your website as your permanent storefront and landing pages as temporary promotional kiosks for specific campaigns.',
    category: 'Web Development',
  },
  {
    id: 'faq-13',
    question: 'How much does logo design cost?',
    answer:
      'Logo design pricing varies based on experience, research depth, and revisions. At Vimal, our logo design packages start at 10,000 and include: brand discovery session, competitor analysis, 3-5 initial concept designs, unlimited revisions, multiple format deliverables (AI, PNG, SVG, EPS), color variations, and typography guidance. For a complete brand identity package (25,000+), we also design business cards, letterheads, social media kits, and brand guidelines. A professionally designed logo builds credibility and communicates your brand values.',
    category: 'Branding',
  },
  {
    id: 'faq-14',
    question: 'What is brand identity and why is it important?',
    answer:
      'Brand identity is the collection of visual and verbal elements that represent your brand and distinguish it from competitors. This includes your logo, color palette, typography, imagery style, voice and tone, and overall design system. A strong brand identity creates consistency across all customer touchpoints — your website, social media, packaging, business cards, advertisements, and even your physical store. Consistency builds recognition and trust. Research shows that consistent brand presentation across all platforms can increase revenue by up to 23%. At Vimal, we develop comprehensive brand identity systems.',
    category: 'Branding',
  },
  {
    id: 'faq-15',
    question: 'What is the difference between a logo and a brand?',
    answer:
      'A logo is a visual symbol — a specific design element that identifies your business. It\'s one component of your brand. Your brand is the entire perception and experience people have with your business. It includes your logo, color palette, typography, voice and tone, customer service quality, product quality, company values, reputation, and the emotional response people have when they interact with your business. As Jeff Bezos famously said, "Your brand is what other people say about you when you\'re not in the room." While a logo can be designed in weeks, a brand is built over years.',
    category: 'Branding',
  },
  {
    id: 'faq-16',
    question: 'How do your pricing plans work?',
    answer:
      'Our pricing is structured around three tiers. The Starter plan (999/month) is designed for small businesses needing essential services including SEO, social media management, and Google Business Profile optimization. The Professional plan (2,499/month) is our most popular option, adding Google Ads management, content marketing, video content, and a dedicated account manager. For larger enterprises, our Enterprise plan offers custom pricing with a full dedicated team and unlimited services. All plans are month-to-month with no long-term contracts, though we recommend a minimum 6-month commitment for SEO and content marketing.',
    category: 'Pricing',
  },
  {
    id: 'faq-17',
    question: 'Do you require long-term contracts?',
    answer:
      'No, we do not require long-term contracts for our marketing services. All our monthly plans operate on a month-to-month basis with no lock-in periods. We believe that the quality of our work and the results we deliver should keep our clients with us, not contractual obligations. However, we recommend a minimum 6-month commitment for SEO and content marketing because these strategies take time to build momentum. For website development and branding projects, we work on a project basis with clear milestones, deliverables, and payment schedules.',
    category: 'Pricing',
  },
  {
    id: 'faq-18',
    question: 'What is your onboarding process like for new clients?',
    answer:
      'Our onboarding process is structured for a smooth start. It begins with a discovery call where we learn about your business, goals, target audience, and current marketing efforts. We then conduct a comprehensive audit of your existing digital presence. Based on the findings, we develop a tailored marketing strategy and present it for feedback. Once finalized, we set up necessary tools (analytics, tracking, ad accounts) and begin execution. During the first month, we focus on groundwork — technical SEO fixes, ad campaign structure, content calendar creation, and design templates. You\'ll receive weekly updates during onboarding.',
    category: 'Process',
  },
  {
    id: 'faq-19',
    question: 'How do you report results to clients?',
    answer:
      'We provide comprehensive monthly performance reports that are clear, transparent, and actionable. Each report includes: executive summary, traffic and engagement metrics, conversion metrics (leads, sales, form fills), ROI analysis, SEO progress (keyword rankings, backlinks), social media performance, and recommendations for the next month. For Professional and Enterprise clients, we also provide weekly check-in calls and real-time access to analytics dashboards. Our reporting goes beyond numbers — we explain what the data means and what we recommend doing next.',
    category: 'Process',
  },
  {
    id: 'faq-20',
    question: 'Can I cancel my marketing services at any time?',
    answer:
      'Yes, you can cancel your monthly marketing services at any time with a 30-day notice period. The notice period allows us to wind down campaigns properly and provide a final report. There are no cancellation fees or penalties. For ongoing ad campaigns, we recommend planning the transition carefully to avoid wasting ad spend or losing remarketing audiences. For project-based work (website development, branding), cancellation terms are defined in the project agreement. Our goal is to make the process fair and transparent.',
    category: 'Process',
  },
  {
    id: 'faq-21',
    question: 'What kind of results can I expect from digital marketing?',
    answer:
      'Digital marketing results vary based on your industry, competition, budget, and timeline. Based on our work with 100+ clients, here are realistic benchmarks: SEO typically delivers 200-400% increase in organic traffic within 6-12 months. Google Ads can generate 2-5x ROAS for most businesses, with well-optimized campaigns achieving 5-8x for high-margin industries. Social media marketing can grow your following by 200-500% in 6 months. Email marketing delivers an average ROI of 36 for every 1 spent. Website redesigns typically improve conversion rates by 30-80%. We provide specific projections during our discovery process.',
    category: 'Results',
  },
  {
    id: 'faq-22',
    question: 'How is digital marketing ROI calculated?',
    answer:
      'Digital marketing ROI is calculated differently depending on the channel and business model. For e-commerce and online sales, ROI = (Revenue Generated - Ad Spend) / Ad Spend x 100. For lead generation businesses (real estate, healthcare, education), we calculate Cost Per Lead (CPL) and compare it to lead-to-customer conversion rate and average customer value. For brand awareness campaigns, we look at metrics like Cost Per 1000 Impressions (CPM) and brand search volume growth. The most important ROI metric depends on your business goals. We help you define the right KPIs and track them consistently.',
    category: 'Results',
  },
  {
    id: 'faq-23',
    question: 'Do you work with clients outside India?',
    answer:
      'Yes, while our primary focus is on Indian businesses and markets, we work with clients across the globe including the United States, United Kingdom, Canada, Australia, UAE, and Singapore. Our digital marketing services — SEO, content marketing, email marketing, and web development — are fully remote and can be delivered anywhere. For paid advertising, we have experience managing campaigns targeting audiences in multiple countries and languages. Our team operates across different time zones and is accustomed to working with international clients.',
    category: 'General',
  },
  {
    id: 'faq-24',
    question: 'What industries do you specialize in?',
    answer:
      'Over the years, we\'ve developed deep expertise across 14+ industries including: Healthcare (hospitals, clinics, diagnostic centers); Real Estate and Construction (developers, brokers, interior designers); Education (schools, colleges, coaching centers, ed-tech); Hospitality (restaurants, hotels, cafes, resorts); Retail and E-commerce (fashion, jewellery, groceries); Professional Services (law firms, consultancies, financial advisors); Technology (SaaS, IT services, startups); and Automotive (dealerships, service centers). We\'ve developed industry-specific playbooks that combine proven marketing frameworks with vertical-specific insights.',
    category: 'General',
  },
  {
    id: 'faq-25',
    question: 'How do I get started with Vimal Digital Marketing?',
    answer:
      'Getting started is simple. Reach out to us through our website contact form, email (kvishnuraj83@gmail.com), or WhatsApp. We\'ll schedule a free 30-minute discovery call to understand your business, goals, and challenges. Based on the discussion, we\'ll conduct a complimentary audit of your current digital presence (worth 5,000) and present a customized proposal with recommended services, strategy, pricing, and timelines. Once you approve, we\'ll send a simple agreement and schedule our kickoff meeting. There\'s no pressure or sales pitch — our discovery call is genuinely about understanding if we\'re the right fit for each other.',
    category: 'General',
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: 'blog-1',
    slug: 'complete-guide-to-seo-in-2026',
    title: 'The Complete Guide to SEO in 2026: Strategies That Actually Work',
    excerpt:
      'SEO continues to evolve with AI-driven search and changing user behaviors. Discover the strategies that will keep your business ranking high in 2026.',
    content:
      'Search Engine Optimization has undergone a dramatic transformation in 2025 and 2026. With Googles Search Generative Experience (SGE) now fully rolled out, AI Overviews appearing in search results, and user behavior shifting toward conversational queries, the SEO playbook has been rewritten. Businesses that adapt to these changes will thrive; those that don\'t will watch their organic traffic dwindle.\n\nThe most significant change has been the rise of AI-powered search experiences. Googles SGE now generates comprehensive answers directly in search results, reducing click-through rates for some query types while creating new opportunities for others. Appearing in AI-generated answers requires a fundamentally different approach to content creation. Instead of targeting specific keywords, you need to create comprehensive, authoritative content that answers entire topic clusters. Googles AI pulls from sources it considers most authoritative, making topical expertise and content depth more important than ever.\n\nAnother major trend is the growing importance of E-E-A-T (Experience, Expertise, Authoritativeness, Trustworthiness). Googles algorithms have become increasingly sophisticated at evaluating content quality and author credentials. For businesses, this means investing in author bios with real credentials, publishing original research, earning mentions from authoritative sources, and maintaining a clean backlink profile. Schema markup has become critical — not just basic schema but detailed markup providing context about your business, articles, products, and reviews.\n\nFor Indian businesses specifically, local SEO has become even more critical. Google Business Profile optimization, local citation consistency, and localized content strategies drive significant traffic. With more users searching in Hindi and other regional languages, multilingual SEO presents a massive opportunity. We recommend creating content in at least 2-3 Indian languages if your target audience includes Tier 2 and Tier 3 city consumers. The most successful SEO strategies going forward will focus on creating genuinely useful content, building real authority, and providing excellent user experiences.',
    category: 'SEO',
    cover_image: 'https://picsum.photos/seed/blog-seo-guide/800/600',
    author_name: 'Arun Kumar',
    author_image: 'https://ui-avatars.com/api/?name=Arun+Kumar&background=2563EB&color=fff&size=200',
    reading_time: 8,
    tags: ['SEO', 'Digital Marketing', 'Google Updates', 'Search Engine Optimization', 'SGE'],
    created_at: '2026-06-15T10:00:00Z',
  },
  {
    id: 'blog-2',
    slug: 'google-ads-budget-optimization',
    title: 'Google Ads Budget Optimization: Get Maximum ROI from Every Rupee',
    excerpt:
      'Stop wasting ad spend. Learn advanced budget optimization strategies that top-performing Google Ads campaigns use to maximize returns.',
    content:
      'Running Google Ads without proper budget optimization is like burning money. Every day, businesses in India waste crores of rupees on clicks that don\'t convert, keywords that attract the wrong audience, and campaigns that lack proper structure. The difference between a campaign that delivers 5x ROAS and one that loses money often comes down to how effectively you optimize your budget allocation.\n\nThe foundation of budget optimization starts with campaign structure. A common mistake is putting all keywords into a single campaign with a single budget. Instead, we recommend segmenting campaigns by match intent, product category, or geographic region. For example, separate campaigns for brand terms (high intent, low cost), non-brand commercial terms (medium intent, higher cost), and informational terms (lower intent, lowest cost) allow you to allocate budget proportionally to where it delivers the best returns. Within each campaign, tightly themed ad groups with 5-10 closely related keywords ensure your ads and landing pages are highly relevant, which improves Quality Score and reduces cost per click.\n\nBid optimization has become more sophisticated with automated bidding strategies. Googles Smart Bidding uses machine learning to optimize for conversions, but it requires sufficient conversion data to work effectively. For new campaigns, we recommend starting with Manual CPC or Enhanced CPC bidding until you have at least 30-50 conversions in the previous 30 days, then transitioning to Target CPA or Target ROAS. The key is setting realistic targets based on your historical data.\n\nNegative keywords are one of the most underutilized optimization tools. A well-maintained negative keyword list can reduce wasted spend by 20-40%. For example, if you sell premium watches, you need negative keywords like "repair," "cheap," "free," and "used." We build negative keyword lists from search term reports and industry-specific knowledge, reviewing and expanding them weekly during the first month of a campaign, then monthly thereafter.',
    category: 'Google Ads',
    cover_image: 'https://picsum.photos/seed/blog-google-ads/800/600',
    author_name: 'Priya Mehta',
    author_image: 'https://ui-avatars.com/api/?name=Priya+Mehta&background=2563EB&color=fff&size=200',
    reading_time: 10,
    tags: ['Google Ads', 'PPC', 'Budget Optimization', 'ROI', 'Digital Advertising'],
    created_at: '2026-06-10T10:00:00Z',
  },
  {
    id: 'blog-3',
    slug: 'ai-in-digital-marketing-2026',
    title: 'How AI is Reshaping Digital Marketing in 2026',
    excerpt:
      'From content generation to predictive analytics, AI tools are transforming how marketers work. Learn how to leverage AI without losing the human touch.',
    content:
      'Artificial Intelligence has moved from being a futuristic concept to an everyday tool in digital marketing. In 2026, AI is not just a competitive advantage — it is becoming table stakes. Marketers who embrace AI tools are achieving 3-5x productivity improvements while delivering better results. But there is a catch: the most effective AI implementations combine machine efficiency with human creativity and strategic thinking.\n\nContent creation has been revolutionized by generative AI. Tools can now produce high-quality first drafts of blog posts, social media content, ad copy, and email sequences in seconds. However, the best results come from a human-AI collaboration. We use AI to generate outlines, draft content, and suggest variations, but human editors add brand voice, industry expertise, factual accuracy, and the nuanced understanding that AI still lacks. The winning formula is: AI handles volume and speed, humans handle quality and authenticity. Brands that publish purely AI-generated content without human review are increasingly penalized by search engines and discerning readers.\n\nPredictive analytics is another area where AI is delivering transformative results. Machine learning models can now predict customer lifetime value, churn probability, and optimal engagement timing with remarkable accuracy. For e-commerce businesses, AI-powered product recommendation engines increase average order value by 15-30%. For lead generation, AI models score leads based on hundreds of behavioral signals, allowing sales teams to focus on the highest-intent prospects.\n\nFor advertisers, AI-powered bidding and targeting have transformed campaign management. Googles Smart Bidding, Metas Advantage+, and similar tools use machine learning to optimize for specified goals across millions of auction signals. These tools consistently outperform manual bidding once they have sufficient data. However, they require proper setup, accurate conversion tracking, and realistic goal setting. The marketers role shifts from manual bid management to strategic direction — setting the right goals, providing the right data, and ensuring the AI has what it needs to make good decisions.',
    category: 'AI Marketing',
    cover_image: 'https://picsum.photos/seed/blog-ai-marketing/800/600',
    author_name: 'Vimal',
    author_image: 'https://ui-avatars.com/api/?name=Vimal&background=2563EB&color=fff&size=200',
    reading_time: 9,
    tags: ['AI', 'Artificial Intelligence', 'Machine Learning', 'Marketing Technology', 'Digital Transformation'],
    created_at: '2026-06-05T10:00:00Z',
  },
  {
    id: 'blog-4',
    slug: 'building-strong-brand-identity-for-indian-businesses',
    title: 'Building a Strong Brand Identity: A Guide for Indian Businesses',
    excerpt:
      'In a crowded marketplace, your brand identity is your most valuable differentiator. Learn how to build a brand that customers remember and trust.',
    content:
      'Indias marketplace has never been more competitive. With thousands of new businesses launching every month across every sector, standing out requires more than a good product or service — it demands a compelling brand identity that resonates with your target audience. Brand identity is the visual and verbal language that communicates who you are, what you stand for, and why customers should choose you over competitors.\n\nThe foundation of any strong brand identity is clarity of purpose. Before designing a logo or choosing colors, you need to answer fundamental questions: Why does your business exist beyond making money? What problem do you solve for your customers? What values guide your decisions? How do you want customers to feel when they interact with your brand? At Vimal, we conduct a comprehensive brand discovery process that answers these questions before any design work begins. This strategic foundation ensures that every visual and verbal element of your brand identity is intentional and aligned with your business goals.\n\nFor Indian businesses, cultural resonance is a critical consideration. Indias diverse cultural landscape means that a brand identity that works in Mumbai may not resonate in Chennai or Lucknow. Colors have different meanings across regions. Typography choices need to support multiple scripts if you are targeting multilingual audiences. Imagery should reflect the diversity of your customer base. The most successful Indian brands — from Amul to Tata to Zomato — have built identities that feel authentically Indian while being globally relevant. They understand that cultural authenticity builds trust, and trust drives business.\n\nConsistency is the secret weapon of strong brands. A brand identity is only valuable if it is applied consistently across every customer touchpoint — your website, social media, packaging, signage, advertisements, and physical space. Inconsistency creates confusion and erodes trust. We develop comprehensive brand guidelines that document every aspect of your identity: logo usage rules, color codes, typography specifications, imagery style, voice and tone guidelines, and application examples. These guidelines ensure that whether a customer encounters your brand on Instagram, your website, or a billboard, they have a cohesive experience that reinforces brand recognition.',
    category: 'Branding',
    cover_image: 'https://picsum.photos/seed/blog-branding/800/600',
    author_name: 'Sneha Reddy',
    author_image: 'https://ui-avatars.com/api/?name=Sneha+Reddy&background=2563EB&color=fff&size=200',
    reading_time: 7,
    tags: ['Brand Identity', 'Branding', 'Logo Design', 'Brand Strategy', 'Indian Business'],
    created_at: '2026-05-28T10:00:00Z',
  },
  {
    id: 'blog-5',
    slug: 'website-development-trends-2026',
    title: 'Website Development Trends in 2026: What Every Business Owner Should Know',
    excerpt:
      'Your website is your digital storefront. Stay ahead of the curve with the latest web development trends that drive conversions and delight users.',
    content:
      'Your website remains the most important digital asset your business owns. In 2026, the expectations for what a website should deliver have never been higher. Users expect lightning-fast loading, seamless mobile experiences, personalized content, and intuitive navigation. Search engines demand excellent Core Web Vitals, structured data, and accessible design. Businesses need websites that drive conversions, integrate with their tech stack, and are easy to update.\n\nThe biggest trend shaping web development in 2026 is the dominance of performance-focused frameworks. Next.js and similar React frameworks have become the standard for building websites that are both dynamic and fast. Server-side rendering, static site generation, and incremental static regeneration allow developers to build sites that load instantly while offering rich interactivity. This matters because every additional second of load time reduces conversions by 7% — a significant impact on your bottom line.\n\nMobile-first design is no longer optional — it is mandatory. With over 75% of internet users in India accessing the web primarily through mobile devices, your website must deliver an exceptional mobile experience. This goes beyond responsive design to mobile-first design, where the mobile experience is designed first, then enhanced for larger screens. Mobile-first websites prioritize thumb-friendly navigation, optimized images, streamlined forms, and touch-interaction elements. They also consider network conditions — users in India often access the internet on 4G or even 3G connections, so performance optimization for slower networks is crucial.\n\nThe integration of AI into websites is accelerating. Chatbots and conversational interfaces have evolved from simple FAQ bots to sophisticated assistants handling bookings, answering product questions, and even completing transactions. AI-powered search understands natural language queries, content personalization adapts based on user behavior, and predictive interfaces anticipate what users need before they ask. These features significantly improve user experience and conversion rates when implemented thoughtfully. Security and privacy have also become paramount with Indias Digital Personal Data Protection Act now in effect.',
    category: 'Website Development',
    cover_image: 'https://picsum.photos/seed/blog-webdev/800/600',
    author_name: 'Rahul Joshi',
    author_image: 'https://ui-avatars.com/api/?name=Rahul+Joshi&background=2563EB&color=fff&size=200',
    reading_time: 9,
    tags: ['Web Development', 'Website Design', 'Next.js', 'Mobile-First', 'Web Performance'],
    created_at: '2026-05-20T10:00:00Z',
  },
  {
    id: 'blog-6',
    slug: 'instagram-marketing-strategy-for-business-growth',
    title: 'Instagram Marketing Strategy That Drives Real Business Growth',
    excerpt:
      'Stop counting likes and start counting leads. A practical Instagram marketing strategy that turns followers into customers.',
    content:
      'Instagram has evolved from a photo-sharing app to a powerful business platform with over 400 million monthly active users in India. But most businesses approach Instagram marketing wrong — they focus on vanity metrics like likes and followers instead of business metrics like leads, sales, and customer lifetime value. The difference between an Instagram account that just looks good and one that drives real business growth comes down to strategy, not luck.\n\nThe first step to Instagram success is defining your content pillars. Content pillars are the 3-5 core themes that your content will consistently cover. For example, a restaurant might have pillars for: food showcases, behind-the-scenes kitchen content, customer experiences, chef stories, and local community engagement. Each pillar serves a specific purpose in your marketing funnel: awareness pillars attract new followers, consideration pillars build desire and trust, and conversion pillars drive action. We recommend a 60-20-20 split: 60% value-added content, 20% engagement content, and 20% promotional content.\n\nReels continue to dominate Instagram\'s algorithm in 2026. Short-form video content gets 2-3x more reach than static posts and 5x more than carousel posts. The most successful Reels have: a hook in the first 2 seconds, trending audio, vertical 9:16 format, captions for silent viewing, and a clear takeaway or CTA. We have seen business Reels generate 500,000+ views when they hit the right combination of trending topic, valuable content, and engaging execution. The key is consistency — posting Reels 3-5 times per week is the minimum for algorithm visibility.\n\nInstagram Stories are your tool for daily connection with your audience. Unlike the curated feed, Stories are raw, immediate, and personal. Use them for behind-the-scenes content, quick tips, polls and Q&As, user-generated content reposts, and time-sensitive announcements. We recommend 5-10 Stories per day during business hours, using interactive stickers in every third Story to boost engagement and algorithm ranking. Instagram Shopping has also become essential for e-commerce businesses, allowing product tagging directly in posts and Stories for friction-free shopping.',
    category: 'Social Media Tips',
    cover_image: 'https://picsum.photos/seed/blog-instagram/800/600',
    author_name: 'Kavita Sharma',
    author_image: 'https://ui-avatars.com/api/?name=Kavita+Sharma&background=2563EB&color=fff&size=200',
    reading_time: 8,
    tags: ['Instagram Marketing', 'Social Media Strategy', 'Instagram Reels', 'Content Marketing', 'Business Growth'],
    created_at: '2026-05-15T10:00:00Z',
  },
  {
    id: 'blog-7',
    slug: 'digital-marketing-for-small-businesses-india',
    title: 'Digital Marketing on a Budget: A Guide for Small Indian Businesses',
    excerpt:
      'You don\'t need a crore in budget to compete. Learn how small businesses can build an effective digital marketing strategy without breaking the bank.',
    content:
      'Small businesses are the backbone of Indias economy, yet many struggle with digital marketing because they believe it requires big budgets. The truth is that effective digital marketing is about strategy, creativity, and consistency — not budget size. Some of the most successful digital marketing campaigns we have run were for businesses with monthly budgets of 15,000-30,000. The key is focusing on high-impact, low-cost strategies that deliver measurable results.\n\nGoogle Business Profile (GBP) optimization is the single highest-ROI activity for any local business in India. A fully optimized GBP — with accurate information, high-quality photos, regular posts, and active review management — can generate more leads than a paid ad campaign. We have seen businesses go from 10 profile views per month to over 10,000 simply by completing their profile, adding 50+ photos, posting weekly updates, and implementing a review generation system. Best of all, GBP is completely free.\n\nContent marketing is another high-ROI, low-cost strategy. A single well-written, SEO-optimized blog post can generate traffic and leads for years. A small business website with 20-30 targeted blog posts can attract 5,000-10,000 monthly visitors from organic search without any ongoing ad spend. The key is creating content that answers the specific questions your target customers are searching for. Use tools like Googles People Also Ask, AnswerThePublic, and competitor research to identify those questions.\n\nWhatsApp marketing has become an essential channel for Indian businesses of all sizes. Building a WhatsApp broadcast list of interested customers and sharing updates, offers, and useful content achieves open rates of 80-90% — far higher than email marketing. For small businesses, even the free WhatsApp Business app with broadcast lists and quick replies can significantly improve customer communication and drive repeat business without any ad spend.',
    category: 'Business Growth',
    cover_image: 'https://picsum.photos/seed/blog-small-business/800/600',
    author_name: 'Vimal',
    author_image: 'https://ui-avatars.com/api/?name=Vimal&background=2563EB&color=fff&size=200',
    reading_time: 7,
    tags: ['Small Business', 'Digital Marketing', 'Budget Marketing', 'Local SEO', 'WhatsApp Marketing'],
    created_at: '2026-05-08T10:00:00Z',
  },
  {
    id: 'blog-8',
    slug: 'youtube-marketing-for-business-growth',
    title: 'YouTube Marketing: The Complete Playbook for Indian Businesses',
    excerpt:
      'Video is the highest-converting content format. Learn how to leverage YouTube marketing to build brand authority and drive sales.',
    content:
      'YouTube is the worlds second-largest search engine and the most powerful platform for building brand authority through video content. With over 500 million monthly active users in India, YouTube offers an enormous opportunity for businesses to reach, educate, and convert their target audience. Yet most Indian businesses either ignore YouTube entirely or approach it without a strategy.\n\nThe key to YouTube success starts with understanding how the platform works. Unlike social media platforms that reward frequent, short-form content, YouTube rewards watch time and audience retention. The algorithm recommends videos that keep viewers watching longer. This means your content strategy should prioritize quality and depth over frequency. A single well-researched, valuable 10-minute video can outperform ten hastily produced 2-minute videos in terms of long-term views and subscriber growth.\n\nSEO for YouTube is just as important as SEO for Google. YouTube is owned by Google, so many of the same principles apply. Optimize your video titles with target keywords at the beginning, write detailed descriptions (300+ words) that include relevant keywords naturally, use tags effectively, and create custom thumbnails that stand out in search results and suggested videos. End screens and cards should drive viewers to other videos on your channel, increasing overall watch time and channel authority.\n\nFor Indian businesses, the sweet spot on YouTube is educational and how-to content. A real estate agency can create videos about "10 Things to Check Before Buying a Flat in Bangalore." A restaurant can share "How to Make Authentic Hyderabadi Biryani at Home." A financial advisor can explain "Tax Saving Investments for 2026." This type of content builds authority, attracts viewers who are already interested in your space, and naturally positions your business as the go-to expert when those viewers need your services. Consistency matters — publishing one quality video per week is more effective than publishing ten videos in one month and then nothing for three months.',
    category: 'Social Media Tips',
    cover_image: 'https://picsum.photos/seed/blog-youtube/800/600',
    author_name: 'Kavita Sharma',
    author_image: 'https://ui-avatars.com/api/?name=Kavita+Sharma&background=2563EB&color=fff&size=200',
    reading_time: 8,
    tags: ['YouTube Marketing', 'Video Marketing', 'YouTube SEO', 'Content Strategy', 'Video Production'],
    created_at: '2026-04-25T10:00:00Z',
  },
  {
    id: 'blog-9',
    slug: 'linkedin-b2b-lead-generation-strategies',
    title: 'LinkedIn Lead Generation: Proven B2B Strategies That Deliver Results',
    excerpt:
      'Generate high-quality B2B leads consistently with these proven LinkedIn marketing strategies used by top-performing companies.',
    content:
      'LinkedIn has established itself as the premier platform for B2B lead generation, with over 100 million decision-makers active on the platform in India alone. Unlike other social platforms where users are in browsing mode, LinkedIn users are in professional mode — actively seeking business solutions, industry insights, and professional connections. This makes LinkedIn uniquely effective for B2B marketing when approached strategically.\n\nThe foundation of LinkedIn lead generation is a optimized company page and executive profiles. Your company page should clearly communicate your value proposition, showcase client results, and provide multiple paths for prospects to engage. Executive profiles are even more important — decision-makers often research the people behind a company before engaging. We optimize profiles with professional headshots, compelling headlines (not just job titles), detailed experience sections that highlight client results, and regular content publishing that demonstrates thought leadership.\n\nContent is the engine of LinkedIn lead generation. The most effective content types on LinkedIn are: long-form posts (1,500-3,000 characters) that share insights or lessons learned; carousel documents that present data or frameworks in a visual format; video posts featuring expert commentary or behind-the-scenes content; and articles that deeply explore industry topics. The key is providing genuine value without being overly promotional. The 80-20 rule applies here: 80% of your content should educate, inspire, or entertain, while only 20% should directly promote your services.\n\nLinkedIn Ads offer powerful targeting capabilities for B2B marketers. You can target by job title, industry, company size, seniority level, skills, and even specific companies. Sponsored Content works well for promoting valuable content to a targeted audience. Sponsored InMail allows personalized messages directly to decision-maker inboxes. Lead Gen Forms pre-filled with LinkedIn profile data reduce friction and increase conversion rates. For best results, combine organic content (building authority) with targeted ads (accelerating reach) in an integrated strategy. Track metrics like cost per lead, lead quality score, and demo booking rate to continuously optimize your campaigns.',
    category: 'Business Growth',
    cover_image: 'https://picsum.photos/seed/blog-linkedin/800/600',
    author_name: 'Priya Mehta',
    author_image: 'https://ui-avatars.com/api/?name=Priya+Mehta&background=2563EB&color=fff&size=200',
    reading_time: 9,
    tags: ['LinkedIn Marketing', 'B2B Lead Generation', 'LinkedIn Ads', 'Social Selling', 'Business Growth'],
    created_at: '2026-04-18T10:00:00Z',
  },
];
