// Shared mock data + types for IronMind

export type Priority = "critical" | "high" | "normal" | "low";
export type Category =
  | "executive"
  | "financial"
  | "meeting"
  | "vendor"
  | "recruiting"
  | "internal"
  | "newsletter"
  | "notification";
export type Decision = "approve" | "auto-send" | "review" | "ignore";
export type Status = "pending" | "sent" | "ignored" | "processing" | "drafted";

export interface EmailItem {
  id: string;
  senderName: string;
  senderEmail: string;
  senderInitials: string;
  subject: string;
  original: string;
  threadId: string;
  summary: string;
  category: Category;
  priority: Priority;
  needsReply: boolean;
  decision: Decision;
  replySubject?: string;
  replyBody?: string;
  status: Status;
  processedAt: string;   // ISO
  processedRelative: string;
  confidence: number;    // 0-100
  reasoning: string[];
  processingMs: number;
  model: "Gemini 1.5 Pro" | "Groq Llama 3.1 70B" | "Gemini 1.5 Flash";
}

export const emails: EmailItem[] = [
  {
    id: "eml_9821",
    senderName: "Rebecca Chen",
    senderEmail: "rebecca.chen@meridian.vc",
    senderInitials: "RC",
    subject: "Term sheet — Series B lead, need signature by Thursday",
    original:
      "Hi Alex,\n\nAttached is the finalized term sheet for Meridian's Series B lead. Legal has cleared the redlines from Monday. We'd like your countersignature by end of day Thursday so we can close alongside the syndicate.\n\nHappy to jump on a call tomorrow if anything is unclear.\n\nBest,\nRebecca",
    threadId: "th_44a1",
    summary:
      "Meridian VC is leading your Series B. Term sheet is finalized post-redlines and requires countersignature by Thursday EOD.",
    category: "financial",
    priority: "critical",
    needsReply: true,
    decision: "approve",
    replySubject: "Re: Term sheet — Series B lead, need signature by Thursday",
    replyBody:
      "Rebecca,\n\nThank you — I've reviewed the finalized version and it looks aligned with our last conversation. I'll countersign tomorrow morning after a final pass with counsel. Let's hold a 20-minute call at 10:30 AM PT to confirm the closing sequence with the syndicate.\n\nAlex",
    status: "pending",
    processedAt: new Date(Date.now() - 4 * 60_000).toISOString(),
    processedRelative: "4m ago",
    confidence: 96,
    reasoning: [
      "Executive sender (Managing Partner, Meridian VC)",
      "Financial discussion — Series B term sheet",
      "Time-sensitive: hard deadline Thursday EOD",
      "Prior thread context — 3 previous exchanges",
      "Human approval strongly recommended",
    ],
    processingMs: 1420,
    model: "Gemini 1.5 Pro",
  },
  {
    id: "eml_9820",
    senderName: "Jordan Alvarez",
    senderEmail: "jordan@stripe.com",
    senderInitials: "JA",
    subject: "Enterprise pricing follow-up",
    original:
      "Alex — following up on the enterprise volume tier we discussed. Sending over a formal quote today and would love your feedback before we lock it into contract.",
    threadId: "th_44b7",
    summary:
      "Stripe account exec is sending a formal enterprise quote and requesting feedback before contracting.",
    category: "vendor",
    priority: "high",
    needsReply: true,
    decision: "approve",
    replySubject: "Re: Enterprise pricing follow-up",
    replyBody:
      "Jordan,\n\nAppreciated — please send it through today and I'll route to finance for a review pass. We can regroup Friday if the numbers align.\n\nAlex",
    status: "pending",
    processedAt: new Date(Date.now() - 11 * 60_000).toISOString(),
    processedRelative: "11m ago",
    confidence: 88,
    reasoning: [
      "Known vendor contact (Stripe)",
      "Ongoing procurement thread",
      "Non-urgent, response window > 24h",
      "Standard commercial reply pattern",
    ],
    processingMs: 980,
    model: "Gemini 1.5 Pro",
  },
  {
    id: "eml_9819",
    senderName: "Priya Kapoor",
    senderEmail: "priya.kapoor@ironmind.ai",
    senderInitials: "PK",
    subject: "Board deck v4 — feedback before Thursday",
    original:
      "Sharing v4 of the board deck. I've reflected your comments on slides 7–12 and rebuilt the growth section. Would love a final pass tonight.",
    threadId: "th_44c2",
    summary:
      "Chief of Staff shared board deck v4 with growth section rebuilt. Requests a final review before Thursday.",
    category: "internal",
    priority: "high",
    needsReply: true,
    decision: "approve",
    replySubject: "Re: Board deck v4 — feedback before Thursday",
    replyBody:
      "Priya,\n\nWill review tonight. Please add a slide summarizing net revenue retention by cohort before I circulate to the board.\n\nA",
    status: "pending",
    processedAt: new Date(Date.now() - 22 * 60_000).toISOString(),
    processedRelative: "22m ago",
    confidence: 92,
    reasoning: [
      "Internal team lead (Chief of Staff)",
      "Board preparation — high impact",
      "Deadline within 48 hours",
      "Continuation of active review thread",
    ],
    processingMs: 1120,
    model: "Gemini 1.5 Pro",
  },
  {
    id: "eml_9818",
    senderName: "Marcus Feld",
    senderEmail: "marcus.feld@sequoia.com",
    senderInitials: "MF",
    subject: "Intro to the CFO at Ramp",
    original:
      "Alex — happy to introduce you to Sarah at Ramp. She's expecting your note. Copying her here.",
    threadId: "th_44d9",
    summary:
      "Sequoia partner facilitated a warm intro to Ramp's CFO. Awaiting acknowledgement.",
    category: "executive",
    priority: "normal",
    needsReply: true,
    decision: "auto-send",
    replySubject: "Re: Intro to the CFO at Ramp",
    replyBody:
      "Marcus, thank you — appreciated. Sarah, great to connect; I'll send a separate note to find time next week.\n\nAlex",
    status: "sent",
    processedAt: new Date(Date.now() - 47 * 60_000).toISOString(),
    processedRelative: "47m ago",
    confidence: 94,
    reasoning: [
      "Standard double-opt-in intro pattern",
      "Low risk, no financial commitments",
      "Executive courtesy reply required",
      "Auto-send rule matched",
    ],
    processingMs: 640,
    model: "Groq Llama 3.1 70B",
  },
  {
    id: "eml_9817",
    senderName: "Recruiting Bot",
    senderEmail: "no-reply@lever.co",
    senderInitials: "RB",
    subject: "3 new applicants for Senior Platform Engineer",
    original:
      "You have 3 new applicants: Amara O., Kenji T., and Lila F. Review them in Lever.",
    threadId: "th_44e1",
    summary:
      "Automated Lever notification with 3 new applicants for an open engineering role.",
    category: "recruiting",
    priority: "low",
    needsReply: false,
    decision: "ignore",
    status: "ignored",
    processedAt: new Date(Date.now() - 68 * 60_000).toISOString(),
    processedRelative: "1h 8m ago",
    confidence: 99,
    reasoning: [
      "Automated system notification",
      "No sender expecting a reply",
      "Recruiting handled by hiring lead",
      "Ignore rule matched — 'lever.co notifications'",
    ],
    processingMs: 210,
    model: "Gemini 1.5 Flash",
  },
  {
    id: "eml_9816",
    senderName: "Elena Voss",
    senderEmail: "elena.voss@openai.com",
    senderInitials: "EV",
    subject: "Quick call — enterprise API commitments",
    original:
      "Alex, would love 20 minutes this week to walk through updated enterprise commitments and volume pricing. Tuesday or Wednesday afternoon works my side.",
    threadId: "th_44f4",
    summary:
      "OpenAI account lead requests a 20-minute call this week to review enterprise API commitments.",
    category: "meeting",
    priority: "normal",
    needsReply: true,
    decision: "review",
    replySubject: "Re: Quick call — enterprise API commitments",
    replyBody:
      "Elena,\n\nWednesday at 2:30 PM PT works. Sending an invite with a Meet link.\n\nAlex",
    status: "drafted",
    processedAt: new Date(Date.now() - 92 * 60_000).toISOString(),
    processedRelative: "1h 32m ago",
    confidence: 74,
    reasoning: [
      "Meeting request from vendor contact",
      "Calendar conflict detected Tuesday 2–4 PM",
      "Ambiguous time — human confirmation recommended",
      "Confidence below auto-send threshold (85%)",
    ],
    processingMs: 1310,
    model: "Gemini 1.5 Pro",
  },
  {
    id: "eml_9815",
    senderName: "The Information",
    senderEmail: "briefing@theinformation.com",
    senderInitials: "TI",
    subject: "Weekly briefing — AI infrastructure roundup",
    original: "This week in AI infrastructure...",
    threadId: "th_44g0",
    summary: "Weekly newsletter briefing. No response expected.",
    category: "newsletter",
    priority: "low",
    needsReply: false,
    decision: "ignore",
    status: "ignored",
    processedAt: new Date(Date.now() - 145 * 60_000).toISOString(),
    processedRelative: "2h 25m ago",
    confidence: 99,
    reasoning: [
      "Recognized newsletter sender",
      "No reply expected",
      "Ignore rule — 'briefing@theinformation.com'",
    ],
    processingMs: 180,
    model: "Gemini 1.5 Flash",
  },
];

export const kpis = {
  todaysInbox: 148,
  waitingApproval: 12,
  repliesSent: 34,
  ignored: 62,
  queue: 4,
  autoReplyRate: 61,
  approvalRate: 92,
  avgProcessMs: 940,
};

export const priorityDistribution = [
  { label: "Critical", value: 6, color: "var(--crimson)" },
  { label: "High", value: 18, color: "var(--amber)" },
  { label: "Normal", value: 74, color: "var(--emerald)" },
  { label: "Low", value: 50, color: "var(--teal)" },
];

export const categoryDistribution = [
  { label: "Executive", value: 14 },
  { label: "Financial", value: 22 },
  { label: "Meeting", value: 19 },
  { label: "Vendor", value: 17 },
  { label: "Recruiting", value: 11 },
  { label: "Internal", value: 28 },
  { label: "Newsletter", value: 21 },
  { label: "Notification", value: 16 },
];

export const decisionDistribution = [
  { label: "Approve", value: 32, color: "var(--emerald)" },
  { label: "Auto-send", value: 41, color: "var(--teal)" },
  { label: "Review", value: 13, color: "var(--amber)" },
  { label: "Ignore", value: 62, color: "var(--cool-gray)" },
];

// Last 14 days daily volume
export const dailyVolume = [82, 96, 74, 118, 132, 88, 64, 102, 121, 149, 138, 156, 140, 148];

export interface ActivityEvent {
  id: string;
  ts: string;         // relative
  kind: "received" | "analyzed" | "prioritized" | "drafted" | "waiting" | "approved" | "sent" | "ignored";
  title: string;
  detail: string;
}

export const activity: ActivityEvent[] = [
  { id: "a1", ts: "just now", kind: "received", title: "Email received", detail: "Rebecca Chen — Term sheet — Series B lead" },
  { id: "a2", ts: "1s ago", kind: "analyzed", title: "AI analyzed intent", detail: "Financial · Time-sensitive · Executive sender" },
  { id: "a3", ts: "2s ago", kind: "prioritized", title: "Priority detected", detail: "Critical · confidence 96%" },
  { id: "a4", ts: "3s ago", kind: "drafted", title: "Reply drafted", detail: "148 words · Gemini 1.5 Pro · 1.42s" },
  { id: "a5", ts: "4s ago", kind: "waiting", title: "Waiting approval", detail: "Human approval recommended" },
  { id: "a6", ts: "6m ago", kind: "approved", title: "Approved", detail: "Jordan Alvarez — Enterprise pricing follow-up" },
  { id: "a7", ts: "6m ago", kind: "sent", title: "Reply sent", detail: "Delivered via Gmail · thread th_44b7" },
  { id: "a8", ts: "12m ago", kind: "ignored", title: "Ignored safely", detail: "Lever notification · rule matched" },
];

export const liveFeed = [
  "Reading email from rebecca.chen@meridian.vc…",
  "Analyzing intent · financial · time-sensitive…",
  "Priority detected · critical · 96%…",
  "Generating executive reply · Gemini 1.5 Pro…",
  "Waiting human approval…",
  "Reply sent · Jordan Alvarez · Stripe…",
  "Ignored safely · Lever notification…",
  "Reading email from priya.kapoor@ironmind.ai…",
  "Analyzing intent · internal · high priority…",
  "Drafting concise reply · 92% confidence…",
];
