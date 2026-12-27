export type ProgramId =
  | '1-on-1 Custom Personal Training'
  | 'Small-Group Strength & Conditioning'
  | 'Nutrition & Body Transformation Coaching';

export interface CoachingProgram {
  id: ProgramId;
  kicker: string;
  title: string;
  shortTitle: string;
  description: string;
  ctaLabel: string;
  image: string;
  imageAlt: string;
  cadence: string;
  sessionLength: string;
  ratio: string;
  idealFor: string;
  deliverables: string[];
  phases: {
    phase: string;
    focus: string;
    detail: string;
  }[];
}

export interface StudioPillar {
  kicker: string;
  title: string;
  description: string;
}

export type ReviewFilter = 'all' | '1-on-1' | 'small-group';

export interface ClientReview {
  id: string;
  name: string;
  neighborhood: string;
  program: string;
  filterKey: Exclude<ReviewFilter, 'all'>;
  metric: string;
  rating: number;
  quote: string;
}

export interface BookingRecord {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  program: ProgramId;
  preferredTime: string;
  primaryGoal: string;
  notes: string;
  createdAt: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_studio_1798373620300.jpg';

export const STUDIO_INFO = {
  brand: 'SP FIT',
  subBrand: 'Sculpt Physique',
  addressLine1: '1611 W 5th St',
  addressLine2: 'Austin, TX 78703',
  fullAddress: '1611 W 5th St, Austin, TX 78703',
  hours: 'Mon–Sat · 5:30 AM – 8:00 PM (By Appointment)',
  rating: '4.8',
  mapsUrl: 'https://maps.google.com/?q=1611+W+5th+St,+Austin,+TX+78703',
};

export const COACHING_PROGRAMS: CoachingProgram[] = [
  {
    id: '1-on-1 Custom Personal Training',
    kicker: 'Dedicated Coach',
    title: '1-on-1 Custom Personal Training',
    shortTitle: '1-on-1 Training',
    description:
      'Individualized strength and hypertrophy programming built around your biomechanics, schedule, and physique goals on a private training floor.',
    ctaLabel: 'Start 1-on-1 Assessment',
    image: '/src/assets/images/program_personal_training_1798373621105.jpg',
    imageAlt: 'Coach guiding a client through 1-on-1 custom dumbbell strength training',
    cadence: '2–4 sessions per week',
    sessionLength: '55 minutes',
    ratio: '1 : 1 Private',
    idealFor: 'Professionals seeking tailored strength, recomposition, and injury-smart coaching with zero floor crowding.',
    deliverables: [
      'Full biomechanical movement & joint mobility diagnostic',
      'Custom periodized hypertrophy and strength block updated every 4 weeks',
      'Bi-weekly clinical-grade body composition scanning',
      'Private rack, cable tower, and recovery station access',
      'Direct coach adjustment for business travel weeks',
    ],
    phases: [
      {
        phase: '01. Baseline',
        focus: 'Diagnostic & Movement Screen',
        detail: 'Establish segmental lean mass baseline, range-of-motion profile, and realistic 90-day milestones.',
      },
      {
        phase: '02. Build',
        focus: 'Progressive Overload Cycle',
        detail: 'Execute structured compound lifts and targeted accessory work logged to the exact rep and tempo.',
      },
      {
        phase: '03. Refine',
        focus: 'Physique & Conditioning Peak',
        detail: 'Calibrate training volume and recovery windows from bi-weekly body composition data.',
      },
    ],
  },
  {
    id: 'Small-Group Strength & Conditioning',
    kicker: 'Max 4 Athletes',
    title: 'Small-Group Strength & Conditioning',
    shortTitle: 'Small-Group Strength',
    description:
      'Coach-led compound strength blocks and metabolic conditioning capped at four clients per session for focused form feedback and camaraderie.',
    ctaLabel: 'Reserve Group Trial',
    image: '/src/assets/images/program_small_group_1798373621986.jpg',
    imageAlt: 'Intimate small-group strength and conditioning session with kettlebells',
    cadence: '3 sessions per week',
    sessionLength: '50 minutes',
    ratio: 'Max 4 : 1',
    idealFor: 'Motivated lifters who thrive on early-morning accountability while retaining individual technique cues.',
    deliverables: [
      'Capped at 4 athletes per coached hour — never a crowded bootcamp',
      'Individualized load selection and movement regressions on every station',
      'Structured strength progression paired with low-impact metabolic finishers',
      'Bi-weekly body composition tracking included',
      'Fixed recurring time slot reservation',
    ],
    phases: [
      {
        phase: '01. Onboard',
        focus: 'Form & Load Calibration',
        detail: 'Align your baseline kettlebell, barbell, and hinge mechanics before joining a recurring cohort.',
      },
      {
        phase: '02. Condition',
        focus: 'Compound Strength Blocks',
        detail: 'Train alternating lower-body, upper-body, and rotational power blocks in 6-week cycles.',
      },
      {
        phase: '03. Perform',
        focus: 'Work Capacity Benchmarks',
        detail: 'Track measurable gains in strength endurance, heart-rate recovery, and lean mass retention.',
      },
    ],
  },
  {
    id: 'Nutrition & Body Transformation Coaching',
    kicker: 'Measurable Recomposition',
    title: 'Nutrition & Body Transformation Coaching',
    shortTitle: 'Nutrition Coaching',
    description:
      'Evidence-based macronutrient architecture, sustainable habit coaching, and bi-weekly body composition tracking for measurable fat loss and lean muscle gain.',
    ctaLabel: 'Explore Nutrition Plan',
    image: '/src/assets/images/program_nutrition_coaching_1798373621761.jpg',
    imageAlt: 'Body composition tracking tablet and consultation table at SP FIT',
    cadence: 'Bi-weekly lab check-ins',
    sessionLength: '30-min review',
    ratio: '1 : 1 Concierge',
    idealFor: 'Clients looking to dial in fat loss, energy, and lean muscle preservation without restrictive crash dieting.',
    deliverables: [
      'Personalized caloric and macronutrient targets synced to training load',
      'Practical restaurant, travel, and meal-prep frameworks for Austin lifestyles',
      'Bi-weekly body composition scan and trend review',
      'Sleep, hydration, and stress-recovery habit protocols',
      'Continuous macro adjustments as metabolic rate adapts',
    ],
    phases: [
      {
        phase: '01. Audit',
        focus: 'Metabolic & Habit Baseline',
        detail: 'Review current intake, dining cadence, travel schedule, and visceral fat/lean mass readings.',
      },
      {
        phase: '02. Architect',
        focus: 'Precision Macro Targets',
        detail: 'Implement protein-forward nutrition targets calibrated around training and rest days.',
      },
      {
        phase: '03. Sustain',
        focus: 'Long-Term Maintenance',
        detail: 'Transition into flexible maintenance habits that lock in body composition year-round.',
      },
    ],
  },
];

export const STUDIO_PILLARS: StudioPillar[] = [
  {
    kicker: 'The Studio',
    title: 'Zero Crowds, Zero Wait',
    description:
      'Every squat rack, cable tower, and recovery station is reserved exclusively for active coaching sessions—no commercial gym distractions.',
  },
  {
    kicker: 'Precision Metrics',
    title: 'Body Composition Lab',
    description:
      'Track segmental lean mass, visceral fat, and metabolic rate every two weeks so your programming adapts to real physiological data.',
  },
  {
    kicker: 'West 5th Street',
    title: 'Dedicated Studio Parking',
    description:
      'Minutes from Clarksville, Downtown Austin, and Zilker with private on-site parking and full towel and locker amenities.',
  },
];

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'lauren-m',
    name: 'Lauren M.',
    neighborhood: 'Clarksville',
    program: '1-on-1 Coaching',
    filterKey: '1-on-1',
    metric: '-14% Body Fat',
    rating: 5,
    quote:
      '“I’d bounced between big-box gyms for years without seeing real definition. SP FIT dialed in my macros and 1-on-1 strength split—in 16 weeks I dropped 14% body fat and gained 6 lbs of lean muscle while traveling weekly for work.”',
  },
  {
    id: 'david-r',
    name: 'David R.',
    neighborhood: 'Downtown Austin',
    program: '1-on-1 & Nutrition',
    filterKey: '1-on-1',
    metric: '+85 lb Deadlift',
    rating: 5,
    quote:
      '“The private studio on West 5th is unmatched—spotless, quiet, and completely focused. My coach rebuilt my hip mobility and posterior chain from scratch. Twelve weeks in, my lower back pain is gone and I’m lifting heavier than in my twenties.”',
  },
  {
    id: 'hannah-k',
    name: 'Hannah K.',
    neighborhood: 'Westlake',
    program: 'Small-Group Strength',
    filterKey: 'small-group',
    metric: '22 Weeks',
    rating: 5,
    quote:
      '“Small-group strength at 6:30 AM has the exact energy I needed without feeling chaotic. Every session is tracked, the bi-weekly scans keep me honest, and the coaches genuinely care about long-term posture and athletic longevity.”',
  },
];

export const PREFERRED_TIME_SLOTS = [
  'Early Morning (5:30 AM – 8:30 AM)',
  'Mid-Morning (8:30 AM – 11:30 AM)',
  'Midday (11:30 AM – 2:30 PM)',
  'Late Afternoon (3:00 PM – 6:00 PM)',
  'Evening (6:00 PM – 8:00 PM)',
];

export const PRIMARY_GOALS = [
  'Body Recomposition & Fat Loss',
  'Lean Muscle & Strength Gain',
  'Mobility, Posture & Joint Health',
  'Athletic Conditioning & Longevity',
];
