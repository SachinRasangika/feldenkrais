export interface LessonResource {
  type: 'video' | 'pdf' | 'audio' | 'notes';
  label: string;
  url: string;
  size?: string;
}

export interface Lesson {
  id: string;
  moduleId: string;
  order: number;
  title: string;
  duration: number;
  level: 'beginner' | 'intermediate' | 'advanced';
  focus: string[];
  description: string;
  instructions: string[];
  notes: string;
  videoUrl?: string;
  resources: LessonResource[];
}

export interface Module {
  id: string;
  programId: string;
  order: number;
  title: string;
  subtitle: string;
}

export interface Program {
  id: string;
  title: string;
  tagline: string;
  description: string;
  totalWeeks: number;
  level: 'beginner' | 'intermediate' | 'advanced' | 'all-levels';
  price: number;
  monthly?: number;
  image: string;
  instructor: string;
  highlights: string[];
  includes: string[];
  certificate: boolean;
}

export const programs: Program[] = [
{
  id: 'foundations',
  title: 'Foundations of Movement',
  tagline: 'A 6-week introduction to somatic awareness',
  description:
  'A 6-week introductory journey into somatic awareness, breath, and ease. The starting point for every student of the method.',
  totalWeeks: 6,
  level: 'beginner',
  price: 149,
  monthly: 19,
  image:
  'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=1000',
  instructor: 'Dr. Elena Rostova',
  highlights: [
  '6 modules · 12 lessons',
  '3 hours of guided audio',
  'Downloadable PDFs',
  'Certificate on completion'],

  includes: [
  'Lifetime access',
  'Audio + video lessons',
  'Practice notes & slides',
  'Community forum access'],

  certificate: true
},
{
  id: 'pain-relief',
  title: 'Pain Relief Pathway',
  tagline: 'Targeted lessons for chronic tension',
  description:
  'An 8-week program designed for those living with chronic pain. Gentle, evidence-based lessons targeting the most common patterns of strain.',
  totalWeeks: 8,
  level: 'beginner',
  price: 199,
  monthly: 29,
  image:
  'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=1000',
  instructor: 'Marcus Chen',
  highlights: [
  '8 modules · 24 lessons',
  'Pain assessment tools',
  'Weekly check-ins',
  'Certificate on completion'],

  includes: [
  'Lifetime access',
  'Personalized progress tracking',
  'Anatomy reference PDFs',
  'Email support'],

  certificate: true
},
{
  id: 'performance',
  title: 'Athletic Refinement',
  tagline: 'Move better, with less effort',
  description:
  'For athletes, dancers, and performers ready to refine their movement at the neurological level.',
  totalWeeks: 10,
  level: 'intermediate',
  price: 299,
  monthly: 39,
  image:
  'https://images.unsplash.com/photo-1552674605-15cff24f3635?auto=format&fit=crop&q=80&w=1000',
  instructor: 'Diego Morales',
  highlights: [
  '10 modules · 30 lessons',
  'Sport-specific integrations',
  'Video movement analysis',
  'Certificate on completion'],

  includes: [
  'Lifetime access',
  'HD video lessons',
  'Biomechanics PDFs',
  'Monthly group calls'],

  certificate: true
}];


export const modules: Module[] = [
{
  id: 'm1',
  programId: 'foundations',
  order: 1,
  title: 'Awareness Basics',
  subtitle: 'Week 1 · Tuning into the body'
},
{
  id: 'm2',
  programId: 'foundations',
  order: 2,
  title: 'Spine Mobility',
  subtitle: 'Week 2 · Freeing the central axis'
},
{
  id: 'm3',
  programId: 'foundations',
  order: 3,
  title: 'Breath & Posture',
  subtitle: 'Week 3 · The breath as a guide'
},
{
  id: 'm4',
  programId: 'foundations',
  order: 4,
  title: 'Pelvic Integration',
  subtitle: 'Week 4 · The center of gravity'
},
{
  id: 'm5',
  programId: 'foundations',
  order: 5,
  title: 'Shoulders & Reach',
  subtitle: 'Week 5 · Freeing the upper body'
},
{
  id: 'm6',
  programId: 'foundations',
  order: 6,
  title: 'Whole-Body Flow',
  subtitle: 'Week 6 · Putting it all together'
}];


const baseResources = (id: string): LessonResource[] => [
{ type: 'video', label: 'Lesson video (HD)', url: '#', size: '320 MB' },
{ type: 'audio', label: 'Audio-only version', url: '#', size: '24 MB' },
{ type: 'pdf', label: 'Practice notes', url: '#', size: '2.1 MB' },
{ type: 'pdf', label: 'Lecture slides', url: '#', size: '8.4 MB' }];


export const lessons: Lesson[] = [
{
  id: 'l1',
  moduleId: 'm1',
  order: 1,
  title: 'Listening to the Body',
  duration: 15,
  level: 'beginner',
  focus: ['awareness'],
  description: 'A gentle scan to introduce the practice of self-observation.',
  instructions: [
  'Lie on your back, arms by your sides, palms facing up.',
  'Notice where your body contacts the floor — heels, calves, pelvis, ribs, head.',
  'Without changing anything, sense which areas feel heavier or lighter.',
  'Stay with this awareness for the duration of the lesson.'],

  notes:
  'This first lesson establishes the most important skill in the entire method: non-judgmental observation.\n\nKey ideas:\n• You are not trying to "do" anything correctly\n• Notice what is, not what should be\n• Differences in sensation are information, not problems\n\nMany students find that after this lesson, simple things — sitting, standing, walking — feel different. This is the nervous system updating its map of the body.',
  videoUrl: '#',
  resources: baseResources('l1')
},
{
  id: 'l2',
  moduleId: 'm1',
  order: 2,
  title: 'The Breath as Anchor',
  duration: 18,
  level: 'beginner',
  focus: ['awareness', 'breath'],
  description: 'Discover how observing breath dissolves unnecessary effort.',
  instructions: [
  'Continue lying down. Bring attention to your natural breath — do not change it.',
  'Notice which parts of you move with the breath: belly, ribs, back.',
  'Let your breath become slightly fuller, without forcing.'],

  notes:
  'Breath is the bridge between the autonomic and somatic nervous systems. By observing without controlling, we let the breath self-organize.\n\nCommon experience:\n• Breath naturally slows and deepens\n• Areas of holding become apparent\n• Mind quiets without effort',
  videoUrl: '#',
  resources: baseResources('l2')
},
{
  id: 'l3',
  moduleId: 'm2',
  order: 1,
  title: 'Pelvic Clock',
  duration: 22,
  level: 'beginner',
  focus: ['back', 'hips'],
  description:
  'Imagine a clock face on your pelvis to free the lumbar spine.',
  instructions: [
  'Lie with knees bent, feet flat on the floor, arms relaxed.',
  'Imagine a clock face on your lower belly. 12 is your navel, 6 is your tailbone.',
  'Slowly tilt your pelvis to 12, then to 6. Move slowly, sensing differences.'],

  notes:
  'The pelvic clock is one of the most foundational lessons in the method. It teaches the nervous system to differentiate movements that often happen as one habitual unit.\n\nThe key is slowness — slower than feels productive.',
  videoUrl: '#',
  resources: baseResources('l3')
},
{
  id: 'l4',
  moduleId: 'm2',
  order: 2,
  title: 'Spine Like a Wave',
  duration: 25,
  level: 'beginner',
  focus: ['back'],
  description: 'Learn to articulate each vertebra independently.',
  instructions: [
  'Begin with the pelvic clock to warm up.',
  'Slowly roll the spine off the floor one vertebra at a time.',
  'Lower with the same care, feeling each vertebra return.'],

  notes:
  'Most spines move in clusters of 3-5 vertebrae rather than individually. This lesson re-introduces granular control to the nervous system.',
  videoUrl: '#',
  resources: baseResources('l4')
},
{
  id: 'l5',
  moduleId: 'm3',
  order: 1,
  title: 'Three-Dimensional Breath',
  duration: 20,
  level: 'beginner',
  focus: ['breath'],
  description: 'Expand the breath into front, sides, and back of the ribs.',
  instructions: [
  'Place your hands on your lower ribs.',
  'On inhale, feel the ribs expand outward into your hands.',
  'Repeat with hands on the back ribs, then the front.'],

  notes:
  'Breath is rarely 3D in modern adults. This lesson restores the ribcage as a true cylinder of movement.',
  videoUrl: '#',
  resources: baseResources('l5')
},
{
  id: 'l6',
  moduleId: 'm3',
  order: 2,
  title: 'Sitting Bones & Sky',
  duration: 22,
  level: 'intermediate',
  focus: ['posture', 'breath'],
  description:
  'Find effortless sitting through the relationship of pelvis and head.',
  instructions: [
  'Sit on a firm surface. Find your sitting bones.',
  'Imagine a string lifting the crown of your head toward the sky.',
  'Breathe and sense the entire spine lengthen with each inhale.'],

  notes:
  'Effortless posture is not "good posture" enforced — it emerges when the support of the skeleton is felt, not held.',
  videoUrl: '#',
  resources: baseResources('l6')
}];


export function explainRecommendation(profile?: {
  goal: string;
  experience: string;
  bodyAreas: string[];
}) {
  if (!profile) return 'A gentle starting point for new students.';
  const reasons: string[] = [];
  if (profile.bodyAreas.includes('back') || profile.bodyAreas.includes('hips'))
  reasons.push('focus on the lower back and pelvis');else
  if (profile.bodyAreas.includes('neck'))
  reasons.push('release neck and shoulder tension');
  if (profile.experience === 'new' || profile.experience === 'curious')
  reasons.push('a beginner-friendly pace');
  if (profile.goal === 'relief') reasons.push('your goal of pain relief');else
  if (profile.goal === 'awareness')
  reasons.push('your goal of deeper awareness');else
  if (profile.goal === 'performance')
  reasons.push('your goal of better performance');
  if (reasons.length === 0) return 'Curated to ease you into the practice.';
  return `Recommended because of ${reasons.join(' · ')}.`;
}

export function getMovementType(profile?: {
  goal: string;
  experience: string;
  availability: string;
  bodyAreas: string[];
}) {
  if (!profile)
  return {
    type: 'The Curious Beginner',
    description: 'You are at the doorway of a deep practice.',
    focus: ['Daily 10-min lessons'],
    avoid: ['Forcing flexibility']
  };
  if (profile.goal === 'teach')
  return {
    type: 'The Emerging Practitioner',
    description:
    'You are ready to step beyond personal practice into the art of guiding others.',
    focus: [
    'The full Foundations program',
    'Anatomy and biomechanics',
    'Hands-on training segments'],

    avoid: [
    'Rushing certification',
    'Skipping personal practice',
    'Overlooking the science']

  };
  if (
  profile.goal === 'relief' && (
  profile.experience === 'new' || profile.experience === 'curious'))

  return {
    type: 'The Restorative Beginner',
    description:
    'Your body is asking for gentleness. Move slowly and listen.',
    focus: [
    '15-minute daily sessions',
    'Lessons targeting your tension areas',
    'Breath as your guide'],

    avoid: [
    'High-intensity workouts',
    'Stretching aggressively',
    'Practicing when fatigued']

  };
  if (profile.goal === 'performance')
  return {
    type: 'The Refined Athlete',
    description: 'You already move well. The next frontier is efficiency.',
    focus: [
    'Dynamic mobility lessons',
    'Sport-specific integrations',
    'Recovery-focused sessions'],

    avoid: ['Treating this as another workout', 'Pushing through end-ranges']
  };
  if (profile.goal === 'awareness')
  return {
    type: 'The Inner Explorer',
    description: 'You are drawn to the quieter dimensions of practice.',
    focus: [
    'Slow, exploratory lessons',
    'Long body-scans',
    'Journaling after sessions'],

    avoid: ['Goal-based metrics', 'Comparing sessions']
  };
  return {
    type: 'The Steady Student',
    description: 'You bring consistency and openness.',
    focus: ['Weekly live classes', 'Building a daily habit'],
    avoid: ['Skipping the basics']
  };
}