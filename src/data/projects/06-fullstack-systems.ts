import type { Project } from "@/types/project";

export const fullstackSystemsProject: Project = {
  slug: "dentalink",
  index: "06",
  title: "Dentalink",
  subtitle: "Dental Clinic Booking & Teleconsultation Mobile App",
  category: "Web & Systems",
  statusBadge: "Supporting Engineering Proof • Flutter + Laravel",
  role: "Mobile & Backend Developer",
  timeline: "Academic & Applied Project",
  techStack: ["Flutter", "Dart", "Laravel", "PHP", "MySQL", "REST API"],
  summary:
    "A cross-platform dental healthcare mobile app built with Flutter and Laravel, helping patients locate nearby clinics on an interactive map, schedule appointments, access consultations and prescriptions, and redeem Denta Point loyalty vouchers.",
  technicalHighlights: [
    "Patient Home Dashboard & Loyalty Flow (Flutter): Built a clean five-tab mobile interface featuring Denta Point balance tracking, voucher redemption, and quick access to Booking Klinik, Konsultasi, Denta AI, and Edukasi.",
    "Clinic Locator & Booking Module: Implemented clinic search, filter controls, active/scheduled booking tabs, an interactive regional map view, and live clinic status cards showing distance and operating hours.",
    "Patient Profile, History & Security: Structured dedicated views for consultation history, reviews, prescription records (Riwayat Resep), voucher management, and account password controls.",
    "Laravel REST API & Relational MySQL Schema: Designed backend endpoints and normalized database tables connecting patient profiles, clinics, appointment schedules, and reward vouchers.",
  ],
  visualMotif: "fullstack",
  thumbnail: "/images/dentalink/00-cover-wide.webp",
  isSupportingProof: true,
  links: {
    github: "https://github.com/hakimarzuq",
  },
  pipelineIntro:
    "From patient booking workflows and mobile UI architecture in Flutter to Laravel REST APIs and MySQL data modeling.",
  pipeline: [
    {
      index: "01",
      stage: "Planning",
      tool: "Product Flow",
      title: "Patient Journey Mapping",
      detail:
        "Defined core flows across onboarding, clinic search, booking, consultation, prescriptions, and voucher rewards.",
    },
    {
      index: "02",
      stage: "Database",
      tool: "MySQL",
      title: "Relational Schema Design",
      detail:
        "Modeled patients, clinics, schedules, consultations, prescriptions, and Denta Point voucher tables cleanly.",
    },
    {
      index: "03",
      stage: "Backend",
      tool: "Laravel · PHP",
      title: "REST API Integration",
      detail:
        "Exposed structured JSON endpoints for authentication, clinic listings, bookings, and user history records.",
    },
    {
      index: "04",
      stage: "Frontend",
      tool: "Flutter · Dart",
      title: "Cross-Platform Mobile UI",
      detail:
        "Built responsive home, map booking, and profile screens anchored by a consistent five-tab bottom navigation bar.",
    },
    {
      index: "05",
      stage: "Location",
      tool: "Map View",
      title: "Interactive Clinic Locator",
      detail:
        "Paired map pins with searchable clinic cards displaying distance, operating hours, and real-time open/closed status.",
    },
    {
      index: "06",
      stage: "Loyalty",
      tool: "Vouchers & Account",
      title: "Rewards & History Views",
      detail:
        "Connected Denta Point redemption, consultation/prescription history logs, and password management flows.",
    },
  ],
  systems: [
    {
      label: "Home & Quick Actions",
      detail:
        "Dashboard greeting card displaying live Denta Point balance, voucher exchange trigger, and one-tap navigation to Booking Klinik, Konsultasi, Denta AI, and Edukasi.",
    },
    {
      label: "Map-Based Clinic Booking",
      detail:
        "Segmented booking flow (Buat Jadwal Booking / Booking Terjadwal) with keyword search, filters, interactive map pins, and clinic availability cards.",
    },
    {
      label: "Activity & Prescription Logs",
      detail:
        "Centralized patient archive grouping consultation history, review records (Rekaman Ulasan), and prescription records (Riwayat Resep).",
    },
    {
      label: "Denta Point & Security",
      detail:
        "Reward module covering owned vouchers and voucher purchasing alongside standard password update and authenticated logout flows.",
    },
  ],
  stillsHeading: "Mobile Interface Stills",
  screenshots: [
    {
      src: "/images/dentalink/01-home-dashboard.jpg",
      tag: "FLUTTER · HOME DASHBOARD",
      fit: "contain",
      bgColor: "#edf1f7",
      caption:
        "Dentalink Home screen featuring the Graha Dental App header, Denta Point loyalty card, voucher exchange button, and quick-action tiles for Booking Klinik, Konsultasi, Denta AI, and Edukasi.",
    },
    {
      src: "/images/dentalink/02-clinic-booking-map.jpg",
      tag: "FLUTTER · BOOKING & MAP",
      fit: "contain",
      bgColor: "#edf1f7",
      caption:
        "Clinic Booking screen combining search/filter controls, segmented schedule tabs, an interactive regional map view with pin markers, and clinic status cards with distance and hours.",
    },
    {
      src: "/images/dentalink/03-patient-profile.jpg",
      tag: "FLUTTER · PROFILE & HISTORY",
      fit: "contain",
      bgColor: "#edf1f7",
      caption:
        "Patient Profile hub organizing consultation history, reviews, prescription records (Riwayat Resep), owned/purchasable vouchers, and account security actions.",
    },
  ],
};
