export type CertificateCategory =
  | 'Leadership & Volunteering'
  | 'Academic'
  | 'International Participation'
  | 'Sports'
  | 'Professional Development';

export type GalleryCategory =
  | 'Volunteering'
  | 'Leadership'
  | 'University Events'
  | 'Achievements'
  | 'Sports'
  | 'International Events'
  | 'Personal Moments';

export type LeadershipDomain =
  | 'Campus Clubs'
  | 'Events & Career'
  | 'Community Service'
  | 'Sports Leadership';

export interface LeadershipItem {
  id: string;
  role: string;
  organization: string;
  institution: string;
  period: string;
  isCurrent: boolean;
  domain: LeadershipDomain;
  location: string;
  summary: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  imageCaption: string;
  objectPosition?: string;
}

export interface AchievementItem {
  id: string;
  rankBadge: string;
  title: string;
  event: string;
  organization: string;
  date: string;
  location: string;
  narrative: string;
  metrics: { label: string; value: string }[];
  primaryImage: string;
  primaryImageAlt: string;
  primaryObjectPosition?: string;
  secondaryImage?: string;
  secondaryImageAlt?: string;
  secondaryObjectPosition?: string;
  certificateId?: string;
  relatedCertificates?: { label: string; certificateId: string }[];
  visualLayout?: 'portrait-pair' | 'landscape-pair' | 'single';
  secondaryAspectClass?: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  subtitle: string;
  organization: string;
  date: string;
  categories: CertificateCategory[];
  primaryCategory: CertificateCategory;
  image: string;
  aspectRatio: 'landscape' | 'portrait';
  imageFit?: 'contain' | 'cover';
  credentialNote: string;
  signatories?: string;
}

export interface GlobalForumItem {
  id: string;
  index: string;
  title: string;
  host: string;
  location: string;
  date: string;
  role: string;
  distinction?: string;
  story: string;
  themes: string[];
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  certificateId?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  boardOrLocation: string;
  period: string;
  result: string;
  note: string;
}

export interface TrainingItem {
  id: string;
  title: string;
  provider: string;
  dateOrDuration: string;
  distinction: string;
  certificateId?: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  location: string;
  year: string;
  story: string;
  image: string;
  width: number;
  height: number;
  aspectClass: string;
  gridSpanClass: string;
  objectPosition?: string;
  categories: GalleryCategory[];
}

export const PROFILE_DATA = {
  journalTitle: 'THE IMPACT JOURNAL',
  editionLabel: 'EDITION 2026 · VOL. I',
  name: 'TOWFIQUL ALAM',
  headline: 'Leading Through Service. Growing Through Experience.',
  heroDescription:
    'An enthusiastic English undergraduate, volunteer, and student leader passionate about community engagement, meaningful collaboration, and creating positive impact.',
  email: 'towfiqul242-10-101@diu.edu.bd',
  phone: '+8801330662067',
  phoneDisplay: '+880 1330-662067',
  location: 'Daffodil Smart City, Birulia-1216, Savar, Dhaka',
  cvUrl: '/assets/cv/Towfiqul-Alam-CV-2026.pdf',
  heroPortrait: '/assets/profile/towfiqul-main-portrait.jpg',
  formalPortrait: '/assets/profile/towfiqul-formal-portrait.jpg',
  heroCandid: '/assets/volunteering/bnc-2026-conference-dais.jpg',
  languages: [
    { language: 'Bengali', proficiency: 'Native Fluency' },
    { language: 'English', proficiency: 'Academic & Public Speaking' },
    { language: 'Korean', proficiency: 'Conversational Proficiency' },
  ],
  verifiedStats: [
    {
      value: 9,
      suffix: '',
      label: 'Leadership & Volunteer Roles',
      detail: 'Across university clubs, career boards & grassroots initiatives',
    },
    {
      value: 50,
      suffix: '+',
      label: 'Running Event Certificates',
      detail: 'Completed across Bangladesh including 14.64 km Half Marathon',
    },
    {
      value: 8,
      suffix: '+ Yrs',
      label: 'Active Community Service',
      detail: 'Continuous grassroots volunteering with Pradip Sondhani since 2018',
    },
    {
      value: 5,
      suffix: '',
      label: 'Global & National Summits',
      detail: 'Including 3rd Best Presenter at OGCE 2026, UNISSULA Indonesia',
    },
  ],
};

export const ABOUT_STORY = {
  sectionEyebrow: '01 / THE NARRATIVE',
  headline: 'Rooted in literature, shaped by grassroots service, and driven by collective purpose.',
  pullQuote:
    'True leadership begins before you hold a title—it starts the moment you step forward to serve a room, a campus, or a community.',
  chapters: [
    {
      label: 'The Foundation',
      text: 'Long before stepping onto the vibrant campus of Daffodil International University as an English undergraduate, Towfiqul Alam discovered his calling in Nazirpur through Pradip Sondhani—committing himself to community service since 2018. That early experience taught him that empathy, when paired with discipline and clear organization, creates lasting human impact.',
    },
    {
      label: 'Campus Stewardship',
      text: 'From serving simultaneously as Organizing Secretary of the English Language Club and Sports Secretary at Birshrestha Noor Mohammad Public College, he carried that dual spirit of literary expression and athletic discipline to DIU. Today, whether coordinating literary forums as Deputy Organizing Secretary of the DIU English Language Club, guiding global aspirants in the DIU Study Abroad Forum, or facilitating recruitment boards at DIU Job Utsob 2026, he thrives where people and ideas converge.',
    },
    {
      label: 'Voice & Endurance',
      text: 'Beyond organizational desks, Towfiqul tests his voice on international stages—earning Third Best Presenter at UNISSULA Indonesia’s Online Global Cultural Exchange 2026—and tests his resolve on open roads across Bangladesh, having earned more than 50 running event certificates.',
    },
  ],
  identityPillars: [
    {
      number: '01',
      title: 'English Undergraduate at DIU',
      description:
        'Pursuing a Bachelor of Arts in English at Daffodil International University with deep engagement in narrative communication, literary seminars, and bilingual storytelling.',
    },
    {
      number: '02',
      title: 'Grassroots Volunteer Since 2018',
      description:
        'Eight years of sustained community service as a Core Volunteer with Pradip Sondhani in Nazirpur alongside university-wide civic initiatives.',
    },
    {
      number: '03',
      title: 'Student Organization Leader',
      description:
        'Holding executive stewardship across the DIU English Language Club, DIU Study Abroad Forum, and DIU Student Association of Barishal.',
    },
    {
      number: '04',
      title: 'Campus Event Organizer',
      description:
        'Coordinating academic conferences (BNC 2026), large-scale career interview boards (DIU Job Utsob 2026), club enrollment campaigns, and inter-hall tournaments.',
    },
    {
      number: '05',
      title: 'International Public Speaker',
      description:
        'Award-winning presenter recognized internationally at OGCE 2026 (UNISSULA, Indonesia) for structured news narrative presentation and cross-cultural dialogue.',
    },
    {
      number: '06',
      title: 'Endurance Runner & Athlete',
      description:
        'Over 50 running event certificates nationwide, divisional Math Running podium finisher, and active university football and futsal competitor.',
    },
  ],
  coreCompetencies: [
    'Leadership & Team Management',
    'Volunteer Coordination & Engagement',
    'Event Planning & Execution',
    'Public Speaking & Presentation',
    'Public Relations & Interpersonal Communication',
    'Organizational & HR Administration',
    'Verbal & Written Communication',
    'Digital Content Creation (CapCut, InShot, Office)',
  ],
};

export const LEADERSHIP_TIMELINE: LeadershipItem[] = [
  {
    id: 'bnc-2026',
    role: 'Core Volunteer',
    organization: 'BNC 2026 — International Conference on Beyond Nature & Culture',
    institution: 'Department of English, Daffodil International University',
    period: '2026',
    isCurrent: false,
    domain: 'Events & Career',
    location: 'Daffodil Smart City, Dhaka',
    summary:
      'Served on the core organizing team for the International Conference on Beyond Nature and Culture (BNC 2026: Planetary Precarity in Literary and Linguistic Representations), coordinating live session operations, dais logistics, and delegate communications.',
    highlights: [
      'Managed on-ground radio coordination, academic panel transitions, and conference room readiness for scholars and delegates.',
      'Represented the Department of English with poised formal communication, stage presence, and real-time event stewardship.',
    ],
    image: '/assets/volunteering/bnc-2026-conference-dais.jpg',
    imageAlt:
      'Towfiqul Alam speaking at the microphones with organizer radio at the International Conference on Beyond Nature and Culture (BNC 2026), DIU',
    imageCaption:
      'At the conference dais during the International Conference on Beyond Nature and Culture (BNC 2026), Department of English, DIU.',
    objectPosition: 'center center',
  },
  {
    id: 'diu-job-utsob-2026',
    role: 'Interview Board Volunteer',
    organization: 'DIU Job Utsob 2026',
    institution: 'Daffodil International University',
    period: '2026',
    isCurrent: false,
    domain: 'Events & Career',
    location: 'Daffodil Smart City, Dhaka',
    summary:
      'Facilitated live employer interview boards during DIU Job Utsob 2026—bridging corporate recruitment panels and graduating candidates with calm administrative precision.',
    highlights: [
      'Managed candidate queue flow, documentation verification, and direct liaison for visiting HR recruitment panels.',
      'Applied practical HR and organizational communication skills in a high-volume university career fair environment.',
    ],
    image: '/assets/volunteering/diu-job-utsob-interview-board.jpg',
    imageAlt:
      'Towfiqul Alam wearing his volunteer badge and reviewing candidate resumes at a live interview board during DIU Job Utsob 2026',
    imageCaption:
      'Coordinating candidate resumes and facilitating live employer interviews during DIU Job Utsob 2026 at Daffodil International University.',
    objectPosition: 'center 22%',
  },
  {
    id: 'diu-elc',
    role: 'Deputy Organizing Secretary',
    organization: 'DIU English Language Club',
    institution: 'Daffodil International University',
    period: 'Present (Ongoing)',
    isCurrent: true,
    domain: 'Campus Clubs',
    location: 'Daffodil Smart City, Dhaka',
    summary:
      'Helps steer program architecture, member mobilization, and flagship language & literary campaigns for one of Daffodil International University’s most active departmental student organizations.',
    highlights: [
      'Organizes literary workshops, public speaking sessions, club enrollment drives, and inter-departmental competitions.',
      'Mentors junior club volunteers in event execution, team collaboration, and stage management.',
    ],
    image: '/assets/volunteering/diu-club-enrollment-award.jpg',
    imageAlt: 'Towfiqul Alam wearing English club lanyard holding Certificate of Appreciation and Star Crest at DIU',
    imageCaption: 'Explore & Engage: DIU Club Enrollment Campaign recognition from the Office of the Students’ Affairs.',
    objectPosition: 'center 25%',
  },
  {
    id: 'diu-study-abroad-forum',
    role: 'Executive Member',
    organization: 'DIU Study Abroad Forum',
    institution: 'Daffodil International University',
    period: 'Present (Ongoing)',
    isCurrent: true,
    domain: 'Campus Clubs',
    location: 'Daffodil Smart City, Dhaka',
    summary:
      'Contributes to global mobility awareness on campus by organizing international scholarship briefings, exchange guidance sessions, and peer mentorship for globally minded DIU students.',
    highlights: [
      'Supports outreach for international academic exchange programs, seminars, and student readiness workshops.',
      'Connects peers with global learning opportunities informed by his own cross-border exchange participation.',
    ],
    image: '/assets/events/nsu-language-league-campus.jpg',
    imageAlt: 'Towfiqul Alam representing DIU at inter-university international language competition',
    imageCaption: 'Championing global academic exposure and inter-university representation.',
    objectPosition: 'center 20%',
  },
  {
    id: 'pradip-sondhani',
    role: 'Core Volunteer',
    organization: 'Pradip Sondhani',
    institution: 'Community Youth & Social Welfare Initiative',
    period: '2018 – Present',
    isCurrent: true,
    domain: 'Community Service',
    location: 'Nazirpur, Barishal Division',
    summary:
      'His longest-running service commitment—eight+ consecutive years as a grassroots Core Volunteer dedicating time to community welfare, youth mobilization, and local social support in Nazirpur.',
    highlights: [
      'Sustained community engagement spanning secondary school, college, and university years (2018–Present).',
      'Collaborates with local youth volunteers to organize grassroots outreach and community solidarity drives.',
    ],
    image: '/assets/volunteering/pradip-sondhani-volunteers.jpg',
    imageAlt:
      'Towfiqul Alam in an orange high-visibility volunteer vest alongside fellow Pradip Sondhani youth volunteers in Nazirpur',
    imageCaption:
      'On-ground community service with fellow Pradip Sondhani youth volunteers in Nazirpur, Barishal Division (2018–Present).',
    objectPosition: '18% center',
  },
  {
    id: 'diu-barishal-association',
    role: 'Sports Secretary',
    organization: 'DIU Student Association of Barishal',
    institution: 'Daffodil International University',
    period: 'Present (Ongoing)',
    isCurrent: true,
    domain: 'Sports Leadership',
    location: 'Daffodil Smart City, Dhaka',
    summary:
      'Leads athletic programming, tournament squads, and regional student fellowship for students from Barishal Division studying at Daffodil International University.',
    highlights: [
      'Organizes friendly matches, tournament registrations, team kits, and community bonding through sports.',
      'Fosters camaraderie and active wellness among hundreds of regional students on campus.',
    ],
    image: '/assets/volunteering/diu-barishal-sports-secretary.jpg',
    imageAlt:
      'Towfiqul Alam standing on the turf pitch wearing the official DIU Barishal jersey as Sports Secretary of the DIU Student Association of Barishal',
    imageCaption:
      'Wearing the official DIU Barishal jersey on the floodlit pitch as Sports Secretary of the DIU Student Association of Barishal.',
    objectPosition: 'center 42%',
  },
  {
    id: 'diu-intra-hall-2025',
    role: 'Core Volunteer',
    organization: 'Intra Hall Sports Tournament & Cultural Competition',
    institution: 'Daffodil International University',
    period: '2025',
    isCurrent: false,
    domain: 'Sports Leadership',
    location: 'Daffodil Smart City, Dhaka',
    summary:
      'Coordinated match-day operations, fixture scheduling, and cultural evening logistics for residential hall students across Daffodil International University in 2025.',
    highlights: [
      'Bridged athletic tournament refereeing/field logistics and cultural showcase stage management.',
      'Ensured fair play, punctual scheduling, and vibrant residential hall participation.',
    ],
    image: '/assets/achievements/english-futsal-tournament-trophies.jpg',
    imageAlt: 'Golden tournament trophies and #18 DIU jersey from university sports competitions',
    imageCaption: 'University tournament trophies and #18 Daffodil International University match kit.',
    objectPosition: 'center 35%',
  },
  {
    id: 'bnmpc-elc',
    role: 'Former Organizing Secretary',
    organization: 'BNMPC English Language Club',
    institution: 'Birshrestha Noor Mohammad Public College',
    period: '2022 – 2024',
    isCurrent: false,
    domain: 'Campus Clubs',
    location: 'Peelkhana, Dhaka',
    summary:
      'Directed club operations, language festivals, and intra-college public speaking initiatives at one of Dhaka’s premier colleges during his Higher Secondary years.',
    highlights: [
      'Led volunteer committees for English language competitions, debate/presentation drills, and student orientation.',
      'Laid the organizational foundation for his subsequent university-level leadership in English literary forums.',
    ],
    image: '/assets/events/nsu-language-league-campus.jpg',
    imageAlt: 'Towfiqul Alam holding English/Bangla literary competition credentials',
    imageCaption: 'Continuing a multi-year dedication to English language clubs and literary competition.',
    objectPosition: 'center 20%',
  },
  {
    id: 'bnmpc-sports-club',
    role: 'Former Sports Secretary',
    organization: 'BNMPC Sports Club',
    institution: 'Birshrestha Noor Mohammad Public College',
    period: '2022 – 2024',
    isCurrent: false,
    domain: 'Sports Leadership',
    location: 'Peelkhana, Dhaka',
    summary:
      'Spearheaded student athletics, inter-house sports logistics, and team coordination at Birshrestha Noor Mohammad Public College across the 2022–2024 term.',
    highlights: [
      'Managed equipment, match schedules, and student athlete participation across major college sporting events.',
      'Balanced dual executive roles across both the Sports Club and English Language Club while achieving GPA 4.83/5.00.',
    ],
    image: '/assets/achievements/boa-marathon-2024-finisher.jpg',
    imageAlt: 'Towfiqul Alam celebrating with his BOA Marathon 2024 finisher medal and Bangladesh headband',
    imageCaption:
      'Athletic leadership backed by endurance running milestones—finishing the BOA Marathon 2024 (10KM Open, Chip Time 1:06:20).',
    objectPosition: 'center center',
  },
];

export const ACHIEVEMENTS_DATA: AchievementItem[] = [
  {
    id: 'ogce-third-best-presenter',
    rankBadge: 'INTERNATIONAL HONOR · 3RD PLACE',
    title: 'Third Best Presenter — Online Global Cultural Exchange (OGCE) 2026',
    event: 'News Narrative Project Presentation',
    organization: 'Universitas Islam Sultan Agung (UNISSULA), Indonesia',
    date: '26 – 31 October 2026',
    location: 'Semarang, Indonesia (Virtual Global Exchange)',
    narrative:
      'Competing alongside international university delegates under the theme “Building Our Future Together: Empowering Youth for Inclusive, Safe, Resilient, and Sustainable Communities,” Towfiqul earned 3rd Place in the Best Presenter category for his compelling News Narrative Project Presentation—awarded jointly by UNISSULA’s English Literature Department and Office of International Affairs.',
    metrics: [
      { label: 'Award Tier', value: '3rd Best Presenter' },
      { label: 'Presentation Track', value: 'News Narrative Project' },
      { label: 'Host Institution', value: 'UNISSULA, Indonesia' },
    ],
    primaryImage: '/assets/certificates/ogce-2026-best-presenter-unissula.jpg',
    primaryImageAlt: 'Official UNISSULA Certificate of Achievement awarding Towfiqul Alam 3rd Place in Best Presenter category at OGCE 2026',
    primaryObjectPosition: 'center center',
    certificateId: 'cert-ogce-best-presenter',
  },
  {
    id: 'running-50-plus-certificates',
    rankBadge: 'NATIONAL ENDURANCE MILESTONE · 50+ EVENTS',
    title: '50+ Running Event Certificates Completed Across Bangladesh',
    event: 'Featured: Turkish Airlines ActivePulse International Half Marathon 2026',
    organization: 'ActivePulse Bangladesh · AIMS & World Athletics Certified Course',
    date: 'Ongoing Milestone (Featured Race: 18 September 2026)',
    location: 'Hatirjheel, Dhaka & Nationwide Circuits',
    narrative:
      'Endurance running is Towfiqul’s living discipline. Having earned over 50 official running event certificates across Bangladesh, his verified race record includes the AIMS-certified 14.64 KM Turkish Airlines ActivePulse International Half Marathon 2026 (02:04:22, 267th of 1,037), the AIMS-certified Dhaka International Marathon 2025 (10K in 01:08:25), the Bangladesh Olympic Association BOA Marathon 2024 (10K in 01:06:20), a Top 7% finish at the Inspiring Bangladesh Family Run 2024 (136th of 2,077), the One Run International Half Marathon 2025 (10K), and the 53.3 KM Victory Challenge 2023.',
    metrics: [
      { label: 'Verified Runs', value: '50+ Certificates' },
      { label: 'Featured Distance', value: '14.64 KM (02:04:22)' },
      { label: 'Overall Placement', value: '267 / 1,037 Runners' },
    ],
    primaryImage: '/assets/achievements/half-marathon-action-run.jpg',
    primaryImageAlt: 'Towfiqul Alam running mid-stride wearing Bib 31586 at Turkish Airlines ActivePulse International Half Marathon 2026',
    primaryObjectPosition: 'center 18%',
    secondaryImage: '/assets/achievements/boa-marathon-2024-finisher.jpg',
    secondaryImageAlt:
      'Towfiqul Alam with arms outstretched wearing his Bangladesh flag headband and BOA Marathon 2024 finisher medal in front of the Bangladesh Olympic Association backdrop',
    secondaryObjectPosition: 'center center',
    secondaryAspectClass: 'aspect-square',
    certificateId: 'cert-half-marathon-2026',
    relatedCertificates: [
      { label: 'Dhaka Int’l Marathon 10K (2025)', certificateId: 'cert-dhaka-intl-marathon-2025' },
      { label: 'BOA Olympic Marathon 10K (2024)', certificateId: 'cert-boa-marathon-2024' },
      { label: 'Family Run 7.5K · Top 7% (2024)', certificateId: 'cert-family-run-2024' },
      { label: 'One Run Int’l 10K (2025)', certificateId: 'cert-one-run-2025' },
      { label: 'Victory Challenge 53.3KM (2023)', certificateId: 'cert-victory-challenge-2023' },
      { label: 'July Memorial DIU 7.5K (2024)', certificateId: 'cert-july-memorial-diu-2024' },
    ],
  },
  {
    id: 'math-running-second-runner-up',
    rankBadge: 'DIVISIONAL PODIUM · 2ND RUNNER-UP',
    title: 'Second Runner-Up — Math Running Competition, Barishal Division',
    event: 'Divisional Analytical & Athletic Competition + University Sports Honors',
    organization: 'Barishal Division & DIU Departmental Tournaments',
    date: 'Divisional Honor & 2025–2026 Campus Finals',
    location: 'Barishal Division & Daffodil Smart City',
    narrative:
      'Combining rapid analytical thinking under physical pressure, Towfiqul captured Second Runner-Up honors at the Math Running Competition in Barishal Division. That competitive spirit continues on university grounds—celebrating podium finishes including Runner-Up trophies in the DIU English Futsal Tournament 2026 and ELC departmental football championships.',
    metrics: [
      { label: 'Divisional Rank', value: 'Second Runner-Up' },
      { label: 'Region', value: 'Barishal Division' },
      { label: 'Campus Athletics', value: 'Futsal & ELC Cup Runner-Up' },
    ],
    primaryImage: '/assets/achievements/diu-elc-football-trophy.jpg',
    primaryImageAlt: 'Towfiqul Alam holding golden DIU trophy and wearing runner-up medal in ELC #18 jersey',
    primaryObjectPosition: 'center 18%',
    secondaryImage: '/assets/achievements/english-futsal-tournament-trophies.jpg',
    secondaryImageAlt: 'Three golden trophies from English Futsal Tournament 2026 displayed beneath #18 DIU jersey',
    secondaryObjectPosition: 'center 45%',
  },
  {
    id: 'personal-achievement-panel-medals-trophies',
    rankBadge: 'PHYSICAL ARCHIVE · MEDALS & TROPHIES',
    title: 'Personal Achievement Panel — Medal Wall, Crests & Athletic Trophies',
    event: 'Marathon Finisher Medals, Tournament Cups & SM Rising Star',
    organization: 'Nationwide Running Events, Campus Tournaments & SM Rising Star',
    date: '2021 – 2026 Collection',
    location: 'Personal Archive, Dhaka & Barishal',
    narrative:
      'A living visual record of years of dedication on the road and the field—featuring Towfiqul’s custom TOWFIQUL medal hanger lined with official marathon ribbons (including Independence Day Run, Family Run, BOA Marathon, and Half Marathon medals), rows of tournament trophies and award crests, and custom SM Rising Star match bats bearing the motto “জিতব নয়তো শিখব.”',
    metrics: [
      { label: 'Medal Collection', value: '50+ Running Finishes' },
      { label: 'Trophy Showcase', value: 'Cups & Award Crests' },
      { label: 'Club Spirit', value: 'SM Rising Star (#18)' },
    ],
    visualLayout: 'landscape-pair',
    primaryImage: '/assets/achievements/achievement-panel-medals-portrait.jpg',
    primaryImageAlt:
      'Towfiqul Alam wearing finisher medals in front of his custom TOWFIQUL medal rack, award crests, trophies, and cricket bats',
    primaryObjectPosition: 'center center',
    secondaryImage: '/assets/achievements/achievement-panel-rising-star.jpg',
    secondaryImageAlt:
      'Towfiqul Alam in SM Rising Star jersey pointing to the club crest beside his marathon medal rack, trophies, and custom TOWFIQUL and CHIKU 18 bats',
    secondaryObjectPosition: 'center center',
  },
];

export const CERTIFICATE_CATEGORIES: ('All' | CertificateCategory)[] = [
  'All',
  'Leadership & Volunteering',
  'Academic',
  'International Participation',
  'Sports',
  'Professional Development',
];

export const CERTIFICATES_VAULT: CertificateItem[] = [
  {
    id: 'cert-ogce-best-presenter',
    title: '3rd Place — Best Presenter Category (OGCE 2026)',
    subtitle: 'Certificate of Achievement · News Narrative Project Presentation',
    organization: 'English Literature Dept. & Office of International Affairs, UNISSULA, Indonesia',
    date: '26–31 October 2026',
    primaryCategory: 'International Participation',
    categories: ['International Participation', 'Academic'],
    image: '/assets/certificates/ogce-2026-best-presenter-unissula.jpg',
    aspectRatio: 'landscape',
    credentialNote:
      'Awarded in recognition of achieving 3rd place in the Best Presenter category at the Online Global Cultural Exchange (OGCE) 2026.',
    signatories: 'Nailil Muna, S.S., M.A. (Head of English Literature Dept.) & Rio Luhung Pribadi, S.Pd. (Head of Office of International Affairs)',
  },
  {
    id: 'cert-ogce-participation',
    title: 'Online Global Cultural Exchange (OGCE) 2026',
    subtitle: 'Certificate of Participation · Building Our Future Together',
    organization: 'Universitas Islam Sultan Agung (UNISSULA), Indonesia',
    date: '26–31 October 2026',
    primaryCategory: 'International Participation',
    categories: ['International Participation'],
    image: '/assets/certificates/ogce-2026-participation-unissula.jpg',
    aspectRatio: 'landscape',
    credentialNote:
      'Recognizes active cross-cultural participation under the theme “Empowering Youth for Inclusive, Safe, Resilient, and Sustainable Communities.”',
    signatories: 'Nailil Muna, S.S., M.A. & Rio Luhung Pribadi, S.Pd.',
  },
  {
    id: 'cert-yunet-summit-2025',
    title: 'YUNet International Youth Upskill Summit 2025',
    subtitle: 'Certificate of Participation · World Youth Skills Day Celebration',
    organization: 'Youth Upskill Network (YUNet)',
    date: '18 July 2025',
    primaryCategory: 'International Participation',
    categories: ['International Participation', 'Leadership & Volunteering'],
    image: '/assets/certificates/yunet-youth-upskill-summit-2025.jpg',
    aspectRatio: 'landscape',
    credentialNote:
      'Presented in recognition of dedication to learning, upskilling, and contributing to global youth empowerment during World Youth Skills Day.',
    signatories: 'Md. Altamis Nabil (Co-Founder & CEO, YUNet) & Mahir Ashef (Co-Founder & COO, YUNet)',
  },
  {
    id: 'cert-half-marathon-2026',
    title: 'Turkish Airlines ActivePulse International Half Marathon 2026',
    subtitle: 'Certificate of Completion · 14.64 KM (02:04:22 · Rank 267/1037)',
    organization: 'ActivePulse Bangladesh & Turkish Airlines (AIMS Certified)',
    date: '18 September 2026',
    primaryCategory: 'Sports',
    categories: ['Sports', 'International Participation'],
    image: '/assets/certificates/turkish-airlines-half-marathon-2026.jpg',
    aspectRatio: 'landscape',
    credentialNote:
      'Officially completed 14.64 KM at Hatirjheel, Dhaka on an AIMS & World Athletics measured course. Overall Placement: 267 out of 1,037; Gender Rank: 254.',
    signatories: 'İslam Güre (Country Manager, Turkish Airlines), Md. Tanvir Hasan & Morsaline Ahmmed (ActivePulse Bangladesh)',
  },
  {
    id: 'cert-dhaka-intl-marathon-2025',
    title: 'Dhaka International Marathon 2025 (10K General)',
    subtitle: 'Certificate of Completion · Chip Time 01:08:25 · Rank 471 / 2,511',
    organization: 'Dhaka International Marathon · Bangladesh Army & AIMS Certified',
    date: '8 February 2025',
    primaryCategory: 'Sports',
    categories: ['Sports', 'International Participation'],
    image: '/assets/certificates/dhaka-international-marathon-2025.jpg',
    aspectRatio: 'landscape',
    credentialNote:
      'Completed the 10K General category at 300 Feet, Purbachal, Dhaka on an AIMS & World Athletics certified course with a chip time of 01:08:25 (Overall Rank: 471 out of 2,511; Gender Rank: 440 out of 2,303).',
    signatories: 'Brigadier General Md Humayun Kabir, SUP (BAR), SPP, ndc, psc (Race Director)',
  },
  {
    id: 'cert-boa-marathon-2024',
    title: 'BOA Marathon 2024 (10KM Open)',
    subtitle: 'Certificate of Completion · Chip Time 1:06:20 · Rank 412 / 2,678',
    organization: 'Bangladesh Olympic Association (BOA) & AIMS',
    date: '20 December 2024',
    primaryCategory: 'Sports',
    categories: ['Sports'],
    image: '/assets/certificates/boa-marathon-2024.jpg',
    aspectRatio: 'landscape',
    credentialNote:
      'Completed the BOA Marathon 2024 10KM Open at Jolshiri Abashon, Dhaka with Chip Time 1:06:20 and Gun Time 1:06:39.2 (Overall Placement: 412th of 2,678; General Male 14–49: 362nd of 2,322).',
    signatories: 'Brigadier General Md Humayun Kabir, SUP (BAR), SPP, ndc, psc (Race Director)',
  },
  {
    id: 'cert-bakemans-language-league',
    title: 'Bakeman’s 4th International Language League',
    subtitle: 'Tertiary-Level Divisional Selection Round · English/Bangla Short Story',
    organization: 'Department of English and Modern Languages, North South University',
    date: 'Divisional Selection Round',
    primaryCategory: 'Academic',
    categories: ['Academic', 'International Participation'],
    image: '/assets/certificates/bakemans-4th-international-language-league-nsu.jpg',
    aspectRatio: 'landscape',
    credentialNote:
      'Certifies participation in the Divisional Selection Round in the English/Bangla Short Story competition at the Tertiary level at North South University.',
    signatories: 'Dr. Nazia Manzoor (Associate Professor and Chair, DEML, North South University)',
  },
  {
    id: 'cert-goedu-basic-grammar',
    title: 'Basic English Grammar (With Distinction)',
    subtitle: 'Certificate of Achievement · GoEdu.ac, Skill Jobs & HRDI',
    organization: 'GoEdu.ac (in association with Skill Jobs & HRDI)',
    date: '15 April 2025',
    primaryCategory: 'Academic',
    categories: ['Academic', 'Professional Development'],
    image: '/assets/certificates/goedu-basic-english-grammar-2025.jpg',
    aspectRatio: 'landscape',
    credentialNote:
      'Awarded with distinction for successfully completing the Basic English Grammar course on GoEdu.ac in association with Skill Jobs & HRDI.',
    signatories: 'Professor Dr. Binoy Barman (Course Instructor)',
  },
  {
    id: 'cert-wadhwani-jobready',
    title: 'JobReady – Employability Skills (79 Hours)',
    subtitle: 'Certificate of Completion · In-Class & Online Learning',
    organization: 'Wadhwani Foundation & Daffodil International University',
    date: '18 April 2025',
    primaryCategory: 'Professional Development',
    categories: ['Professional Development'],
    image: '/assets/certificates/wadhwani-jobready-employability-2025.jpg',
    aspectRatio: 'landscape',
    credentialNote:
      'Confirms successful completion of 79 hours of intensive employability, workplace communication, and professional readiness training.',
    signatories: 'Ajay Kela (CEO, Wadhwani Foundation)',
  },
  {
    id: 'cert-goedu-figurative-language',
    title: 'Figurative Language Mastery (With Distinction)',
    subtitle: 'Certificate of Achievement · GoEdu.ac, Skill Jobs & HRDI',
    organization: 'GoEdu.ac (in association with Skill Jobs & HRDI)',
    date: '24 August 2024',
    primaryCategory: 'Academic',
    categories: ['Academic', 'Professional Development'],
    image: '/assets/certificates/goedu-figurative-language-mastery-2024.jpg',
    aspectRatio: 'landscape',
    credentialNote:
      'Awarded with distinction for successfully completing Figurative Language Mastery on GoEdu.ac in association with Skill Jobs & HRDI.',
    signatories: 'Ms. Farjana Yesmin (Course Instructor)',
  },
  {
    id: 'cert-diu-club-enrollment-campaign',
    title: 'Explore & Engage: DIU Club Enrollment Campaign',
    subtitle: 'Framed Certificate of Appreciation & Star Crest Presentation',
    organization: 'Office of the Students’ Affairs, Daffodil International University',
    date: 'Fall 2025',
    primaryCategory: 'Leadership & Volunteering',
    categories: ['Leadership & Volunteering'],
    image: '/assets/volunteering/diu-club-enrollment-award.jpg',
    aspectRatio: 'portrait',
    imageFit: 'cover',
    credentialNote:
      'On-campus presentation of the framed Certificate of Appreciation and Star Crest recognizing student club leadership during the Fall 2025 DIU Club Enrollment Campaign at Knowledge Tower, Birulia.',
    signatories: 'Office of the Students’ Affairs, Daffodil International University',
  },
  {
    id: 'cert-industry-academia-2025',
    title: 'Industry–Academia Collaboration Summit 2025',
    subtitle: 'Certificate of Participation · Career Development Center & HR',
    organization: 'Daffodil International University (CDC, HR & Office of Students’ Affairs)',
    date: '12–13 July 2025',
    primaryCategory: 'Professional Development',
    categories: ['Professional Development', 'Leadership & Volunteering'],
    image: '/assets/certificates/industry-academia-summit-2025.jpg',
    aspectRatio: 'landscape',
    credentialNote:
      'Two-day summit uniting university leadership, industry executives, and student representatives at Daffodil International University.',
    signatories: 'Manjurul Haque Khan (Director, CDC) & Anubhab Rahman (Director, HR, Daffodil Family)',
  },
  {
    id: 'cert-family-run-2024',
    title: 'Inspiring Bangladesh Family Run 2024 (7.5K)',
    subtitle: 'Certificate of Completion · Time 00:47:46 · Top 7% (Rank 136 / 2,077)',
    organization: 'Inspiring Bangladesh Ltd. · Powered by Sprint & World Sports Alliance',
    date: '15 November 2024',
    primaryCategory: 'Sports',
    categories: ['Sports'],
    image: '/assets/certificates/inspiring-bangladesh-family-run-2024.jpg',
    aspectRatio: 'landscape',
    credentialNote:
      'Completed the 7.5K Sprint at the Inspiring Bangladesh Family Run 2024 (in association with Fresh Anonna) in 00:47:46, placing 136th overall out of 2,077 runners (Gender Rank: 134 out of 1,573).',
    signatories: 'H.E. Prof. Dr. Zahid Haque, Ashwani Nayar, Imran Fahad, Firoze Mohammad & Kazi Md. Mohiuddin',
  },
  {
    id: 'cert-one-run-2025',
    title: 'One Run International Half Marathon 2025 (10 KM)',
    subtitle: 'Certificate of Appreciation · Chip Time 01:18:26 · Rank 128 / 349',
    organization: 'One Run International Half Marathon · Hero League & GamePlay Limited',
    date: '24 May 2025',
    primaryCategory: 'Sports',
    categories: ['Sports', 'International Participation'],
    image: '/assets/certificates/one-run-international-half-marathon-2025.jpg',
    aspectRatio: 'portrait',
    imageFit: 'contain',
    credentialNote:
      'Recognized for completing the 10 KM category at the One Run International Half Marathon on 24 May 2025 with Chip Time 01:18:26 (Overall Rank: 128 out of 349; Gender Rank: 116 out of 318).',
    signatories: 'K. Shoigu (Chairman, Organizing Committee) & Faisal Md. Titumir (Chairman, Local Organizer, GamePlay Limited)',
  },
  {
    id: 'cert-july-memorial-diu-2024',
    title: 'July Memorial Mini Marathon — March for Martyrs (7.5 KM)',
    subtitle: 'Certificate of Achievement · Tribute to July–August 2024 Student Movement',
    organization: 'Daffodil International University (SBSF & Yunus Social Business Centre)',
    date: '21 October 2024',
    primaryCategory: 'Sports',
    categories: ['Sports', 'Leadership & Volunteering'],
    image: '/assets/certificates/july-memorial-mini-marathon-diu-2024.jpg',
    aspectRatio: 'landscape',
    credentialNote:
      'Completed the 7.5 km July Memorial Mini Marathon – March for Martyrs at Daffodil International University in tribute to the student movement of July–August 2024.',
    signatories: 'Md. Kamruzzaman (Convener, SBSF, DIU) & Prof. Dr. Mohammed Masum Iqbal (Dean, FBE & Director, YSBC, DIU)',
  },
  {
    id: 'cert-victory-challenge-2023',
    title: 'Inspiring Bangladesh Victory Challenge 2023 (53.3 KM)',
    subtitle: 'Certificate of Completion · Endurance Challenger (Running, Cycling, Swimming)',
    organization: 'Inspiring Bangladesh Ltd. & DOUR (Supported by Embassy of UAE & GEN Bangladesh)',
    date: '2023',
    primaryCategory: 'Sports',
    categories: ['Sports'],
    image: '/assets/certificates/victory-challenge-53km-2023.jpg',
    aspectRatio: 'portrait',
    imageFit: 'contain',
    credentialNote:
      'Successfully finished as a Challenger covering 53.3 KM across running, cycling, and swimming in the Inspiring Bangladesh Victory Challenge 2023 supporting SDG Goal 3.',
    signatories: 'Imran Fahad (Founder & CEO, Inspiring Bangladesh Ltd.) & Abid Alam Chowdhury (Founder & CEO, DOUR)',
  },
  {
    id: 'cert-independence-day-26km-2025',
    title: 'Independence Day Virtual Run 2025 (26 KM)',
    subtitle: 'Certificate of Achievement · E-Bib #RFH-016',
    organization: 'Run for Happiness (Powered by Fuel Hydration Powder)',
    date: 'March 2025',
    primaryCategory: 'Sports',
    categories: ['Sports'],
    image: '/assets/certificates/independence-day-26km-virtual-run-2025.jpg',
    aspectRatio: 'landscape',
    credentialNote:
      'Completed the 26 KM distance run (E-Bib Number RFH-016) in the Independence Day Virtual Run 2025 organized by Run for Happiness.',
    signatories: 'Md. Alif Hossen (Advisor) & Amir Hamza (Race Director)',
  },
  {
    id: 'cert-independence-run-2025',
    title: 'Hero Inspiring Bangladesh Independence Run 2025',
    subtitle: 'Certificate of Completion · In Association with Lotto (Virtual)',
    organization: 'Inspiring Bangladesh Ltd. · World Sports Alliance & Hero',
    date: '2025',
    primaryCategory: 'Sports',
    categories: ['Sports'],
    image: '/assets/certificates/independence-run-2025-hero-lotto.jpg',
    aspectRatio: 'landscape',
    credentialNote:
      'Officially completed the Hero Inspiring Bangladesh Independence Run 2025 in association with Lotto.',
    signatories: 'H.E. Prof. Dr. Zahid Haque, Abdul Musabbir Ahmad, Imran Fahad, Kazi Abrar Islam & Farzana Faiza',
  },
  {
    id: 'cert-playrun-half-marathon-2024',
    title: 'PlayRun Half Marathon 2024 (10 KM Virtual Run)',
    subtitle: 'Certificate of Completion · 10KM Certified',
    organization: 'Play Run',
    date: '2024',
    primaryCategory: 'Sports',
    categories: ['Sports'],
    image: '/assets/certificates/playrun-half-marathon-10km-2024.jpg',
    aspectRatio: 'landscape',
    credentialNote:
      'Completed the 10 KM Virtual Run in the PlayRun Half Marathon 2024.',
    signatories: 'Jahirul Islam (Race Coordinator & Director)',
  },
  {
    id: 'cert-saint-martin-9km',
    title: 'Saint Martin Island 9KM Virtual Run',
    subtitle: 'Certificate of Completion · Bib #ST-250253',
    organization: 'Challenger · Powered by ELAVEN',
    date: '2025',
    primaryCategory: 'Sports',
    categories: ['Sports'],
    image: '/assets/certificates/saint-martin-island-9km-virtual-run.jpg',
    aspectRatio: 'landscape',
    credentialNote:
      'Completed 9 KM (Bib Number ST-250253) in the Saint Martin Island Virtual Run powered by ELAVEN.',
    signatories: 'Mahdi Hasan Sarker (Certified & Endorsed By)',
  },
  {
    id: 'cert-bd-football-10k-2024',
    title: 'Running for Bangladesh Football 10K VR 2024',
    subtitle: 'Certificate of Achievement · 10K Virtual Run',
    organization: 'Run For Happiness',
    date: '2024',
    primaryCategory: 'Sports',
    categories: ['Sports'],
    image: '/assets/certificates/running-for-bangladesh-football-10k-2024.jpg',
    aspectRatio: 'landscape',
    credentialNote:
      'Finished the Running for Bangladesh Football 10K Virtual Run 2024 organized by Run For Happiness.',
    signatories: 'Advisor & Run Coordinator, Run For Happiness',
  },
  {
    id: 'cert-tourist-corner-5k',
    title: 'Tourist Corner Bangladesh 5K Virtual Run',
    subtitle: 'Certificate of Completion · Time 57:00 · Bib #1012',
    organization: 'City Run',
    date: '5K Finisher Archive',
    primaryCategory: 'Sports',
    categories: ['Sports'],
    image: '/assets/certificates/tourist-corner-bangladesh-5k-run.jpg',
    aspectRatio: 'landscape',
    credentialNote:
      'Officially completed the Tourist Corner Bangladesh 5K Virtual Run organized by City Run with a finishing time of 57:00 (Bib: 1012).',
    signatories: 'Founder & CEO, City Run',
  },
];

export const GLOBAL_EXPOSURE_DATA: GlobalForumItem[] = [
  {
    id: 'global-ogce-unissula',
    index: 'DISPATCH 01',
    title: 'Online Global Cultural Exchange 2026',
    host: 'Universitas Islam Sultan Agung (UNISSULA)',
    location: 'Semarang, Indonesia (International Exchange)',
    date: '26 – 31 October 2026',
    role: 'International Delegate & Award-Winning Presenter',
    distinction: '3rd Place — Best Presenter Category',
    story:
      'Represented Bangladesh in a week-long international academic and cultural exchange convened by UNISSULA’s English Literature Department and Office of International Affairs. Delivered a standout News Narrative Project Presentation focused on youth empowerment and resilient communities, earning Third Best Presenter honors.',
    themes: ['Cross-Cultural Dialogue', 'News Narrative Presentation', 'Sustainable Communities'],
    image: '/assets/certificates/ogce-2026-best-presenter-unissula.jpg',
    imageAlt: 'UNISSULA OGCE 2026 Certificate of Achievement',
    imageCaption: 'Official recognition from Universitas Islam Sultan Agung (UNISSULA), Indonesia.',
    certificateId: 'cert-ogce-best-presenter',
  },
  {
    id: 'global-bakemans-league',
    index: 'DISPATCH 02',
    title: 'Bakeman’s 4th International Language League',
    host: 'Department of English & Modern Languages, North South University',
    location: 'Bashundhara, Dhaka',
    date: 'Tertiary Divisional Selection Round',
    role: 'Tertiary-Level Literary Competitor',
    distinction: 'English / Bangla Short Story Selection Round',
    story:
      'Competed at the tertiary university level in the English/Bangla Short Story category at North South University—bringing creative narrative craft from his English studies into an international-standard collegiate language arena.',
    themes: ['Bilingual Creative Writing', 'Short Story Craft', 'Inter-University Representation'],
    image: '/assets/events/nsu-language-league-campus.jpg',
    imageAlt: 'Towfiqul Alam at North South University holding his Bakeman’s 4th International Language League certificate',
    imageCaption: 'On campus at North South University following the Divisional Selection Round.',
    certificateId: 'cert-bakemans-language-league',
  },
  {
    id: 'global-yunet-summit',
    index: 'DISPATCH 03',
    title: 'YUNet International Youth Upskill Summit 2025',
    host: 'Youth Upskill Network (YUNet) · World Youth Skills Day',
    location: 'Virtual International Summit',
    date: '18 July 2025',
    role: 'Youth Delegate',
    story:
      'Joined youth leaders and change-makers across borders in celebration of World Youth Skills Day, engaging with sessions on future-ready leadership, digital collaboration, and youth-led social impact.',
    themes: ['World Youth Skills Day', 'Global Youth Empowerment', 'Future Readiness'],
    image: '/assets/certificates/yunet-youth-upskill-summit-2025.jpg',
    imageAlt: 'YUNet International Youth Upskill Summit 2025 Certificate',
    imageCaption: 'World Youth Skills Day international upskilling initiative.',
    certificateId: 'cert-yunet-summit-2025',
  },
  {
    id: 'global-industry-academia',
    index: 'DISPATCH 04',
    title: 'Industry–Academia Collaboration Summit 2025',
    host: 'Career Development Center (CDC) & HR, Daffodil International University',
    location: 'Daffodil Smart City, Dhaka',
    date: '12 – 13 July 2025',
    role: 'Student Summit Participant',
    story:
      'Engaged directly with human resource directors, corporate leaders, and academic deans over two days of dialogue exploring talent readiness, organizational culture, and university-to-industry pathways.',
    themes: ['HR & Talent Ecosystem', 'Corporate-Academic Dialogue', 'Leadership Readiness'],
    image: '/assets/certificates/industry-academia-summit-2025.jpg',
    imageAlt: 'Industry-Academia Collaboration Summit 2025 Certificate',
    imageCaption: 'Bridging university scholarship and organizational leadership at DIU.',
    certificateId: 'cert-industry-academia-2025',
  },
  {
    id: 'global-cirdap-coalition',
    index: 'DISPATCH 05',
    title: 'Coalition for Advancing Equality and Justice',
    host: 'CIRDAP (Centre on Integrated Rural Development for Asia and the Pacific)',
    location: 'Chameli House, Dhaka',
    date: '7 December 2025',
    role: 'Forum Participant',
    story:
      'Participated in civic and social-justice dialogue hosted at the historic international CIRDAP venue in Dhaka, examining inclusive development, youth civic responsibility, and equitable community advancement. Also participated in DIU’s literary seminar “বর্তমান বাংলা কবিতায় তারুণ্যের দীপ্তি” (6 August 2026).',
    themes: ['Social Equality & Justice', 'Civic Engagement', 'Inclusive Communities'],
  },
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    id: 'edu-ba-english',
    degree: 'Bachelor of Arts (BA) in English',
    field: 'Department of English',
    institution: 'Daffodil International University',
    boardOrLocation: 'Daffodil Smart City, Savar, Dhaka',
    period: 'Ongoing',
    result: 'CGPA 3.10 / 4.00',
    note: 'Active student leader across the English Language Club, Study Abroad Forum, Departmental BNC 2026 conference, and literary seminars.',
  },
  {
    id: 'edu-hsc',
    degree: 'Higher Secondary Certificate (HSC)',
    field: 'Humanities Group',
    institution: 'Birshrestha Noor Mohammad Public College',
    boardOrLocation: 'Dhaka Education Board',
    period: '2023',
    result: 'GPA 4.83 / 5.00',
    note: 'Served simultaneously as Organizing Secretary of the BNMPC English Language Club and Sports Secretary of the BNMPC Sports Club (2022–2024).',
  },
  {
    id: 'edu-ssc',
    degree: 'Secondary School Certificate (SSC)',
    field: 'Humanities Group',
    institution: 'Nazirpur Secondary School',
    boardOrLocation: 'Barishal Education Board',
    period: '2021',
    result: 'GPA 4.72 / 5.00',
    note: 'Began grassroots youth volunteering in Nazirpur with Pradip Sondhani in 2018 while maintaining strong academic performance.',
  },
];

export const PROFESSIONAL_EXPERIENCE = {
  role: 'HR & General Administration Intern',
  company: 'Skill Jobs',
  period: 'Ongoing',
  location: 'Dhaka, Bangladesh',
  summary:
    'Translating student leadership and interview-board volunteer experience into formal corporate operations—supporting human resource coordination, candidate communication, and general administrative workflows at Skill Jobs.',
  responsibilities: [
    'Assists with recruitment coordination, applicant screening communication, and interview scheduling workflows.',
    'Supports day-to-day general administration, documentation accuracy, and cross-team office operations.',
    'Brings structured interpersonal communication and event-tested organizational poise to professional HR practice.',
  ],
};

export const TRAINING_DATA: TrainingItem[] = [
  {
    id: 'train-jobready',
    title: 'JobReady – Employability Skills',
    provider: 'Wadhwani Foundation & Daffodil International University',
    dateOrDuration: '79 Hours · Completed 18 April 2025',
    distinction: 'Certified Completion (In-Class & Online)',
    certificateId: 'cert-wadhwani-jobready',
  },
  {
    id: 'train-figurative-language',
    title: 'Figurative Language Mastery',
    provider: 'GoEdu.ac (Skill Jobs & HRDI)',
    dateOrDuration: 'Completed 24 August 2024 · Instructor: Ms. Farjana Yesmin',
    distinction: 'Completed with Distinction',
    certificateId: 'cert-goedu-figurative-language',
  },
  {
    id: 'train-english-grammar',
    title: 'Basic English Grammar',
    provider: 'GoEdu.ac (Skill Jobs & HRDI)',
    dateOrDuration: 'Completed 15 April 2025 · Instructor: Prof. Dr. Binoy Barman',
    distinction: 'Completed with Distinction',
    certificateId: 'cert-goedu-basic-grammar',
  },
];

export const GALLERY_CATEGORIES: ('All' | GalleryCategory)[] = [
  'All',
  'Volunteering',
  'Leadership',
  'University Events',
  'Achievements',
  'Sports',
  'International Events',
  'Personal Moments',
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-main-campus-portrait',
    title: 'Campus Portrait — Presence & Purpose',
    location: 'University Campus, Dhaka',
    year: '2026',
    story:
      'Signature outdoor campus portrait capturing Towfiqul Alam’s grounded confidence, cultural roots, and approachable student leadership.',
    image: '/assets/gallery/towfiqul-main-portrait.jpg',
    width: 1024,
    height: 1024,
    aspectClass: 'aspect-square',
    gridSpanClass: 'md:col-span-6',
    objectPosition: 'center 30%',
    categories: ['Personal Moments', 'Leadership', 'University Events'],
  },
  {
    id: 'gal-bnc-2026-conference',
    title: 'At the Dais — BNC 2026 International Conference',
    location: 'Dept. of English, Daffodil International University',
    year: '2026',
    story:
      'Speaking at the conference table with live organizer radio beside him during the International Conference on Beyond Nature and Culture (BNC 2026) hosted by the Department of English at DIU.',
    image: '/assets/gallery/bnc-2026-conference-dais.jpg',
    width: 1024,
    height: 1024,
    aspectClass: 'aspect-square',
    gridSpanClass: 'md:col-span-6',
    objectPosition: 'center center',
    categories: ['Leadership', 'Volunteering', 'University Events', 'International Events'],
  },
  {
    id: 'gal-diu-job-utsob-2026',
    title: 'Interview Board Coordination — DIU Job Utsob 2026',
    location: 'Daffodil International University, Savar, Dhaka',
    year: '2026',
    story:
      'Managing candidate resumes and assisting corporate HR interviewers on the live recruitment floor as an Interview Board Volunteer at DIU Job Utsob 2026.',
    image: '/assets/gallery/diu-job-utsob-interview-board.jpg',
    width: 1024,
    height: 984,
    aspectClass: 'aspect-square',
    gridSpanClass: 'md:col-span-6',
    objectPosition: 'center 22%',
    categories: ['Volunteering', 'Leadership', 'University Events'],
  },
  {
    id: 'gal-pradip-sondhani-volunteers',
    title: 'Grassroots Service — Pradip Sondhani Volunteer Team',
    location: 'Nazirpur, Barishal Division',
    year: '2018–Present',
    story:
      'Serving on the ground in high-visibility orange volunteer vests alongside fellow youth volunteers with Pradip Sondhani—Towfiqul’s longest-running community commitment since 2018.',
    image: '/assets/gallery/pradip-sondhani-volunteers.jpg',
    width: 1024,
    height: 768,
    aspectClass: 'aspect-[4/3]',
    gridSpanClass: 'md:col-span-6',
    objectPosition: 'center center',
    categories: ['Volunteering', 'Leadership'],
  },
  {
    id: 'gal-club-enrollment-award',
    title: 'DIU Club Enrollment Campaign Recognition',
    location: 'Knowledge Tower, Daffodil International University',
    year: '2025',
    story:
      'Holding the Star Crest and framed Certificate of Appreciation awarded by the Office of the Students’ Affairs during the Explore & Engage: DIU Club Enrollment Campaign.',
    image: '/assets/gallery/diu-club-enrollment-award.jpg',
    width: 908,
    height: 1280,
    aspectClass: 'aspect-[3/4]',
    gridSpanClass: 'md:col-span-5',
    objectPosition: 'center 20%',
    categories: ['Leadership', 'Volunteering', 'University Events', 'Achievements'],
  },
  {
    id: 'gal-half-marathon-stride',
    title: '14.64 KM in Motion — Bib #31586',
    location: 'Hatirjheel Circuit, Dhaka',
    year: '2026',
    story:
      'Mid-stride focus during the Turkish Airlines ActivePulse International Half Marathon 2026—one milestone within a journey of more than 50 running event certificates across Bangladesh.',
    image: '/assets/gallery/half-marathon-action-run.jpg',
    width: 854,
    height: 1280,
    aspectClass: 'aspect-[3/4]',
    gridSpanClass: 'md:col-span-7',
    objectPosition: 'center 18%',
    categories: ['Sports', 'International Events', 'Achievements'],
  },
  {
    id: 'gal-boa-marathon-2024-finisher',
    title: 'BOA Marathon 2024 — Olympic Values Finisher',
    location: 'Jolshiri Abashon, Dhaka',
    year: '2024',
    story:
      'Celebrating in front of the Bangladesh Olympic Association (BOA) Marathon 2024 emblem after finishing the 10KM Open category in 1:06:20 (412th out of 2,678 runners).',
    image: '/assets/gallery/boa-marathon-2024-finisher.jpg',
    width: 1024,
    height: 1024,
    aspectClass: 'aspect-square',
    gridSpanClass: 'md:col-span-5',
    objectPosition: 'center center',
    categories: ['Sports', 'Achievements'],
  },
  {
    id: 'gal-personal-room-archive',
    title: 'Chiku’s Zone — #18 Jersey & Trophy Corner',
    location: 'Savar, Dhaka',
    year: '2026',
    story:
      'A quiet personal corner illuminated by warm lights—where Daffodil International University #18 jerseys hang beside tournament cups, medals, and sporting inspirations.',
    image: '/assets/gallery/personal-trophy-jerseys-room.jpg',
    width: 1280,
    height: 960,
    aspectClass: 'aspect-[4/3]',
    gridSpanClass: 'md:col-span-7',
    objectPosition: 'center center',
    categories: ['Personal Moments', 'Sports'],
  },
  {
    id: 'gal-chikus-zone-medal-wall',
    title: 'Chiku’s Zone — Illuminated Medal & Certificate Wall',
    location: 'Personal Archive, Dhaka',
    year: '2025–2026',
    story:
      'A warm-lit personal wall showcasing the custom TOWFIQUL medal rack—featuring Sylhet, Tangail, Victory Day, BOA, and ActivePulse ribbons plus two 2nd-place sports crests—beside framed Inspiring Bangladesh Family Run, BOA Marathon, and DIU July Memorial certificates.',
    image: '/assets/gallery/chikus-zone-medal-wall.jpg',
    width: 768,
    height: 1024,
    aspectClass: 'aspect-[3/4]',
    gridSpanClass: 'md:col-span-5',
    objectPosition: 'center 45%',
    categories: ['Personal Moments', 'Achievements', 'Sports'],
  },
  {
    id: 'gal-elc-field-trophy',
    title: 'Departmental Pitch Honors with ELC',
    location: 'Daffodil International University Field',
    year: '2025–2026',
    story:
      'Celebrating team camaraderie on the university green with the English Language Club squad—wearing the runner-up medal and hoisting the tournament trophy.',
    image: '/assets/gallery/diu-elc-football-trophy.jpg',
    width: 854,
    height: 1280,
    aspectClass: 'aspect-[3/4]',
    gridSpanClass: 'md:col-span-5',
    objectPosition: 'center 18%',
    categories: ['Sports', 'University Events', 'Leadership', 'Volunteering', 'Achievements'],
  },
  {
    id: 'gal-diu-barishal-sports',
    title: 'DIU Student Association of Barishal — Match Night',
    location: 'Daffodil International University Turf, Savar, Dhaka',
    year: '2025–2026',
    story:
      'Representing Barishal Division on the floodlit turf in the official DIU Barishal kit while serving as Sports Secretary of the DIU Student Association of Barishal.',
    image: '/assets/gallery/diu-barishal-sports-secretary.jpg',
    width: 819,
    height: 1024,
    aspectClass: 'aspect-[4/5]',
    gridSpanClass: 'md:col-span-5',
    objectPosition: 'center 40%',
    categories: ['Sports', 'Leadership', 'University Events'],
  },
  {
    id: 'gal-diu-sports-award-2024',
    title: '2nd Place Sports Crest — DIU Closing Ceremony 2024',
    location: 'Daffodil Smart City, Savar, Dhaka',
    year: '2024',
    story:
      'Wearing his Daffodil Cricketers (DIU) jersey on stage while receiving a 2nd Place sports award crest during the Explore & Engage: DIU Club Enrollment Campaign 2024 Closing Ceremony in September 2024.',
    image: '/assets/gallery/diu-sports-2nd-place-award-2024.jpg',
    width: 960,
    height: 953,
    aspectClass: 'aspect-square',
    gridSpanClass: 'md:col-span-5',
    objectPosition: 'center 25%',
    categories: ['Sports', 'Achievements', 'University Events'],
  },
  {
    id: 'gal-nsu-language-league',
    title: '4th International Language League at NSU',
    location: 'North South University Plaza, Dhaka',
    year: '2025–2026',
    story:
      'Representing tertiary literary talent in the English/Bangla Short Story Divisional Selection Round hosted by the Department of English and Modern Languages at North South University.',
    image: '/assets/gallery/nsu-language-league-campus.jpg',
    width: 960,
    height: 1280,
    aspectClass: 'aspect-[3/4]',
    gridSpanClass: 'md:col-span-4',
    objectPosition: 'center 20%',
    categories: ['International Events', 'University Events', 'Achievements'],
  },
  {
    id: 'gal-half-marathon-finisher',
    title: 'Finisher’s Podium — International Half Marathon',
    location: 'Hatirjheel, Dhaka',
    year: '2026',
    story:
      'Arms wide at the finish backdrop after completing 14.64 kilometers in 02:04:22 (267th of 1,037 runners) at the Turkish Airlines ActivePulse International Half Marathon 2026.',
    image: '/assets/gallery/half-marathon-podium-medal.jpg',
    width: 960,
    height: 1280,
    aspectClass: 'aspect-[3/4]',
    gridSpanClass: 'md:col-span-4',
    objectPosition: 'center 22%',
    categories: ['Sports', 'Achievements', 'International Events'],
  },
  {
    id: 'gal-futsal-trophies',
    title: 'English Futsal Tournament 2026 Cups',
    location: 'Personal Archive, Dhaka',
    year: '2026',
    story:
      'Close-up of gleaming runner-up cups from the English Futsal Tournament 2026 paired with his #18 Daffodil International University match shirt.',
    image: '/assets/gallery/english-futsal-tournament-trophies.jpg',
    width: 960,
    height: 1280,
    aspectClass: 'aspect-[3/4]',
    gridSpanClass: 'md:col-span-4',
    objectPosition: 'center 40%',
    categories: ['Achievements', 'Sports', 'Personal Moments'],
  },
  {
    id: 'gal-achievement-panel-medals',
    title: 'The Medal & Trophy Wall — Personal Achievement Panel',
    location: 'Personal Archive, Dhaka',
    year: '2026',
    story:
      'Wearing official finisher medals beneath his custom TOWFIQUL medal hanger, flanked by rows of tournament trophies, award crests, and SM Rising Star cricket bats.',
    image: '/assets/gallery/achievement-panel-medals-portrait.jpg',
    width: 1024,
    height: 768,
    aspectClass: 'aspect-[4/3]',
    gridSpanClass: 'md:col-span-6',
    objectPosition: 'center center',
    categories: ['Achievements', 'Sports', 'Personal Moments'],
  },
  {
    id: 'gal-achievement-panel-rising-star',
    title: 'SM Rising Star — Trophies, Medals & #18 Match Gear',
    location: 'Personal Archive, Dhaka',
    year: '2026',
    story:
      'Representing SM Rising Star (“জিতব নয়তো শিখব”) beside his overflowing running medal rack, tournament cups, and custom TOWFIQUL and CHIKU 18 bats.',
    image: '/assets/gallery/achievement-panel-rising-star.jpg',
    width: 1024,
    height: 768,
    aspectClass: 'aspect-[4/3]',
    gridSpanClass: 'md:col-span-6',
    objectPosition: 'center center',
    categories: ['Achievements', 'Sports', 'Personal Moments'],
  },
  {
    id: 'gal-formal-portrait',
    title: 'Editorial Studio Portrait',
    location: 'Dhaka, Bangladesh',
    year: '2026',
    story:
      'Formal portrait reflecting Towfiqul Alam’s transition across student governance, international academic presentation, and human resource administration.',
    image: '/assets/gallery/towfiqul-formal-portrait.jpg',
    width: 1358,
    height: 1600,
    aspectClass: 'aspect-[4/5]',
    gridSpanClass: 'md:col-span-12 lg:col-span-5',
    objectPosition: 'center 15%',
    categories: ['Personal Moments', 'Leadership'],
  },
];

export const ACADEMIC_REFERENCES = [
  {
    name: 'Dr. Binoy Barman',
    designation: 'Professor, Department of English',
    institution: 'Daffodil International University',
    email: 'drbinoy@daffodilvarsity.edu.bd',
  },
  {
    name: 'Dr. Ehatasham Ul Hoque Eiten',
    designation: 'Assistant Professor, Department of English',
    institution: 'Daffodil International University',
    email: 'eiten.eng@diu.edu.bd',
  },
];
