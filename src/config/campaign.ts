export type RoleId =
  | "competitor"
  | "students"
  | "faculty"
  | "industry"
  | "supporter";
export type LevelId =
  | "svp_vp"
  | "sr_director"
  | "director"
  | "sr_manager"
  | "distinguished"
  | "principal"
  | "senior"
  | "ic1_ic2";

export interface RoleDefinition {
  id: RoleId;
  badgeColorClass: string;
}

export interface LevelDefinition {
  id: LevelId;
  barColor: string;
  column: 1 | 2;
}

export const CAMPAIGN_CONFIG = {
  /** Monogram shown inside the red square logo badge */
  monogram: "C",
  /** Brand split into primary + red highlighted suffix */
  brandPrefix: "Stay with ",
  brandAccent: "ChinaSCC",
  handle: "@StayWithChinaSCC",
  hashtags: "#StayWithChinaSCC #ISC27_SCC #StudentClusterCompetition",
  siteUrl: "https://staywithchinascc.org",
  repoUrl: "https://github.com/HeZeBang/stay-with-chinascc",
  /** Baseline target for community participation progress bar */
  organizationTotalHeadcount: 1000,
  /** Set to true if you want new signatures to wait for /admin approval before appearing publicly */
  requireModeration: false,
  /** Set to true to close the signing form and preserve existing signatures */
  signingClosed: false,
  /** Show the top yellow announcement banner */
  showAnnouncementBanner: true,
  /** Recipient email for custom letter page */
  boardEmail: "info@isc-hpc.com",
  /** Wayback Machine snapshot link */
  waybackUrl:
    "https://web.archive.org/web/20261215182125/https://isc-hpc.com/program/student-cluster-competition/",
  /** Pre-removal announcement URL */
  announcementUrl: "https://ghostarchive.org/archive/Xx6JS",
  /** Pre-competition meeting YouTube video */
  youtubeUrl: "https://www.youtube.com/watch?v=syCIaG7r2t4",
  /** ISC official general/feedback contact page */
  iscFeedbackUrl: "https://isc-hpc.com/contact-general-request/",
  /** Pre-removal ISC official LinkedIn announcement post */
  linkedinUrl:
    "https://www.linkedin.com/feed/update/urn:li:activity:7536052194190671872/",

  roles: [
    {
      id: "competitor",
      badgeColorClass: "border-amber-500/50 text-amber-700 bg-amber-500/10",
    },
    {
      id: "students",
      badgeColorClass: "border-cyan-600/45 text-cyan-700 bg-cyan-500/10",
    },
    {
      id: "faculty",
      badgeColorClass: "border-purple-600/45 text-purple-700 bg-purple-500/10",
    },
    {
      id: "industry",
      badgeColorClass: "border-emerald-600/45 text-emerald-700 bg-emerald-500/10",
    },
    {
      id: "supporter",
      badgeColorClass: "border-neutral-400 text-[#2b2a2e] bg-black/5",
    },
  ] as RoleDefinition[],

  levels: [
    { id: "svp_vp", barColor: "#80b800", column: 1 },
    { id: "sr_director", barColor: "#0d9488", column: 1 },
    { id: "director", barColor: "#2563eb", column: 1 },
    { id: "sr_manager", barColor: "#d97706", column: 1 },
    { id: "distinguished", barColor: "#80b800", column: 2 },
    { id: "principal", barColor: "#0d9488", column: 2 },
    { id: "senior", barColor: "#2563eb", column: 2 },
    { id: "ic1_ic2", barColor: "#d97706", column: 2 },
  ] as LevelDefinition[],

  socialLinks: {
    xProfile: "https://x.com/search?q=%23StayWithChinaSCC",
    instagram: "https://github.com/",
    tiktok: "https://www.isc-hpc.com/",
  },
} as const;
