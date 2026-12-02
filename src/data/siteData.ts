/**
 * Centralized corporate content for ACBA Enterprise Solutions.
 * Edit COMPANY, SERVICES, INDUSTRIES, PROJECTS, PROCESS_STEPS, WHY_ACBA,
 * TECH_STACK, and FAQ_ITEMS below to update copy or swap sample builds
 * with live client case studies.
 */

export type ProjectCategory = "Business Systems" | "Web Apps" | "Automation";

export type InquiryType =
  | "Custom Web App"
  | "Business System"
  | "Automation"
  | "Not sure yet";

export interface HeroPillar {
  title: string;
  detail: string;
  icon: "target" | "cloud" | "link" | "shield";
}

export interface ServiceItem {
  id: string;
  title: string;
  summary: string;
  deliverables: string[];
  icon: "code" | "layers" | "workflow" | "wrench";
}

export interface IndustryItem {
  id: string;
  name: string;
  focus: string;
  icon: "package" | "truck" | "stethoscope" | "briefcase" | "receipt" | "wrench";
}

export interface ProjectSample {
  id: string;
  title: string;
  category: ProjectCategory;
  badge: string;
  image: string;
  imageAlt: string;
  summary: string;
  idealFor: string;
  problemSolved: string;
  features: string[];
  stack: string[];
  inquiryType: InquiryType;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface CommitmentItem {
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const COMPANY = {
  name: "ACBA Enterprise Solutions",
  email: "hello@acbaenterprisesolutions.com",
  tagline:
    "Custom software engineering and reliable business systems designed around real company operations.",
  heroPillars: [
    {
      title: "Tailored Business Logic",
      detail: "Software modeled on your exact workflows.",
      icon: "target",
    },
    {
      title: "Modern Cloud Architecture",
      detail: "Fast, responsive web & mobile access.",
      icon: "cloud",
    },
    {
      title: "Seamless Integrations",
      detail: "Connect payments, accounting, and tools.",
      icon: "link",
    },
    {
      title: "Full Code Ownership",
      detail: "Clean repositories & schemas belong to you.",
      icon: "shield",
    },
  ] satisfies HeroPillar[],
};

export const SERVICES: ServiceItem[] = [
  {
    id: "custom-web-apps",
    title: "Custom Web Applications",
    summary:
      "Client portals, booking platforms, and bespoke web software engineered around your business rules instead of rigid off-the-shelf templates.",
    deliverables: [
      "Customer & partner self-service portals",
      "Role-based access controls & user permissions",
      "Responsive interfaces across desktop and mobile",
    ],
    icon: "code",
  },
  {
    id: "business-systems",
    title: "Business & Operations Systems",
    summary:
      "Internal dashboards, inventory trackers, CRM systems, and billing consoles that unify disconnected spreadsheets into one dependable source of truth.",
    deliverables: [
      "Custom inventory, order & supplier systems",
      "Internal operations consoles & approval queues",
      "Structured reporting & searchable audit trails",
    ],
    icon: "layers",
  },
  {
    id: "workflow-automation",
    title: "Workflow Automation & Integrations",
    summary:
      "Reliable API bridges and automated background pipelines connecting your forms, billing tools, and databases to eliminate manual re-entry.",
    deliverables: [
      "REST API & webhook integrations across tools",
      "Automated invoicing, notifications & status syncs",
      "Scheduled data exports in CSV and PDF formats",
    ],
    icon: "workflow",
  },
  {
    id: "system-modernization",
    title: "System Modernization & Support",
    summary:
      "Incremental upgrades that turn aging internal software or complex spreadsheet processes into clean, maintainable web systems.",
    deliverables: [
      "Spreadsheet-to-web-application migrations",
      "Performance, security & usability improvements",
      "Long-term feature iterations & technical support",
    ],
    icon: "wrench",
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    id: "retail-distribution",
    name: "Retail & Distribution",
    focus: "Multi-location inventory tracking, supplier purchase orders, and fulfillment consoles.",
    icon: "package",
  },
  {
    id: "logistics-supply",
    name: "Logistics & Supply Chain",
    focus: "Dispatch scheduling, shipment status portals, and digital delivery confirmation.",
    icon: "truck",
  },
  {
    id: "healthcare-clinics",
    name: "Healthcare & Clinics",
    focus: "Patient intake workflows, appointment scheduling, and multi-branch coordination.",
    icon: "stethoscope",
  },
  {
    id: "professional-services",
    name: "Professional Services",
    focus: "Client onboarding portals, document workspaces, and milestone approval tracking.",
    icon: "briefcase",
  },
  {
    id: "finance-admin",
    name: "Finance & Administration",
    focus: "Recurring billing engines, expense approvals, and automated accounting exports.",
    icon: "receipt",
  },
  {
    id: "field-services",
    name: "Field & Technical Services",
    focus: "Mobile job checklists, work order assignment, and daily operations dashboards.",
    icon: "wrench",
  },
];

export const PROJECTS: ProjectSample[] = [
  {
    id: "inventory-order-manager",
    title: "Inventory & Order Manager",
    category: "Business Systems",
    badge: "Sample Build",
    image: "/images/portfolio-inventory.jpg",
    imageAlt: "Inventory and order management web dashboard interface mockup",
    summary:
      "Unified warehouse stock control, purchase order management, and fulfillment tracking built to replace disconnected spreadsheets.",
    idealFor:
      "Wholesalers, retailers, and distribution teams managing stock across multiple locations.",
    problemSolved:
      "Eliminates manual end-of-day stock reconciliation and gives purchasing teams live visibility into low-stock SKUs.",
    features: [
      "Real-time stock counts with automated reorder threshold alerts",
      "Purchase order creation and supplier record management",
      "Order fulfillment workflow from draft to dispatched",
      "One-click CSV exports for monthly financial reconciliation",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    inquiryType: "Business System",
  },
  {
    id: "client-booking-portal",
    title: "Client & Booking Portal",
    category: "Web Apps",
    badge: "Sample Build",
    image: "/images/portfolio-portal.jpg",
    imageAlt: "Client portal and appointment scheduling web application mockup",
    summary:
      "Self-service customer workspace for scheduling appointments, reviewing live service status, and exchanging documents.",
    idealFor:
      "Clinics, consultancies, and B2B service firms managing recurring client engagements.",
    problemSolved:
      "Reduces scheduling back-and-forth across email and chat by giving clients a single structured portal.",
    features: [
      "Self-service booking calendar with automated confirmations",
      "Clear milestone and request progress view per account",
      "Centralized document sharing and status notifications",
      "Mobile-responsive interface for clients on any device",
    ],
    stack: ["React", "Tailwind CSS", "shadcn/ui", "Node.js"],
    inquiryType: "Custom Web App",
  },
  {
    id: "invoice-workflow-tracker",
    title: "Invoice & Workflow Tracker",
    category: "Automation",
    badge: "Sample Build",
    image: "/images/portfolio-billing.jpg",
    imageAlt: "Automated invoicing and billing workflow software dashboard mockup",
    summary:
      "Automated invoicing pipeline that converts approved work logs and orders into trackable invoices and monthly ledger exports.",
    idealFor:
      "B2B service and operations teams spending hours each week preparing recurring billing.",
    problemSolved:
      "Removes manual spreadsheet calculations and ensures every approved milestone is billed accurately on schedule.",
    features: [
      "Automated invoice drafts generated from approved logs",
      "Simple manager review and approval step before issue",
      "Clear payment status tracking across draft, sent, and paid",
      "Monthly PDF invoice packs and accounting CSV exports",
    ],
    stack: ["TypeScript", "Node.js", "PostgreSQL", "REST API"],
    inquiryType: "Automation",
  },
  {
    id: "team-operations-dashboard",
    title: "Team Operations Dashboard",
    category: "Business Systems",
    badge: "Sample Build",
    image: "/images/portfolio-operations.jpg",
    imageAlt: "Team operations and task assignment platform interface mockup",
    summary:
      "Centralized internal console for assigning daily jobs, tracking active status queues, and keeping shift handoffs organized.",
    idealFor:
      "Field service, logistics, and back-office teams coordinating daily work across staff.",
    problemSolved:
      "Keeps active priorities, assignments, and handoff notes visible in one clean system instead of buried in chat threads.",
    features: [
      "Multi-column job board organized by status and owner",
      "Structured handoff notes and quick status updates",
      "Role-scoped views for managers and operational staff",
      "Searchable activity history for weekly operations reviews",
    ],
    stack: ["React", "TypeScript", "shadcn/ui", "PostgreSQL"],
    inquiryType: "Business System",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Discovery & Scope",
    description:
      "We review your current workflows, operational bottlenecks, and existing tools to define a clear, practical project scope.",
    deliverable: "Requirements & Scope Brief",
  },
  {
    number: "02",
    title: "Architecture & Design",
    description:
      "We plan the database structure, system integrations, and clean screen layouts so stakeholders can validate flows early.",
    deliverable: "Data Model & UI Prototype",
  },
  {
    number: "03",
    title: "Engineering & QA",
    description:
      "We build in steady milestones with clean, typed code and responsive testing across desktop, tablet, and mobile browsers.",
    deliverable: "Tested Staging Releases",
  },
  {
    number: "04",
    title: "Launch & Ongoing Support",
    description:
      "We assist with data import, team onboarding, and documentation—and remain available for future improvements.",
    deliverable: "Production Handover",
  },
];

export const WHY_ACBA: CommitmentItem[] = [
  {
    title: "Direct Engineering Access",
    description:
      "Work directly with the engineers designing and building your system—no layers of account handoffs.",
  },
  {
    title: "Maintainable Architecture",
    description:
      "Built on widely adopted, well-documented technologies so your platform stays easy to extend.",
  },
  {
    title: "Transparent Milestones",
    description:
      "Consistent progress previews so you can test working software early and guide decisions.",
  },
  {
    title: "100% IP Ownership",
    description:
      "Your source code, database schemas, and cloud assets belong entirely to your business.",
  },
];

export const TECH_STACK = [
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "Python",
  "PostgreSQL",
  "Docker",
  "Cloud Infrastructure",
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "who-we-work-with",
    question: "What types of businesses does ACBA Enterprise Solutions work with?",
    answer:
      "We partner with businesses that have outgrown spreadsheets, manual data entry, or rigid off-the-shelf software—whether you need a custom client portal, an internal operations system, or automated workflow integrations.",
  },
  {
    id: "typical-timeline",
    question: "How long does a typical project take?",
    answer:
      "Focused workflow automations or targeted web tools generally take a few weeks, while comprehensive custom business systems are delivered in clear milestones over 1 to 3 months.",
  },
  {
    id: "ownership",
    question: "Do we own the source code and data?",
    answer:
      "Yes. Once delivered, all source code repositories, database schemas, and deployment configurations belong 100% to your company with zero vendor lock-in.",
  },
  {
    id: "integrations",
    question: "Can you integrate with our existing spreadsheets and software?",
    answer:
      "Yes. We regularly migrate existing spreadsheet records and build API integrations with payment processors, email providers, accounting platforms, and legacy databases.",
  },
  {
    id: "post-launch",
    question: "What support is available after launch?",
    answer:
      "We provide clean documentation and team onboarding at launch, and offer ongoing maintenance or feature expansion whenever your business requirements evolve.",
  },
];

export const INQUIRY_TYPES: InquiryType[] = [
  "Custom Web App",
  "Business System",
  "Automation",
  "Not sure yet",
];
