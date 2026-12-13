import { lazy } from 'react'

const CareerRoadmap = lazy(() => import('./career_roadmap_v2.jsx'))
const SideHustleGuide = lazy(() => import('./side_hustle_guide.jsx'))
const WellnessPlan = lazy(() => import('./wellness_plan.jsx'))
const ChildDevelopment = lazy(() => import('./ChildDevelopmentGuide.jsx'))
const WealthMasterPlan = lazy(() => import('./wealth_master_plan.jsx'))
const MicroSaaSGuide = lazy(() => import('./Service-based_micro-business_guide.jsx'))
const ProtectionPlan = lazy(() => import('./protection_blueprint.jsx'))
const DsaDeepRef = lazy(() => import('./dsa_deep_reference.jsx'))
const BiflIndiaguide = lazy(() => import('./BIFLIndiaGuide.jsx'))
const DomainMastery = lazy(() => import('./kp_domain_mastery.jsx'))
const NatureGuide = lazy(() => import('./kp_true_nature_guide.jsx'))
const SeniorEngineerChecklist = lazy(() => import('./SeniorEngineerChecklist.jsx'))
const DomainInterviewPrep = lazy(() => import('./kp_interview_qa_v2.jsx'))
const SpeakingFluency = lazy(() => import('./SpeakingFluency.jsx'))
const DailyPowerRoutine = lazy(() => import('./kp_daily_power_guide.jsx'))
const InterviewPrep = lazy(() => import('./interview_preparation.jsx'))
const HexawareTech = lazy(() => import('./hexaware-prep.jsx'))
const LinuxZeroToHero = lazy(() => import('./LinuxZeroToHero.jsx'))
const LinuxCareRoutine = lazy(() => import('./LinuxCareRoutine.jsx'))
const HomeKeeperGuide = lazy(() => import('./Homekeeper.jsx'))
const HomekeeperGuidemd = lazy(() =>
  import('./MarkdownGuide.jsx').then(module => ({ default: module.HomekeeperGuide }))
)
const CareerPrep2027 = lazy(() => import('./career-prep-2027.jsx'))

export const GUIDES = [
  {
    id: 'career',
    name: 'Career Roadmap',
    icon: '🎯',
    description: 'Java engineer roadmap with DSA & system design',
    component: CareerRoadmap,
    children: [
      {
        id: 'dsa',
        name: 'DSA Deep Reference',
        icon: '📚',
        description: 'Comprehensive reference for DSA concepts and problems',
        component: DsaDeepRef
      },
      {
        id: 'domain-mastery',
        name: 'Domain Mastery',
        icon: '🧠',
        description: 'Deep dive into domain-specific knowledge and skills',
        component: DomainMastery
      },
      {
        id: 'domain-interview-prep',
        name: 'Domain Interview Prep',
        icon: '💼',
        description: 'Preparation strategies for domain-specific job interviews',
        component: DomainInterviewPrep
      },
      {
        id: 'senior-engineer-checklist',
        name: "Senior Engineer Checklist",
        icon: '🛠️',
        description: 'Senior Engineer domain checklist HTML guide',
        component: SeniorEngineerChecklist
      },
      {
        id: 'speaking-fluency',
        name: 'Speaking Fluency Guide',
        icon: '🗣️',
        description: 'Guide to improving speaking fluency and communication skills',
        component: SpeakingFluency
      },
      {
        id: 'linux-zero-to-hero',
        name: 'Linux Zero To Hero Guide',
        icon: '🐧',
        description: 'Comprehensive guide to mastering Linux from beginner to advanced',
        component: LinuxZeroToHero
      },
      {
        id: 'linux-care-routine',
        name: 'Linux Care Routine',
        icon: '🛡️',
        description: 'Guide to maintaining and optimizing your Linux system',
        component: LinuxCareRoutine
      },
      {
        id: 'homekeeper-guide-html',
        name: 'Homekeeper Guide (HTML)',
        icon: '🏠',
        description: 'Maintenance script guide for your Acer Swift Neo (HTML version)',
        component: HomeKeeperGuide
      },
      {
        id: 'homekeeper-guide',
        name: 'Homekeeper Guide',
        icon: '🏠',
        description: 'Maintenance script guide for your Acer Swift Neo',
        component: HomekeeperGuidemd
      }
    ]
  },
  {
    id: 'wellness',
    name: 'Wellness Plan',
    icon: '🧘',
    description: 'Physical and mental wellness strategies',
    component: WellnessPlan
  },
  {
    id: 'childdevelopment',
    name: 'Child Development',
    icon: '👶',
    description: 'Guidelines for child development and parenting',
    component: ChildDevelopment
  },
  {
    id: 'wealth',
    name: 'Wealth Master Plan',
    icon: '💎',
    description: 'Personal wealth-building roadmap for age 36+',
    component: WealthMasterPlan,
    children: [
      {
        id: 'protection',
        name: 'Protection Plan',
        icon: '🛡️',
        description: 'Comprehensive protection strategies for your assets',
        component: ProtectionPlan
      },
      {
        id: 'sidehustle',
        name: 'Side Hustle Guide',
        icon: '💰',
        description: 'Revenue diversification and income stream ideas',
        component: SideHustleGuide
      },
      {
        id: 'micro-saas',
        name: 'Micro SaaS Guide',
        icon: '💻',
        description: 'Guide to building and scaling a micro SaaS business',
        component: MicroSaaSGuide
      }
    ]
  },
  {
    id: 'bifl-india',
    name: 'BIFL India Guide',
    icon: '🇮🇳',
    description: 'Comprehensive guide for BIFL in India',
    component: BiflIndiaguide
  },
  {
    id: 'nature-guide',
    name: 'True Nature Guide',
    icon: '🌲',
    description: 'Guide to understanding and connecting with the natural world',
    component: NatureGuide
  },
  {
    id: 'daily-power-routine',
    name: 'Daily Power Routine',
    icon: '⚡',
    description: 'Guide to maximizing daily productivity and energy',
    component: DailyPowerRoutine
  },
  {
    id: 'interview',
    name: 'Interview Preparation',
    icon: '💼',
    description: 'Preparation strategies for job interviews',
    component: InterviewPrep,
    children: [
      {
        id: 'HexawareTech',
        name: 'Hexaware Technologies',
        icon: '🏢',
        description: 'Comprehensive guide for Hexaware Technologies',
        component: HexawareTech
      },
      {
        id: 'career-prep-2027',
        name: 'Career Prep 2027',
        icon: '🚀',
        description: 'Guide for career preparation in 2027',
        component: CareerPrep2027
      }
    ]
  }
]
