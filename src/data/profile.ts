import { SITE_DOMAIN } from "@/lib/site";
import type {
  CredentialItem,
  EducationInfo,
  SkillCategory,
} from "@/types/profile";

export type { CredentialItem, EducationInfo, SkillCategory } from "@/types/profile";

export const PROFILE = {
  legalName: "Adli Hakimarzuq Sabekti",
  handle: "hakimarzuq",
  domain: SITE_DOMAIN,
  githubUrl: "https://github.com/hakimarzuq",
  linkedinUrl: "https://www.linkedin.com/in/adli-hakimarzuq-sabekti",
  email: "adlihakimarzuq.s@gmail.com",
  education: {
    degree: "Diploma 3 (D3) in Informatics Engineering",
    period: "2024 – 2027 (Expected)",
    gpa: "GPA 3.64 / 4.00",
    institution: "Politeknik Negeri Semarang",
  } satisfies EducationInfo,
  credentials: [
    {
      title: "Game Application Development Participant — KMIPN VIII 2026",
      issuer: "Team Triad · Niskala: The Chosen Bloodline",
    },
    {
      title: "ICSE-IK2B-2026 Certificate of Completion",
      issuer: "Cisco Networking Academy",
    },
  ] satisfies CredentialItem[],
  about: {
    paragraphs: [
      "I deliver full-cycle interactive projects from early gameplay prototypes to playable builds — designing cooperative puzzle mechanics, C# combat state machines, and custom 30 FPS character animations in Blender integrated directly into Unity.",
      "Alongside primary game development in Unity and Unreal Engine 5, I build responsive 2D/3D interactive web interfaces with Next.js and Three.js, backed by practical full-stack and mobile engineering experience in Flutter, Laravel, and PostgreSQL.",
    ],
  },
} as const;

export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    index: "01",
    title: "Game Dev & 3D",
    items: [
      "Unity (C#)",
      "Unreal Engine 5",
      "Blender & Custom 3D Animation",
      "MetaHuman, Faceform Wrap & MetaTailor",
      "Mixamo & Tripo AI",
      "Gameplay Mechanics & Animator Integration",
      "3D Asset Pipeline",
    ],
  },
  {
    index: "02",
    title: "Interactive & Web",
    items: [
      "Next.js & React",
      "TypeScript",
      "Three.js / React Three Fiber",
      "Interactive 3D Web & UI/UX",
      "HTML / CSS & Tailwind CSS",
      "Figma",
    ],
  },
  {
    index: "03",
    title: "Mobile, Backend & Data",
    items: [
      "Flutter (Dart)",
      "Laravel (PHP)",
      "Python & OpenCV",
      "PostgreSQL & Supabase",
      "Firebase Realtime Database",
      "Git & GitHub",
    ],
  },
];
