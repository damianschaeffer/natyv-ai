export type PublicOffer = {
  slug: string;
  name: string;
  description: string;
  amountCents: number;
  firstChargeCents: number;
  recurringCents?: number;
  eyebrow: string;
  featured?: boolean;
};

export type PublicSubscriptionOffer = {
  slug: string;
  name: string;
  description: string;
  amountCents: number;
  interval: "month";
  eyebrow: string;
  featured?: boolean;
};

/**
 * Display catalog for the self-serve offer shelf. The Supabase Edge Function
 * remains authoritative for amounts, descriptions, and fulfillment policy;
 * these values render the buyer-facing choices and are checked against that
 * catalog in the deployment handoff.
 */
export const PUBLIC_OFFERS: readonly PublicOffer[] = [
  {
    slug: "instant_ai_opportunity_snapshot",
    name: "Instant AI Opportunity Snapshot",
    description: "A concise, decision-ready snapshot of the highest-value AI opportunity for your business.",
    amountCents: 4900,
    firstChargeCents: 4900,
    eyebrow: "Fastest start",
    featured: true,
  },
  {
    slug: "revenue_leak_monitor_setup",
    name: "Revenue Leak Monitor Setup",
    description: "A focused setup that identifies and tracks the revenue leaks costing your business money.",
    amountCents: 4900,
    firstChargeCents: 14800,
    recurringCents: 9900,
    eyebrow: "Find missed money",
  },
  {
    slug: "ai_operator_pack",
    name: "AI Operator Pack",
    description: "A focused operator workflow pack with implementation-ready prompts, SOPs, and next actions.",
    amountCents: 7900,
    firstChargeCents: 9800,
    recurringCents: 1900,
    eyebrow: "Turn insight into action",
    featured: true,
  },
  {
    slug: "ai_front_desk_launch_pack",
    name: "Smart Phone System Launch Pack",
    description: "Launch-ready Smart Phone System setup for Smart web calls, qualification, and safe handoff.",
    amountCents: 19900,
    firstChargeCents: 39800,
    recurringCents: 19900,
    eyebrow: "Customer response",
  },
  {
    slug: "vertical_quickstart",
    name: "Vertical Quickstart",
    description: "A practical industry-specific quickstart for deploying a narrow AI workflow fast.",
    amountCents: 19900,
    firstChargeCents: 39800,
    recurringCents: 19900,
    eyebrow: "Narrow and practical",
  },
  {
    slug: "missed_call_recovery_sprint",
    name: "Missed-Call Recovery Sprint",
    description: "A focused sprint to turn missed calls into captured leads and booked follow-up.",
    amountCents: 24900,
    firstChargeCents: 34800,
    recurringCents: 9900,
    eyebrow: "Recover demand",
  },
  {
    slug: "vertical_agent_kit",
    name: "Vertical Agent Kit",
    description: "A narrow, industry-specific agent kit designed for immediate operational use.",
    amountCents: 29900,
    firstChargeCents: 59800,
    recurringCents: 29900,
    eyebrow: "Deploy a workflow",
  },
  {
    slug: "revenue_leak_assessment_plus",
    name: "Revenue-Leak Assessment Plus",
    description: "A deeper, evidence-backed assessment of the highest-value revenue leaks and fixes.",
    amountCents: 75000,
    firstChargeCents: 75000,
    eyebrow: "Evidence-backed",
  },
  {
    slug: "agency_partner_starter_license",
    name: "Agency Partner Starter License",
    description: "A 90-day starter license for partners who want to launch their first AI client workflow.",
    amountCents: 49900,
    firstChargeCents: 49900,
    eyebrow: "For agencies",
  },
  {
    slug: "partner_white_label_enablement",
    name: "Partner White-label Enablement",
    description: "A partner enablement package for launching a white-label AI workflow offer.",
    amountCents: 99900,
    firstChargeCents: 99900,
    eyebrow: "For white-label partners",
  },
];

/**
 * Display catalog for the approved self-serve recurring rails. The Supabase
 * worker remains authoritative for the Stripe price ID and metadata.
 * Partner/white-label plans stay qualified and are intentionally not listed
 * here because they carry separate contract and delivery commitments.
 */
export const PUBLIC_SUBSCRIPTION_OFFERS: readonly PublicSubscriptionOffer[] = [
  {
    slug: "agent_starter_v1",
    name: "Agent Starter",
    description: "One focused AI agent with adoption-first voice and chat capacity, safe fallback, and a clear upgrade path.",
    amountCents: 2999,
    interval: "month",
    eyebrow: "Start a daily habit",
    featured: true,
  },
  {
    slug: "outbound_goal_packs",
    name: "Outbound Goal Packs",
    description: "A focused recurring pack for an approved outbound workflow and its measurable next actions.",
    amountCents: 2900,
    interval: "month",
    eyebrow: "Create pipeline",
  },
  {
    slug: "operator_pack_updates",
    name: "Operator Pack Updates",
    description: "Ongoing updates for an AI operator workflow pack as the operating system improves.",
    amountCents: 1900,
    interval: "month",
    eyebrow: "Keep improving",
  },
];

export function formatOfferPrice(amountCents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(amountCents / 100);
}
