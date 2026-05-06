export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'admin';
  status: 'active' | 'inactive' | 'pending';
  joined: string;
  lessonsCompleted: number;
  streak: number;
  program: string;
}

export const adminUsers: AdminUser[] = [
{
  id: 'u1',
  name: 'Elena Marquez',
  email: 'elena@example.com',
  role: 'student',
  status: 'active',
  joined: '2026-01-12',
  lessonsCompleted: 18,
  streak: 7,
  program: 'Foundations'
},
{
  id: 'u2',
  name: 'James Okafor',
  email: 'james@example.com',
  role: 'student',
  status: 'active',
  joined: '2026-02-03',
  lessonsCompleted: 12,
  streak: 3,
  program: 'Foundations'
},
{
  id: 'u3',
  name: 'Sara Lindqvist',
  email: 'sara@example.com',
  role: 'student',
  status: 'active',
  joined: '2025-11-22',
  lessonsCompleted: 42,
  streak: 15,
  program: 'Professional Training'
},
{
  id: 'u4',
  name: 'Hiroshi Tanaka',
  email: 'hiroshi@example.com',
  role: 'student',
  status: 'inactive',
  joined: '2025-09-08',
  lessonsCompleted: 6,
  streak: 0,
  program: 'Foundations'
},
{
  id: 'u5',
  name: 'Aisha Khan',
  email: 'aisha@example.com',
  role: 'student',
  status: 'active',
  joined: '2026-03-15',
  lessonsCompleted: 24,
  streak: 9,
  program: 'Foundations'
},
{
  id: 'u6',
  name: 'Marco Rossi',
  email: 'marco@example.com',
  role: 'student',
  status: 'pending',
  joined: '2026-04-29',
  lessonsCompleted: 0,
  streak: 0,
  program: '—'
},
{
  id: 'u7',
  name: 'Linnea Berg',
  email: 'linnea@example.com',
  role: 'admin',
  status: 'active',
  joined: '2024-06-01',
  lessonsCompleted: 56,
  streak: 21,
  program: 'Faculty'
},
{
  id: 'u8',
  name: 'David Chen',
  email: 'david@example.com',
  role: 'student',
  status: 'active',
  joined: '2026-02-19',
  lessonsCompleted: 9,
  streak: 2,
  program: 'Foundations'
},
{
  id: 'u9',
  name: 'Priya Nair',
  email: 'priya@example.com',
  role: 'student',
  status: 'active',
  joined: '2025-12-04',
  lessonsCompleted: 31,
  streak: 11,
  program: 'Professional Training'
},
{
  id: 'u10',
  name: 'Noah Williams',
  email: 'noah@example.com',
  role: 'student',
  status: 'inactive',
  joined: '2025-10-17',
  lessonsCompleted: 4,
  streak: 0,
  program: 'Foundations'
}];


export const adminAnalytics = {
  totalUsers: 1284,
  activeUsers: 847,
  sessionsThisWeek: 3120,
  upcomingEvents: 6,
  profileCompletion: 78, // %
  weeklyEngagement: [42, 51, 49, 63, 58, 71, 68], // sessions per day, last 7
  topLessons: [
  { title: 'Pelvic Clock', completions: 412, rating: 92 },
  { title: 'Listening to the Body', completions: 386, rating: 88 },
  { title: 'Spine Like a Wave', completions: 298, rating: 90 },
  { title: 'Three-Dimensional Breath', completions: 244, rating: 85 }]

};

export const recentActivity = [
{
  user: 'Elena Marquez',
  action: 'completed',
  target: 'Pelvic Clock',
  time: '2m ago'
},
{
  user: 'James Okafor',
  action: 'enrolled in',
  target: 'Foundations of Movement',
  time: '14m ago'
},
{
  user: 'Aisha Khan',
  action: 'gave positive feedback on',
  target: 'Spine Like a Wave',
  time: '32m ago'
},
{
  user: 'Marco Rossi',
  action: 'created an account',
  target: '',
  time: '1h ago'
},
{
  user: 'Sara Lindqvist',
  action: 'registered for',
  target: 'Foundations of Neuroplasticity',
  time: '2h ago'
},
{
  user: 'David Chen',
  action: 'completed',
  target: 'The Breath as Anchor',
  time: '3h ago'
}];