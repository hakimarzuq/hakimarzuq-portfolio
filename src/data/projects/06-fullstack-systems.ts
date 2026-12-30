import type { Project } from "@/types/project";

export const fullstackSystemsProject: Project = {
  slug: "dentalink",
  index: "06",
  title: "Dentalink",
  subtitle: "Dental Clinic Booking App",
  category: "Web & Systems",
  statusBadge: "Flutter · Laravel",
  role: "Mobile & Backend Developer",
  timeline: "Academic Project",
  techStack: ["Flutter", "Dart", "Laravel", "PHP", "MySQL", "REST API"],
  summary:
    "A mobile app for dental clinics built with Flutter and Laravel. Patients can find nearby clinics on an interactive map, book visits, read consultation notes and prescriptions, and redeem Denta Point vouchers.",
  technicalHighlights: [
    "Built a 5 tab Flutter mobile app showing live Denta Point balances, voucher redemption, and shortcuts for Booking Klinik, Konsultasi, Denta AI, and Edukasi.",
    "Added clinic search, filters, scheduled booking tabs, an interactive regional map, and clinic cards showing distance and opening hours.",
    "Created patient profile screens covering consultation history, reviews, prescription records (Riwayat Resep), vouchers, and password settings.",
    "Built Laravel REST API endpoints and MySQL tables connecting patients, clinics, appointment schedules, and reward vouchers.",
  ],
  visualMotif: "fullstack",
  thumbnail: "/images/dentalink/00-cover-wide.webp",
  isSupportingProof: true,
  links: {
    github: "https://github.com/hakimarzuq",
  },
  pipelineIntro:
    "From patient booking flows and Flutter screens to Laravel REST APIs and MySQL tables.",
  pipeline: [
    {
      index: "01",
      stage: "Planning",
      tool: "Product Flow",
      title: "Patient User Flow",
      detail:
        "Mapped out sign in, clinic search, booking, consultation history, prescriptions, and voucher redemption.",
    },
    {
      index: "02",
      stage: "Database",
      tool: "MySQL",
      title: "Database Schema",
      detail:
        "Designed tables for patients, clinics, schedules, consultations, prescriptions, and Denta Point vouchers.",
    },
    {
      index: "03",
      stage: "Backend",
      tool: "Laravel · PHP",
      title: "REST API",
      detail:
        "Built JSON endpoints for authentication, clinic listings, appointment bookings, and patient history.",
    },
    {
      index: "04",
      stage: "Frontend",
      tool: "Flutter · Dart",
      title: "Mobile Interface",
      detail:
        "Built responsive home, booking map, and profile screens linked by a 5 tab bottom bar.",
    },
    {
      index: "05",
      stage: "Location",
      tool: "Map View",
      title: "Clinic Map Locator",
      detail:
        "Combined map pins with searchable clinic cards showing distance, hours, and open or closed status.",
    },
    {
      index: "06",
      stage: "Loyalty",
      tool: "Vouchers & Account",
      title: "Rewards & History",
      detail:
        "Wired up Denta Point vouchers, consultation and prescription logs, and password updates.",
    },
  ],
  systems: [
    {
      label: "Home & Shortcuts",
      detail:
        "Shows live Denta Point balance, quick voucher exchange, and direct shortcuts to Booking Klinik, Konsultasi, Denta AI, and Edukasi.",
    },
    {
      label: "Map Clinic Booking",
      detail:
        "Switch between new and scheduled bookings with search, filters, map pins, and live clinic status cards.",
    },
    {
      label: "History & Prescriptions",
      detail:
        "Keeps consultation history, clinic reviews (Rekaman Ulasan), and prescription records (Riwayat Resep) in one place.",
    },
    {
      label: "Vouchers & Account",
      detail:
        "Manage owned vouchers, exchange points, update passwords, and sign out safely.",
    },
  ],
  stillsHeading: "Mobile Interface Stills",
  screenshots: [
    {
      src: "/images/dentalink/01-home-dashboard.jpg",
      tag: "FLUTTER · HOME SCREEN",
      fit: "contain",
      bgColor: "#edf1f7",
      caption:
        "Home screen with Denta Point balance, voucher button, and shortcuts to booking, consultation, Denta AI, and education.",
    },
    {
      src: "/images/dentalink/02-clinic-booking-map.jpg",
      tag: "FLUTTER · BOOKING MAP",
      fit: "contain",
      bgColor: "#edf1f7",
      caption:
        "Clinic booking view with search filters, map pins, and clinic cards showing distance and opening hours.",
    },
    {
      src: "/images/dentalink/03-patient-profile.jpg",
      tag: "FLUTTER · PROFILE",
      fit: "contain",
      bgColor: "#edf1f7",
      caption:
        "Patient profile hub for consultation history, reviews, prescriptions, vouchers, and password settings.",
    },
  ],
};
