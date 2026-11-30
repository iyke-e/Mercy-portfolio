export type SectionId =
  | 'hero'
  | 'capabilities'
  | 'formats'
  | 'work'
  | 'about'
  | 'plans'
  | 'contact';

export interface MetricItem {
  value: string;
  label: string;
  detail: string;
}

export interface CapabilityItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  icon:
    | 'videocam-outline'
    | 'sparkles-outline'
    | 'create-outline'
    | 'color-palette-outline'
    | 'trending-up-outline'
    | 'ribbon-outline';
}

export type FormatCategory =
  | 'All'
  | 'On-Camera & Reels'
  | 'Canva Design'
  | 'Writing & Hooks';

export interface ContentFormatItem {
  id: string;
  category: Exclude<FormatCategory, 'All'>;
  tag: string;
  aspectLabel: string;
  title: string;
  hookExample: string;
  summary: string;
  deliverables: string[];
  accentTone: string;
}

export interface CaseStudy {
  id: string;
  monogram: string;
  accentColor: string;
  client: string;
  role: string;
  period: string;
  platforms: string[];
  brief: string;
  approach: string;
  metrics: { value: string; label: string }[];
}

export interface PlanTier {
  id: string;
  name: string;
  description: string;
  pricingNote: string;
  featured?: boolean;
  badge?: string;
  features: string[];
  mailSubject: string;
}

export const PROFILE = {
  name: 'Mercy Bosede Joseph',
  fullName: 'Mercy Bosede Joseph',
  shortName: 'Mercy Joseph',
  monogram: 'MJ',
  title: 'Video Editor & Social Media Manager',
  location: 'Benin City, Edo, Nigeria',
  availability: 'Available for Brand Retainers',
  education: 'B.Sc. Entrepreneurship — Federal University Dutsin-Ma',
  email: 'mikijoseph314@gmail.com',
  phone: '+234 703 366 3648',
  phoneHref: 'tel:+2347033663648',
  whatsappNumber: '2347033663648',
  videoSamplesUrl:
    'https://drive.google.com/drive/folders/16m2XKAIGWy7viXZF98O8a9_AQ7zjHYc_',
  socials: [
    { label: 'Instagram', handle: '@Mercy_jos3ph', url: 'https://instagram.com/Mercy_jos3ph' },
    { label: 'TikTok', handle: '@meeky_j', url: 'https://tiktok.com/@meeky_j' },
    { label: 'LinkedIn', handle: '/in/mercy-jo', url: 'https://www.linkedin.com/in/mercy-jo' },
  ],
};

export function getWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${PROFILE.whatsappNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export const IMPACT_METRICS: MetricItem[] = [
  { value: '+140%', label: 'Instagram Growth', detail: 'Organic reach & audience lift at The Votage' },
  { value: '+55%', label: 'TikTok Growth', detail: 'Platform-native short-form reels & recaps' },
  { value: '+29%', label: 'YouTube Growth', detail: 'Consistent sermon & highlight packaging' },
  { value: '5+', label: 'Platforms Managed', detail: 'IG, TikTok, YouTube, Facebook & X' },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'video-reels',
    number: '01',
    title: 'Reels & Talking-Head Video',
    subtitle: 'Short-form storytelling',
    description:
      'Scripting, filming, and editing crisp vertical reels and talking-head cuts in CapCut & Premiere Pro.',
    highlights: ['Reels & TikTok', 'Talking-Head', 'Premiere Pro'],
    icon: 'videocam-outline',
  },
  {
    id: 'on-camera',
    number: '02',
    title: 'On-Camera Presence & UGC',
    subtitle: 'Natural delivery',
    description:
      'Comfortable in front of the lens as a presenter, host, or UGC voice that builds human trust.',
    highlights: ['On-Camera', 'UGC', 'Presenter'],
    icon: 'sparkles-outline',
  },
  {
    id: 'writing-comms',
    number: '03',
    title: 'Writing & Communication',
    subtitle: 'Clear brand voice',
    description:
      'Scroll-stopping hooks, video scripts, clean captions, and warm community DM communication.',
    highlights: ['Copywriting', 'Scripts', 'Community'],
    icon: 'create-outline',
  },
  {
    id: 'canva-design',
    number: '04',
    title: 'Canva Visual Design',
    subtitle: 'Cohesive visuals',
    description:
      'Clean Canva carousels, reel covers, and reusable story kits aligned with your brand look.',
    highlights: ['Canva', 'Carousels', 'Cover Art'],
    icon: 'color-palette-outline',
  },
  {
    id: 'social-strategy',
    number: '05',
    title: 'Social Media Management',
    subtitle: 'Structured growth',
    description:
      'Content calendars, multi-platform scheduling, active engagement, and analytics-led iteration.',
    highlights: ['Strategy', 'Scheduling', 'Analytics'],
    icon: 'trending-up-outline',
  },
  {
    id: 'creative-reliable',
    number: '06',
    title: 'Creative & Reliable',
    subtitle: 'Dependable partner',
    description:
      'Proactive ideas, dependable turnaround, and genuine curiosity to learn new formats fast.',
    highlights: ['Dependable', 'Fast Learner', 'Proactive'],
    icon: 'ribbon-outline',
  },
];

export const CONTENT_FORMATS: ContentFormatItem[] = [
  {
    id: 'format-1',
    category: 'On-Camera & Reels',
    tag: 'TALKING-HEAD REEL',
    aspectLabel: '9:16 · 30–45s',
    title: 'Founder & Brand Story Explainer',
    hookExample:
      '“Most brands post every day and still get scrolled past — here is the 3-second shift that fixes it.”',
    summary:
      'Natural on-camera delivery paired with rhythmic B-roll cutaways, clean kinetic captions, and a conversational call-to-action built for retention.',
    deliverables: ['On-Camera Presenter', 'CapCut / Premiere Edit', 'Subtitles & Sound Sync'],
    accentTone: '#251F1B',
  },
  {
    id: 'format-2',
    category: 'Canva Design',
    tag: 'CANVA CAROUSEL',
    aspectLabel: '4:5 · 6 Slides',
    title: 'Editorial Educational Swipe Deck',
    hookExample:
      'Clean cover hierarchy, generous whitespace, cohesive brand typography, and a save-worthy final takeaway slide.',
    summary:
      'Reusable Canva templates designed to make complex brand insights feel effortless to read, save, and share across Instagram and LinkedIn.',
    deliverables: ['Canva Brand Kit', 'Cover Thumbnail', 'Reusable Weekly Templates'],
    accentTone: '#231D19',
  },
  {
    id: 'format-3',
    category: 'Writing & Hooks',
    tag: 'COPY & SCRIPTS',
    aspectLabel: 'Captions · Scripts',
    title: 'Hook → Story → Conversation Framework',
    hookExample:
      'Opens with an audience truth, builds clarity in two crisp lines, and closes with a warm prompt that sparks comments.',
    summary:
      'Thoughtful writing and clear communication that keeps video scripts, captions, and DM responses aligned with your brand personality.',
    deliverables: ['3-Second Hooks', 'Voice-Matched Captions', 'Community DM Playbook'],
    accentTone: '#26201C',
  },
  {
    id: 'format-4',
    category: 'On-Camera & Reels',
    tag: 'EVENT & PRODUCTION RECAP',
    aspectLabel: '9:16 · 45–60s',
    title: 'High-Retention Highlight Reel',
    hookExample:
      'Camera-to-cut storytelling: emotional opening beat, crisp audio balance, and platform-native pacing.',
    summary:
      'Filmed on-site or sculpted from raw footage into vertical recaps tailored separately for Instagram Reels, TikTok, and YouTube Shorts.',
    deliverables: ['On-Set Coverage', 'Color & Audio Balance', 'Multi-Platform Cuts'],
    accentTone: '#221C18',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'the-votage',
    monogram: 'TV',
    accentColor: '#1B1613',
    client: 'The Votage',
    role: 'Social Media Manager',
    period: '2026 – Present',
    platforms: ['Instagram', 'TikTok', 'Facebook', 'YouTube', 'X'],
    brief:
      'Led full social presence across 5 platforms with weekly platform-native sermon clips, highlight reels, and recaps.',
    approach:
      'Built an end-to-end content workflow crafting sermon clips, highlight reels, and short-form recaps tailored natively for each platform rather than blindly reposting the same asset everywhere.',
    metrics: [
      { value: '+140%', label: 'Instagram growth' },
      { value: '+55%', label: 'TikTok growth' },
      { value: '+29%', label: 'YouTube growth' },
    ],
  },
  {
    id: 'ilead',
    monogram: 'IL',
    accentColor: '#3B2F27',
    client: 'iLead Impact Academy',
    role: 'Video Editor',
    period: '2026 – Present',
    platforms: ['Short-Form Video', 'Post-Production'],
    brief:
      'Turned raw leadership footage into polished short-form edits with crisp pacing, subtitles, and clean audio.',
    approach:
      'Owned the post-production timeline — tightening pacing, crafting smooth transitions, formatting readable subtitles, and balancing audio clarity on reliable weekly turnarounds.',
    metrics: [
      { value: 'Post-Only', label: 'Dedicated editing pipeline' },
      { value: '100%', label: 'On-schedule delivery' },
    ],
  },
  {
    id: 'only-laurel',
    monogram: 'TL',
    accentColor: '#2B3A32',
    client: 'The Only Laurel',
    role: 'Video Editor & Production Assistant',
    period: '2026 – Present',
    platforms: ['Film', 'On-Set Production', 'Editing'],
    brief:
      'Support both on-set capture and post-production assembly so visual storytelling stays cohesive from camera to final cut.',
    approach:
      'Assisted on set during filming and cut raw footage into structured scenes with close attention to timing, continuity, and balanced audio.',
    metrics: [
      { value: 'On-Set → Cut', label: 'Full production pipeline' },
    ],
  },
  {
    id: 'obs-nysc',
    monogram: 'OBS',
    accentColor: '#4A3828',
    client: 'Orientation Broadcasting Service',
    role: 'Media & Video Documentation · NYSC Camp',
    period: 'Nov 2025',
    platforms: ['Documentation', 'Daily Video'],
    brief:
      'Document fast-moving camp activities and deliver daily broadcast-ready update videos under tight, same-day schedules.',
    approach:
      'Recorded live moments on the ground and collaborated closely with the media team to turn around crisp daily camp recaps without missing a deadline.',
    metrics: [
      { value: 'Same-Day', label: 'Daily recap turnarounds' },
    ],
  },
];

export const VALUES = [
  {
    title: 'Creative',
    detail: 'Fresh angles, scroll-stopping hooks, and clean visual storytelling.',
  },
  {
    title: 'Reliable',
    detail: 'Disciplined calendars, clear communication, and on-time delivery.',
  },
  {
    title: 'Willing to Learn',
    detail: 'Curious about emerging formats, analytics, and your brand’s unique nuance.',
  },
];

export const TOOLS_AND_PLATFORMS = [
  'Instagram',
  'TikTok',
  'YouTube',
  'Facebook',
  'X',
  'Canva',
  'CapCut',
  'Premiere Pro',
  'Talking-Head & UGC',
  'Copywriting',
];

export const PLANS: PlanTier[] = [
  {
    id: 'starter',
    name: 'Starter',
    description:
      'For brands seeking a consistent, polished presence across 1–2 core social platforms.',
    pricingNote: 'Priced per platform & weekly posting volume',
    features: [
      'Monthly content calendar & brand voice alignment',
      'Clean Canva graphics, carousels & cover frames',
      'Caption writing & scheduling across 1–2 platforms',
      'Active comment & DM community engagement',
      'Monthly performance insights summary',
    ],
    mailSubject: 'Starter%20Plan%20Enquiry',
  },
  {
    id: 'growth',
    name: 'Growth',
    description:
      'Full social management plus talking-head reels and short-form video editing — the mix most clients request.',
    pricingNote: 'Priced per platform & monthly video volume',
    featured: true,
    badge: 'Most Requested',
    features: [
      'Everything in Starter',
      'Reels & TikTok editing (CapCut & Premiere Pro)',
      'Talking-head & on-camera content creation',
      'Up to 4 platforms managed & adapted natively',
      'Analytics-driven strategy refinements',
      'Priority turnaround on timely requests',
    ],
    mailSubject: 'Growth%20Plan%20Enquiry',
  },
  {
    id: 'full-production',
    name: 'Full Production',
    description:
      'For events, campaigns, or brands that need on-site camera coverage and complete post-production.',
    pricingNote: 'Scoped per project or monthly retainer',
    features: [
      'Everything in Growth',
      'On-site event, service & brand shoot filming',
      'Light motion graphics, color correction & audio sync',
      'Full-platform coverage (IG, TikTok, FB, YouTube, X)',
    ],
    mailSubject: 'Full%20Production%20Plan%20Enquiry',
  },
];
