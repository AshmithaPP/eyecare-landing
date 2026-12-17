export interface MediaSlotConfig {
  id: string;
  src: string;
  alt: string;
  label: string;
  aspect?: string;
}

/**
 * Central media mapping for Insight CareConnect.
 * Upload your images into `public/images/` using the matching filenames below,
 * or update the `src` paths here to point to your uploaded files.
 */
export const MEDIA_SLOTS = {
  hero: {
    id: "hero",
    src: "/images/hero-hospital-crm.png",
    alt: "Insight CareConnect AI-powered hospital CRM enquiry to appointment workflow",
    label: "Hero Visual — Hospital CRM Platform",
  },
  problem01: {
    id: "problem-01",
    src: "/images/problem-01-missed-enquiries.png",
    alt: "Missed patient enquiries across calls and WhatsApp during busy hours",
    label: "01 — Missed Patient Enquiries",
  },
  problem02: {
    id: "problem-02",
    src: "/images/problem-02-manual-followup.png",
    alt: "Manual hospital follow-up processes and reminders",
    label: "02 — Manual Follow-Up Processes",
  },
  problem03: {
    id: "problem-03",
    src: "/images/problem-03-missed-appointments.png",
    alt: "Missed appointment opportunities due to delayed communication",
    label: "03 — Missed Appointment Opportunities",
  },
  problem04: {
    id: "problem-04",
    src: "/images/problem-04-marketing-leads.png",
    alt: "Marketing leads from Google, Facebook, and Instagram not converting",
    label: "04 — Marketing Leads Not Converting",
  },
  problem05: {
    id: "problem-05",
    src: "/images/problem-05-centralised-management.png",
    alt: "Scattered patient conversations and follow-up information",
    label: "05 — No Centralised Patient Management",
  },
  solution: {
    id: "solution",
    src: "/images/solution-digital-employee.png",
    alt: "Insight CareConnect — Meet Your Hospital's Next Digital Employee",
    label: "Section 3 — Insight CareConnect Solution",
  },
  featuresOverview: {
    id: "features-overview",
    src: "/images/features-overview.png",
    alt: "Everything Your Hospital Needs to Manage Patient Relationships",
    label: "Section 4 — Key Features Overview",
  },
  featureFrontDesk: {
    id: "feature-front-desk",
    src: "/images/feature-front-desk.png",
    alt: "Front Desk Management interface",
    label: "Front Desk Management",
  },
  featureDoctor: {
    id: "feature-doctor",
    src: "/images/feature-doctor-management.png",
    alt: "Doctor Management and coordination interface",
    label: "Doctor Management",
  },
  featureAppointment: {
    id: "feature-appointment",
    src: "/images/feature-appointment-management.png",
    alt: "Appointment Management and scheduling",
    label: "Appointment Management",
  },
  featureCampaign: {
    id: "feature-campaign",
    src: "/images/feature-campaign-management.png",
    alt: "Campaign Management for social media and email",
    label: "Campaign Management",
  },
  featureSurgeryFollowUp: {
    id: "feature-surgery-followup",
    src: "/images/feature-pre-post-surgery.png",
    alt: "Pre and Post-Surgery Follow-Up workflow",
    label: "Pre & Post-Surgery Follow-Up",
  },
  featureAiAssistant: {
    id: "feature-ai-assistant",
    src: "/images/feature-ai-assistant.png",
    alt: "AI Assistant for patient engagement",
    label: "AI Assistant",
  },
  featureReminders: {
    id: "feature-reminders",
    src: "/images/feature-automated-reminders.png",
    alt: "Automated Reminders for patient appointments",
    label: "Automated Reminders",
  },
  featureSurgeryPipeline: {
    id: "feature-surgery-pipeline",
    src: "/images/feature-surgery-pipeline.png",
    alt: "Surgery Pipeline Management board",
    label: "Surgery Pipeline Management",
  },
  patientEngagement: {
    id: "patient-engagement",
    src: "/images/patient-engagement.png",
    alt: "Centralised patient communication across WhatsApp, calls, and SMS",
    label: "Section 5 — Patient Engagement",
  },
  marketingFunnel: {
    id: "marketing-funnel",
    src: "/images/marketing-funnel.png",
    alt: "Patient acquisition funnel and campaign conversion tracking",
    label: "Section 6 — Marketing & Lead Funnel",
  },
  benefitsOverview: {
    id: "benefits-overview",
    src: "/images/benefits-overview.png",
    alt: "Transform the Way Your Hospital Manages Patient Relationships",
    label: "Section 7 — Hospital CRM Benefits",
  },
  how01: {
    id: "how-01",
    src: "/images/how-01-capture-enquiries.png",
    alt: "Capture Patient Enquiries from marketing and communication channels",
    label: "Step 01 — Capture Patient Enquiries",
  },
  how02: {
    id: "how-02",
    src: "/images/how-02-engage-followup.png",
    alt: "Engage & Follow Up with automated reminders",
    label: "Step 02 — Engage & Follow Up",
  },
  how03: {
    id: "how-03",
    src: "/images/how-03-manage-appointments.png",
    alt: "Manage Appointments and follow-up activities",
    label: "Step 03 — Manage Appointments",
  },
  how04: {
    id: "how-04",
    src: "/images/how-04-monitor-performance.png",
    alt: "Monitor Performance, lead progress and campaign conversions",
    label: "Step 04 — Monitor Performance",
  },
  finalUpgrade: {
    id: "final-upgrade",
    src: "/images/final-2027-upgrade.png",
    alt: "Make 2027 Your Hospital's AI Upgrade with Insight CareConnect",
    label: "Section 9 — 2027 AI Upgrade Visual",
  },
} as const satisfies Record<string, MediaSlotConfig>;
