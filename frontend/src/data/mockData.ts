export type SeminarType = 'Public' | 'Postgraduate';

export interface Seminar {
  id: string;
  title: string;
  type: SeminarType;
  date: string;
  duration: string;
  format: string;
  location: string;
  instructor: string;
  instructorRole: string;
  price: number;
  image: string;
  /** Short teaser for catalog cards */
  summary: string;
  /** Full copy for seminar detail page */
  description: string;
  highlights: string[];
  spotsAvailable: number;
}

export const seminars: Seminar[] = [
{
  id: 'sem-1',
  title: 'Foundations of Neuroplasticity',
  type: 'Public',
  date: 'Oct 15 – Oct 17, 2026',
  duration: '3 days · Thu–Sat',
  format: 'In person · Weekend intensive',
  location: 'Madrid, Spain',
  instructor: 'Dr. Elena Rostova',
  instructorRole: 'Ph.D. Neuroscience, Senior Trainer',
  price: 450,
  image:
  'https://images.unsplash.com/photo-1545389336-cf090694435e?auto=format&fit=crop&q=85&w=1400',
  summary:
  'Learn how slow, attentive movement reshapes the nervous system—ideal if you are new to somatic education or recovering from tension and fatigue.',
  description:
  'This seminar introduces core Feldenkrais principles through Awareness Through Movement lessons: differentiation, reversibility, and finding ease without forcing range. You will map habitual protective patterns and experiment with gentler organizations that improve balance, breathing, and calm focus. Each day combines guided floor work, short discussions, and time for integration. No prior experience required—bring curiosity and comfortable layers.',
  highlights: [
  'Relate subtle movement to measurable changes in comfort and coordination',
  'Use attention and reduced effort instead of stretching or straining',
  'Practice sequences you can revisit at home between lessons',
  'Leave with a clearer felt sense of spine, ribs, and pelvic support'],

  spotsAvailable: 14
},
{
  id: 'sem-2',
  title: 'Advanced Pelvic Integration',
  type: 'Postgraduate',
  date: 'Nov 05 – Nov 08, 2026',
  duration: '4 days · Clinical depth',
  format: 'Live online · Labs + breakout rooms',
  location: 'Online (Zoom)',
  instructor: 'Marcus Chen',
  instructorRole: 'M.Sc. Biomechanics, Educational Director',
  price: 600,
  image:
  'https://images.unsplash.com/photo-1599447421416-3414500d18a5?auto=format&fit=crop&q=85&w=1400',
  summary:
  'For certified practitioners: refine hands-on and verbal cues around the pelvis, diaphragm, and lumbar spine in complex cases.',
  description:
  'We explore functional relationships between pelvic tilt, hip rotation, and thoracic mobility—always through perceptual motor experiments rather than manual fixing alone. You will analyze short movement excerpts on video, design ATM fragments for specific complaints (sacroiliac sensitivity, hip hikers, breath holding), and receive structured peer feedback. Expect reading excerpts between sessions and a short planning assignment.',
  highlights: [
  'Differentiate compression vs. shear habits at the lumbopelvic junction',
  'Sequence FI intentions when acute irritation limits loading options',
  'Translate pelvic discoveries into sitting, walking, and gait transitions',
  'Ethics and scope when collaborating with PT / medical teams'],

  spotsAvailable: 9
},
{
  id: 'sem-3',
  title: 'Breathing & Posture Workshop',
  type: 'Public',
  date: 'Dec 01, 2026',
  duration: '1 day · 6 contact hours',
  format: 'In person · Small group (max 18)',
  location: 'Berlin, Germany',
  instructor: 'Sarah Jenkins',
  instructorRole: 'Former dancer, Certified Practitioner',
  price: 150,
  image:
  'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&q=85&w=1400',
  summary:
  'A focused day on restoring elastic ribs, soft jaws, and adaptable posture—especially helpful if desk work or shallow breathing leaves you wired.',
  description:
  'Morning lessons prioritize freeing the sternum and shoulder girdle so inhalation does not collapse the neck. Afternoon segments link standing balance and eyes-in-space to respiratory rhythm. You receive printed outlines and audio reminders for two short homeward practices. Suitable for beginners and repeating students who want a concise reset before winter holidays.',
  highlights: [
  'Feel how collarbone mobility influences diaphragmatic excursion',
  'Release gripping in the abdomen without collapsing lumbar support',
  'Try seated micro-variations for office and travel',
  'Partner-free exploration—mats and blankets provided on site'],

  spotsAvailable: 6
},
{
  id: 'sem-4',
  title: 'Athletic Performance & Flow',
  type: 'Public',
  date: 'Jan 12 – Jan 14, 2027',
  duration: '3 days · Fri–Sun',
  format: 'Hybrid · Studio + optional remote audit',
  location: 'Santiago, Chile',
  instructor: 'Diego Morales',
  instructorRole: 'PT, DPT, Senior Trainer',
  price: 500,
  image:
  'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=85&w=1400',
  summary:
  'Translate efficient spiral mechanics and timing into running, court sports, or dance—fewer wasted watts, quicker recovery between efforts.',
  description:
  'Days alternate floor ATM with upright explorations using elastic bands and markers only—no gym machinery. We study orientation in space, contralateral coordination, and loading strategies that protect knees and ankles under fatigue. Coaches may audit remotely with delayed Q&A blocks; athletes should plan easy training loads that week to absorb novelty.',
  highlights: [
  'Map pronation–supination pathways without collapsing arches',
  'Use rolling feet and eyes to regulate arousal before competition',
  'Design micro-lessons that slot into warm-ups under ten minutes',
  'Discuss return-to-play pacing with load monitoring basics'],

  spotsAvailable: 11
}];


export const faculty = [
{
  id: 'fac-1',
  name: 'Dr. Elena Rostova',
  credentials: 'Ph.D. Neuroscience, Senior Trainer',
  languages: ['English', 'Spanish', 'Russian'],
  image:
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800',
  bio: 'With over 20 years of experience, Dr. Rostova bridges the gap between clinical neuroscience and somatic education.'
},
{
  id: 'fac-2',
  name: 'Marcus Chen',
  credentials: 'M.Sc. Biomechanics, Educational Director',
  languages: ['English', 'Mandarin'],
  image:
  'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800',
  bio: 'Marcus specializes in structural integration and has trained hundreds of practitioners worldwide.'
},
{
  id: 'fac-3',
  name: 'Sarah Jenkins',
  credentials: 'B.A. Dance, Certified Practitioner',
  languages: ['English', 'German'],
  image:
  'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=800',
  bio: 'A former professional dancer, Sarah focuses on injury recovery and fluid movement mechanics.'
},
{
  id: 'fac-4',
  name: 'Diego Morales',
  credentials: 'PT, DPT, Senior Trainer',
  languages: ['Spanish', 'English', 'Portuguese'],
  image:
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800',
  bio: 'Diego integrates physical therapy with somatic awareness to help athletes achieve peak performance.'
}];


export const articles = [
{
  id: 'art-1',
  title: 'The Science of Slowing Down',
  category: 'Neuroplasticity',
  date: 'May 12, 2026',
  image:
  'https://images.unsplash.com/photo-1515023115689-589c33041d3c?auto=format&fit=crop&q=80&w=1000',
  excerpt:
  'Why moving slower actually helps your brain learn faster and retain new motor patterns.'
},
{
  id: 'art-2',
  title: 'Unlocking the Pelvis',
  category: 'Anatomy',
  date: 'Apr 28, 2026',
  image:
  'https://images.unsplash.com/photo-1552196563-552592596137?auto=format&fit=crop&q=80&w=1000',
  excerpt:
  'Exploring the center of gravity and how tension in the hips affects the entire spine.'
},
{
  id: 'art-3',
  title: 'Breath as a Barometer',
  category: 'Mind-Body',
  date: 'Mar 15, 2026',
  image:
  'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&q=80&w=1000',
  excerpt:
  'How observing your breath can give you immediate feedback on your nervous system state.'
}];


export const curriculum = [
{
  year: 'Year 1',
  title: 'Personal Transformation',
  description:
  'Focus on your own somatic awareness. Experience hundreds of Awareness Through Movement lessons to rewire your own nervous system before helping others.'
},
{
  year: 'Year 2',
  title: 'Foundations of Touch',
  description:
  'Introduction to Functional Integration. Learn the mechanics of non-verbal communication through gentle, precise skeletal touch.'
},
{
  year: 'Year 3',
  title: 'Clinical Application',
  description:
  'Working with specific populations. Addressing chronic pain, neurological conditions, and athletic performance enhancement.'
},
{
  year: 'Year 4',
  title: 'Mastery & Practice',
  description:
  'Supervised practicums, business development for practitioners, and advanced dynamic movement analysis.'
}];