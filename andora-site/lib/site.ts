// ============================================================================
// Andora Home Care — single source of truth for site copy.
// All text below is taken from the live andorahealth.com content.
// ============================================================================

export const site = {
  name: "Andora Home Care",
  phone: "(346) 202-3538",
  phoneHref: "tel:+13462023538",
  email: "info@andorahealth.com",
  address: "5718 Westheimer Rd, Suite 1000, Houston, TX 77057",
  hoursWeekday: "Mon–Fri: 8:00 AM – 5:00 PM",
  hoursWeekend: "Sat–Sun: On-call support",
  tagline: "Private Duty Home Health Care in Houston",
  metaDescription:
    "Licensed private duty nursing and 24-hour home care in Houston. Professional, compassionate caregivers providing skilled nursing, companion care, and personal care services. Call (346) 202-3538.",
};

export type NavChild = { label: string; href: string };
export type NavItem = { label: string; href: string; children?: NavChild[] };

export const services = [
  {
    slug: "skilled-nursing",
    title: "Skilled Nursing Care",
    short:
      "Licensed nurses providing medical care, wound care, medication management, and vital sign monitoring.",
    image: "/img/home-nursing.jpg",
    alt: "Skilled nurse providing attentive care to a patient at home in Houston",
  },
  {
    slug: "personal-care",
    title: "Personal Care & Daily Support",
    short:
      "Compassionate assistance with daily living activities to help maintain independence and dignity.",
    image: "/img/home-personal.jpg",
    alt: "Compassionate caregiver assisting elderly client with daily activities",
  },
  {
    slug: "24-7-care",
    title: "Advanced Care & 24-Hour Support",
    short:
      "Round-the-clock nursing care for those who need continuous medical supervision and support.",
    image: "/img/home-chronic.jpg",
    alt: "Caregiver providing 24-hour home care support to elderly patient",
  },
  {
    slug: "post-hospital-recovery",
    title: "Post-Hospital Recovery",
    short:
      "Specialized recovery support following hospital discharge, ensuring safe healing at home.",
    image: "/img/home-post-surgical.jpg",
    alt: "Nurse helping patient with post-hospital recovery at home in Houston",
  },
  {
    slug: "respite-care",
    title: "Respite Care & Family Support",
    short:
      "Temporary relief for family caregivers while ensuring continuous quality care for your loved one.",
    image: "/img/home-companion.jpg",
    alt: "Companion caregiver spending quality time with elderly client in Houston",
  },
];

export type ServiceDetail = {
  headline: string;
  intro: string;
  provides: { title: string; body: string }[];
  listTitle: string;
  list: string[];
};

export const serviceDetails: Record<string, ServiceDetail> = {
  "skilled-nursing": {
    headline: "Find quality in-home nursing care for your loved one",
    intro:
      "From medication management to complex medical procedures, our licensed RNs and LVNs deliver expert private duty home care for seniors with compassion and precision.",
    provides: [
      {
        title: "Wound Care & Monitoring",
        body: "Professional wound assessment, cleaning, dressing changes, and monitoring for infection. Specialized care for surgical wounds, pressure ulcers, and chronic wounds.",
      },
      {
        title: "Medication Administration",
        body: "Safe and accurate medication management including oral, injectable, and IV medications with careful monitoring for side effects and interactions.",
      },
      {
        title: "Continuous Monitoring",
        body: "Regular check-ins, care plan adjustments, and 24/7 access to nursing supervisors ensure continuous quality care.",
      },
      {
        title: "Family Communication",
        body: "Regular updates and open communication so your family stays informed and involved every step of the way.",
      },
    ],
    listTitle: "Conditions We Support",
    list: [
      "Diabetes management at home",
      "COPD and respiratory care",
      "Heart failure monitoring",
      "Parkinson's disease care",
      "Post-surgical recovery",
      "Chronic pain management",
    ],
  },
  "personal-care": {
    headline: "Compassionate personal care for your loved one",
    intro:
      "Compassionate assistance with daily living activities so your loved one can maintain independence, dignity, and quality of life at home. Our caregivers provide non-medical home care for elderly in Houston with warmth and professionalism.",
    provides: [
      {
        title: "Bathing & Personal Hygiene",
        body: "Dignified assistance with bathing, grooming, oral care, and personal hygiene — maintaining comfort and self-esteem every day.",
      },
      {
        title: "Meal Preparation & Nutrition",
        body: "Nutritious meal planning, preparation, and feeding assistance tailored to dietary requirements, preferences, and physician recommendations.",
      },
      {
        title: "Mobility & Transfer Support",
        body: "Safe assistance with walking, transfers, and positioning for elderly with mobility issues — reducing fall risk while encouraging independence.",
      },
      {
        title: "Companionship & Emotional Support",
        body: "Meaningful conversation, activities, and emotional support to combat loneliness and promote mental well-being for elderly living alone.",
      },
    ],
    listTitle: "Daily Living Support We Provide",
    list: [
      "Bathing & shower assistance",
      "Dressing assistance",
      "Hair care & grooming",
      "Oral and dental hygiene",
      "Light housekeeping & laundry",
      "Grocery shopping & errands",
    ],
  },
  "24-7-care": {
    headline: "Expert 24/7 care for your loved one",
    intro:
      "Our advanced care services combine clinical expertise with compassionate support to help seniors with complex conditions remain safely at home with dignity.",
    provides: [
      {
        title: "Around-the-Clock Expert Care",
        body: "Round-the-clock RN and LVN care for seniors who need continuous medical supervision, monitoring, and support — day and night, 365 days a year.",
      },
      {
        title: "Live-In Caregiver Services",
        body: "Live-in caregiver services in Houston for seniors who need a consistent, around-the-clock presence — providing security, companionship, and medical support.",
      },
      {
        title: "Cognitive Care Expertise",
        body: "Evidence-based approaches to memory care, behavioral management, and cognitive stimulation for dementia and Alzheimer's.",
      },
      {
        title: "Specialized Training",
        body: "Caregivers certified in dementia, Alzheimer's, and complex care with ongoing clinical education.",
      },
    ],
    listTitle: "Conditions We Specialize In",
    list: [
      "Alzheimer's disease",
      "Parkinson's disease",
      "ALS and neuromuscular diseases",
      "Traumatic brain injury",
      "Late-stage heart failure",
      "End-of-life care needs",
    ],
  },
  "post-hospital-recovery": {
    headline: "Recover safely at home with expert nursing care",
    intro:
      "The transition from hospital to home is one of the most critical periods in recovery. Our licensed nurses provide post-surgery home care assistance in Houston to help seniors heal safely, avoid readmissions, and regain independence faster.",
    provides: [
      {
        title: "Pre-Discharge Planning",
        body: "We coordinate with your hospital team before discharge so care is ready the moment you arrive home.",
      },
      {
        title: "RN-Led Recovery Plans",
        body: "Every recovery plan is developed and supervised by a registered nurse in coordination with your medical team.",
      },
      {
        title: "Readmission Prevention",
        body: "Our structured transition care reduces the risk of costly and stressful hospital readmissions.",
      },
      {
        title: "Medication Management",
        body: "Expert medication administration, schedule coordination, and side-effect monitoring — especially critical during the transition from hospital to home.",
      },
    ],
    listTitle: "Types of Recovery We Support",
    list: [
      "Hip & knee replacement recovery",
      "Cardiac surgery aftercare",
      "Spinal surgery recovery",
      "Fracture & orthopedic recovery",
      "Pneumonia & respiratory recovery",
      "General surgical recovery",
    ],
  },
  "respite-care": {
    headline: "You deserve a break — your loved one deserves great care",
    intro:
      "You can't pour from an empty cup. Our respite care for family caregivers in Houston gives you the time to rest, recharge, and take care of yourself — knowing your loved one is in compassionate, capable hands.",
    provides: [
      {
        title: "Planned Respite Scheduling",
        body: "Regularly scheduled respite care so you can maintain your own health, work, and personal commitments without guilt.",
      },
      {
        title: "Emergency Respite Care",
        body: "When unexpected situations arise, our team can arrange urgent respite care to ensure your loved one is never without support.",
      },
      {
        title: "Flexible Scheduling",
        body: "Hourly home care for seniors on your terms — from a few hours a week to overnight, weekend, or extended stays.",
      },
      {
        title: "Seamless Continuity",
        body: "Detailed care notes and instructions ensure seamless continuity — your loved one won't miss a beat.",
      },
    ],
    listTitle: "When Families Use Respite Care",
    list: [
      "Family vacation or travel",
      "Caregiver illness or recovery",
      "Mental health & self-care days",
      "Family events & celebrations",
      "Overnight or weekend relief",
      "Transition periods between care arrangements",
    ],
  },
};

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "All Services", href: "/services" },
      ...services.map((s) => ({ label: s.title, href: `/services/${s.slug}` })),
    ],
  },
  { label: "About", href: "/about" },
  { label: "Caregivers", href: "/caregivers" },
  { label: "Resources", href: "/resources" },
  { label: "Contact", href: "/contact" },
];

// Why families trust Andora — value pillars (home + about)
export const values = [
  {
    title: "Licensed RNs & LVNs",
    body: "Every nurse on our team holds a current Texas license and undergoes thorough credential verification.",
  },
  {
    title: "Trusted, Vetted Caregivers",
    body: "Every caregiver undergoes comprehensive screening, background checks, and credential verification.",
  },
  {
    title: "Clinical Oversight",
    body: "Every care plan is developed and supervised by a registered nurse in coordination with your medical team.",
  },
  {
    title: "Family-Centered Approach",
    body: "Regular updates, transparent communication, and a dedicated care team your family can trust.",
  },
  {
    title: "Consistent Caregiver Matching",
    body: "We match caregivers based on needs, personality, and preferences — and keep the same caregiver for continuity.",
  },
  {
    title: "Available 24/7",
    body: "Speak with our care specialists to discuss your needs, concerns, and preferences. Available 24 hours a day, 7 days a week.",
  },
];

// Getting started process (home)
export const steps = [
  {
    n: "01",
    title: "Free Consultation",
    body: "We discuss your loved one's condition, care needs, and family goals to understand the full picture.",
  },
  {
    n: "02",
    title: "Personalized Care Plan",
    body: "We develop a personalized care plan tailored to your medical needs, preferences, and goals.",
  },
  {
    n: "03",
    title: "Meet Your Caregiver",
    body: "We match you with a caregiver based on personality, skills, and compatibility — not just availability.",
  },
  {
    n: "04",
    title: "Care Begins",
    body: "Your dedicated caregiver starts providing care with ongoing supervision and family communication.",
  },
];

export const serviceAreas = [
  "Houston",
  "Katy",
  "Sugar Land",
  "The Woodlands",
  "Pearland",
];

export const faqs = [
  {
    q: "How do I know if I need home healthcare?",
    a: "Home healthcare is ideal if you or a loved one needs medical care, assistance with daily activities, or companionship but prefers to remain at home. Our team can assess your needs during a free consultation.",
  },
  {
    q: "How quickly can care start?",
    a: "We understand that care needs can be urgent. In many cases, we can arrange for care to begin within 24–48 hours of your initial consultation.",
  },
  {
    q: "Can I choose my caregiver?",
    a: "Yes! We carefully match caregivers based on your needs, preferences, and personality. If you're not satisfied with the match, we'll make adjustments at no charge.",
  },
  {
    q: "What if my needs change over time?",
    a: "Care plans are flexible and can be adjusted as needs evolve. We regularly reassess and update care plans to ensure they continue to meet your changing requirements.",
  },
];

// Core values (about)
export const coreValues = [
  {
    title: "Compassion",
    body: "We treat every client with the dignity, respect, and kindness they deserve.",
  },
  {
    title: "Integrity",
    body: "Building lasting relationships through transparency, reliability, and integrity.",
  },
  {
    title: "Excellence",
    body: "Committed to the highest standards of care through continuous training and improvement.",
  },
  {
    title: "Family-Centered",
    body: "We work closely with families to ensure coordinated, personalized care.",
  },
];

// Caregiver careers — requirements + benefits
export const caregiverRequirements = [
  "Current Texas RN, LVN, CNA, or HHA certification",
  "Minimum 1 year of caregiving experience preferred",
  "Ability to pass comprehensive background check",
  "Strong communication and interpersonal skills",
  "Reliable, punctual, and detail-oriented",
  "Genuine passion for patient care and well-being",
];

export const caregiverBenefits = [
  {
    title: "Competitive Compensation",
    body: "We offer industry-leading pay rates and benefits packages.",
  },
  {
    title: "Flexible Scheduling",
    body: "Work hours that fit your lifestyle and personal commitments.",
  },
  {
    title: "Supportive Environment",
    body: "Join a team that values your contributions and well-being.",
  },
  {
    title: "Specialized Training",
    body: "Opportunities for advancement and professional development.",
  },
];

// Resources — guides + external support
export const resourceGuides = [
  {
    title: "What Is Home Care for Elderly?",
    body: "Understanding senior care options at home, types of services available, and what to expect.",
  },
  {
    title: "Signs Your Loved One Needs Home Care",
    body: "Learn to recognize the key signs that indicate it may be time to consider in-home care services.",
  },
  {
    title: "How to Pay for Home Care Services",
    body: "Understanding costs of home care for seniors, insurance options, Medicare coverage, and financial planning.",
  },
  {
    title: "How to Find the Best Caregiver for Elderly Parents",
    body: "Top questions to ask a provider, how to evaluate an agency, and what to look for in quality caregivers.",
  },
  {
    title: "Caring for Someone with Dementia",
    body: "Expert tips on common challenges in senior caregiving — safety, communication, and emotional support.",
  },
  {
    title: "How to Talk to Your Parents About Home Care",
    body: "A guide to starting the conversation with warmth, respect, and a plan your family can act on.",
  },
];

export const externalResources = [
  { title: "National Institute on Aging", note: "Free publications on aging, caregiving, and health conditions" },
  { title: "Family Caregiver Alliance Resources", note: "Fact sheets, guides, and checklists for family caregivers" },
  { title: "AARP Caregiving Resource Center", note: "Downloadable toolkits, planners, and care guides" },
  { title: "Medicare Coverage Guide", note: "Official Medicare handbook and coverage information" },
  { title: "CDC Infection Control Resources", note: "Home healthcare infection prevention and control guidelines" },
  { title: "Home Care Association of America", note: "Industry standards, best practices, and policy documents" },
];
