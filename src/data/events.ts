export interface ClubEvent {
  id: string;
  month: string;
  day: string;
  dayOfWeek: string;
  time: string;
  title: string;
  category: '3D Shoot' | 'Club Meeting' | 'Work Party' | 'Tournament';
  description: string;
  signupUrl: string;
  ctaLabel: string;
  membersOnly: boolean;
}

export const upcomingEvents: ClubEvent[] = [
  {
    id: 'jan-3d-shoot',
    month: 'JAN',
    day: '18',
    dayOfWeek: 'SUN',
    time: '7:30 AM Registration · 8:30 AM Shotgun Start',
    title: 'Winter 3D Unmarked Hunter Shoot',
    category: '3D Shoot',
    description:
      '28 unmarked 3D targets set across realistic canyon angles and brush lines. Compound, traditional, and bowhunter divisions. Bring water and boots.',
    signupUrl: '#apply',
    ctaLabel: 'Register Now',
    membersOnly: false,
  },
  {
    id: 'feb-meeting',
    month: 'FEB',
    day: '04',
    dayOfWeek: 'WED',
    time: '7:00 PM – 8:30 PM',
    title: 'Monthly Club Meeting & New Member Orientation',
    category: 'Club Meeting',
    description:
      'Mandatory orientation step for prospective members, range updates, target maintenance schedules, and upcoming tournament committee sign-ups.',
    signupUrl: '#apply',
    ctaLabel: 'RSVP to Attend',
    membersOnly: false,
  },
  {
    id: 'feb-work-party',
    month: 'FEB',
    day: '14',
    dayOfWeek: 'SAT',
    time: '7:00 AM – 11:00 AM',
    title: 'Range Maintenance & Target Reset Work Party',
    category: 'Work Party',
    description:
      'Trail clearing, bale swaps, and 3D core replacements on the back 14 targets. Counts toward annual member work-hour requirements.',
    signupUrl: '#apply',
    ctaLabel: 'Claim Work Slot',
    membersOnly: true,
  },
  {
    id: 'mar-spring-classic',
    month: 'MAR',
    day: '15',
    dayOfWeek: 'SUN',
    time: '7:00 AM Check-In · 8:00 AM Start',
    title: 'Riverside Archers Annual Spring 3D Classic',
    category: 'Tournament',
    description:
      'Our flagship Southern California hunter-style walking tournament. Full 42-target course, steep elevation shots, novelty long-shot pot, and lunch on-site.',
    signupUrl: '#apply',
    ctaLabel: 'Sign Up',
    membersOnly: false,
  },
  {
    id: 'apr-broadhead-league',
    month: 'APR',
    day: '11',
    dayOfWeek: 'SAT',
    time: '8:00 AM – 12:00 PM',
    title: 'Pre-Season Broadhead Tune & Iron Buck Shoot',
    category: '3D Shoot',
    description:
      'Dial in your hunting setup on dedicated broadhead-safe sand pits and foam targets before western tag seasons open.',
    signupUrl: '#apply',
    ctaLabel: 'Reserve Spot',
    membersOnly: true,
  },
];