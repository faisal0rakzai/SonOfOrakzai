export type AnnouncementCategory =
  | "Leadership & Governance"
  | "Programme Announcements"
  | "Organizational Notices"
  | "Humanitarian Updates"
  | "Community Information"
  | "Important Public Alerts";

export type AnnouncementRecord = {
  slug: string;
  date: string;
  dateTime: string;
  title: string;
  body: string;
  category: AnnouncementCategory;
  sourceTag: string;
};

// Records below preserve the announcements already published on the site.
// Do not add leadership decisions, documents, contacts or claims without verification.
export const announcements: AnnouncementRecord[] = [
  {
    slug: "membership-registration-2026-27",
    date: "July 20, 2026",
    dateTime: "2026-07-20",
    title: "Membership Registration for 2026–27 Is Now Open",
    body: "All existing and new members are invited to complete their annual registration for the 2026–27 membership cycle. Early registration closes August 31, 2026. Visit the Join page or contact your regional representative.",
    category: "Community Information",
    sourceTag: "Membership",
  },
  {
    slug: "scholarship-deadline-extended-2026",
    date: "July 18, 2026",
    dateTime: "2026-07-18",
    title: "Scholarship Application Deadline Extended to August 20, 2026",
    body: "Due to high demand, the deadline for the 2026 Global Scholarship Programme has been extended. All eligible candidates are encouraged to apply through the official portal.",
    category: "Programme Announcements",
    sourceTag: "Education",
  },
  {
    slug: "executive-committee-2026-28",
    date: "July 10, 2026",
    dateTime: "2026-07-10",
    title: "New Board Members Elected — Executive Committee 2026–28",
    body: "Following a transparent election process, six new Executive Committee members have been elected to serve the 2026–28 term. Full profiles will be published on the Leadership page.",
    category: "Leadership & Governance",
    sourceTag: "Governance",
  },
  {
    slug: "flood-response-south-orakzai",
    date: "June 30, 2026",
    dateTime: "2026-06-30",
    title: "Emergency Relief Fund Activated — Flood Response, South Orakzai",
    body: "In response to recent flooding, Orakzai Foundation has activated its Emergency Relief Fund. Donations are being directed to affected families immediately. Bank details available on the Donate page.",
    category: "Humanitarian Updates",
    sourceTag: "Relief",
  },
  {
    slug: "annual-financial-audit-2025",
    date: "June 15, 2026",
    dateTime: "2026-06-15",
    title: "Annual Financial Audit 2025 — Report Published",
    body: "The independently audited annual financial report for the year ending December 2025 has been published. Download it from the Financial Transparency page.",
    category: "Organizational Notices",
    sourceTag: "Finance",
  },
  {
    slug: "mobile-app-beta-testing",
    date: "May 28, 2026",
    dateTime: "2026-05-28",
    title: "Orakzai Foundation Launches Official Mobile App — Beta Testing",
    body: "We are pleased to announce the beta launch of the Orakzai Foundation mobile application for Android and iOS. Beta testers can register via the membership portal.",
    category: "Programme Announcements",
    sourceTag: "Technology",
  },
];

export const announcementCategories: AnnouncementCategory[] = [
  "Leadership & Governance",
  "Programme Announcements",
  "Organizational Notices",
  "Humanitarian Updates",
  "Community Information",
  "Important Public Alerts",
];
