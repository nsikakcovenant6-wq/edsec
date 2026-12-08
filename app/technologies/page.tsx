import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, Activity, Boxes, BriefcaseBusiness, Building2,
  CalendarClock, CarFront, ChartNoAxesCombined, CheckCircle2, Cloud,
  Code2, Factory, GraduationCap, HeartPulse, Hotel, Landmark, Laptop,
  LifeBuoy, LockKeyhole, Package, PlugZap, ShoppingCart, Smartphone,
  Truck, Users, Workflow, Wrench, Zap,
} from "lucide-react";

const categories = [
  {
    number: "01", title: "Enterprise Resource Planning (ERP)",
    description: "Connect the major operations of a company in one coordinated platform instead of scattered spreadsheets and disconnected tools.",
    examples: ["Enterprise management systems", "Business operations platforms", "Multi-branch management", "Project and resource planning"],
    capabilities: ["Centralise departments, records and workflows", "Manage approvals, tasks and operational dashboards", "Track performance across branches and teams", "Control access with role-based permissions"],
    icon: Boxes,
  },
  {
    number: "02", title: "Customer Relationship Management (CRM)",
    description: "Help sales and service teams manage every prospect, customer conversation and opportunity from first contact to retention.",
    examples: ["Sales CRM", "Lead management systems", "Customer service CRM", "Marketing automation platforms"],
    capabilities: ["Capture leads from websites and campaigns", "Track sales pipelines, deals and follow-ups", "Keep customer history and communication in one place", "Automate reminders, assignments and reports"],
    icon: Users,
  },
  {
    number: "03", title: "Human Resources & Payroll",
    description: "Digitise employee administration, attendance, leave, recruitment and payroll processes.",
    examples: ["HR management systems (HRMS)", "Payroll and payslip portals", "Recruitment and applicant tracking", "Staff attendance and performance systems"],
    capabilities: ["Maintain employee profiles and documents", "Manage leave, shifts and attendance", "Calculate payroll components and generate payslips", "Track recruitment, onboarding and appraisals"],
    icon: BriefcaseBusiness,
  },
  {
    number: "04", title: "Accounting, Finance & Fintech",
    description: "Give businesses visibility over income, expenses, cash flow, billing and financial obligations.",
    examples: ["Accounting and bookkeeping software", "Invoicing and expense management", "Budgeting and financial reporting", "Payment, wallet and subscription platforms"],
    capabilities: ["Create invoices, receipts and statements", "Track income, expenses, budgets and cash flow", "Reconcile transactions and manage payment records", "Build financial reports and approval workflows"],
    icon: Landmark,
  },
  {
    number: "05", title: "Inventory, Procurement & Warehouse",
    description: "Know what stock you have, where it is, what is moving and when to reorder.",
    examples: ["Inventory management systems", "Warehouse management systems (WMS)", "Procurement and supplier portals", "Asset and equipment tracking"],
    capabilities: ["Track stock levels across stores and warehouses", "Manage purchase orders, suppliers and goods received", "Use barcode or QR code workflows", "Set low-stock alerts, transfers and audit trails"],
    icon: Package,
  },
  {
    number: "06", title: "Retail, POS & E-commerce",
    description: "Run physical and online sales with connected products, orders, customers, payments and inventory.",
    examples: ["Point-of-sale (POS) systems", "Retail management software", "E-commerce websites and marketplaces", "Restaurant ordering and delivery platforms"],
    capabilities: ["Process sales, discounts, refunds and receipts", "Manage products, variants, pricing and stock", "Support online orders and payment integrations", "View sales summaries and multi-outlet performance"],
    icon: ShoppingCart,
  },
  {
    number: "07", title: "Logistics, Transport & Fleet",
    description: "Coordinate vehicles, drivers, deliveries, routes and dispatch operations with better visibility.",
    examples: ["Fleet management systems", "Delivery and dispatch platforms", "Transport booking and ticketing", "Shipment and parcel tracking"],
    capabilities: ["Register vehicles, drivers and maintenance schedules", "Assign deliveries and monitor order status", "Track routes and proof of delivery where supported", "Report fuel, operating costs and fleet utilisation"],
    icon: Truck,
  },
  {
    number: "08", title: "Healthcare & Medical Administration",
    description: "Support clinics, hospitals, laboratories and pharmacies with secure, structured administrative workflows.",
    examples: ["Hospital management systems (HMS)", "Clinic and patient management", "Laboratory information systems", "Pharmacy and appointment platforms"],
    capabilities: ["Manage patient registration and appointment schedules", "Coordinate visits, billing and clinical administration", "Track laboratory requests and results workflows", "Manage pharmacy stock and authorised dispensing records"],
    icon: HeartPulse,
  },
  {
    number: "09", title: "Education & Learning Technology",
    description: "Build digital systems for schools, training centres, universities and online learning providers.",
    examples: ["School and university management systems", "Learning management systems (LMS)", "CBT and examination platforms", "Admissions, fees and parent portals"],
    capabilities: ["Manage students, staff, classes and academic records", "Deliver lessons, assignments, quizzes and assessments", "Handle attendance, results, fees and communication", "Provide dashboards for administrators, learners and parents"],
    icon: GraduationCap,
  },
  {
    number: "10", title: "Real Estate & Property Management",
    description: "Manage properties, tenants, leases, maintenance requests and property sales in one place.",
    examples: ["Property management platforms", "Estate and facility management", "Real estate listing portals", "Rent, lease and tenant portals"],
    capabilities: ["Publish searchable property listings", "Manage tenants, leases, rent schedules and receipts", "Record inspections and maintenance requests", "Track agents, enquiries and property performance"],
    icon: Building2,
  },
  {
    number: "11", title: "Hospitality, Hotels & Events",
    description: "Simplify reservations, guest services, venue operations and event administration.",
    examples: ["Hotel and accommodation management", "Restaurant and hospitality systems", "Event registration and ticketing", "Venue and appointment booking"],
    capabilities: ["Manage room, table, venue and service availability", "Handle reservations, check-in and check-out workflows", "Issue tickets, confirmations and guest notifications", "Track payments, occupancy and event attendance"],
    icon: Hotel,
  },
  {
    number: "12", title: "Manufacturing & Production",
    description: "Coordinate production activities, materials, quality checks, equipment and operational reporting.",
    examples: ["Manufacturing execution systems (MES)", "Production planning software", "Quality management systems (QMS)", "Maintenance and work-order platforms"],
    capabilities: ["Plan jobs, production stages and material requirements", "Track work in progress and production output", "Record inspections, defects and corrective actions", "Schedule equipment maintenance and downtime"],
    icon: Factory,
  },
  {
    number: "13", title: "Booking, Scheduling & Service Platforms",
    description: "Let customers discover services, book available slots and manage appointments without unnecessary calls.",
    examples: ["Appointment booking systems", "Salon, spa and clinic scheduling", "Course and training registration", "Consultation and service marketplaces"],
    capabilities: ["Show services, staff, availability and pricing", "Accept bookings and manage cancellations", "Send reminders and confirmations", "Manage customer profiles and booking history"],
    icon: CalendarClock,
  },
  {
    number: "14", title: "Field Operations & Maintenance",
    description: "Help teams working outside the office receive jobs, update progress and document completed work.",
    examples: ["Field service management", "Inspection and compliance apps", "Repairs and maintenance systems", "Workforce task management"],
    capabilities: ["Assign jobs to field workers and teams", "Capture photos, notes, signatures and checklists", "Track job status and service-level targets", "Maintain equipment and service histories"],
    icon: Wrench,
  },
  {
    number: "15", title: "Data Analytics, Reporting & AI",
    description: "Turn operational data into understandable dashboards, forecasts and assisted workflows.",
    examples: ["Business intelligence dashboards", "Management reporting systems", "Data collection and analytics platforms", "AI-enabled business assistants and document workflows"],
    capabilities: ["Combine data from approved business sources", "Build KPI dashboards and scheduled reports", "Identify trends, exceptions and operational bottlenecks", "Add AI assistance with human review and clear controls"],
    icon: ChartNoAxesCombined,
  },
  {
    number: "16", title: "Communication & Customer Support",
    description: "Bring customer enquiries and internal communication into organised, trackable workflows.",
    examples: ["Help desk and ticketing systems", "Customer support portals", "Knowledge bases and FAQ platforms", "Internal collaboration and notification tools"],
    capabilities: ["Receive, categorise and assign support requests", "Track response times, priorities and resolution status", "Build searchable help centres and knowledge articles", "Connect email, chat and messaging services where available"],
    icon: LifeBuoy,
  },
  {
    number: "17", title: "Websites, Mobile Apps & Digital Platforms",
    description: "Create the customer-facing and internal digital products that make services accessible on the web and mobile devices.",
    examples: ["Corporate and business websites", "Android and iOS applications", "Customer and vendor portals", "Membership and subscription platforms"],
    capabilities: ["Design responsive user experiences", "Build secure accounts, dashboards and admin panels", "Connect APIs, databases and third-party services", "Support content management and ongoing improvements"],
    icon: Smartphone,
  },
  {
    number: "18", title: "Cloud, Cybersecurity & IT Infrastructure",
    description: "Design, deploy and support the infrastructure and security controls behind business technology.",
    examples: ["Cloud-hosted business applications", "Network and infrastructure management", "Security monitoring and access management", "Backup, recovery and IT support solutions"],
    capabilities: ["Plan hosting, deployment and system environments", "Configure identity, access and security controls", "Set up backups, monitoring and recovery processes", "Provide maintenance, documentation and technical support"],
    icon: LockKeyhole,
  },
];

const delivery = [
  { title: "Discover", text: "We understand your processes, users, constraints and the problem to solve.", icon: Activity },
  { title: "Design", text: "We map workflows, features, screens, permissions and integrations before development.", icon: Laptop },
  { title: "Build", text: "We develop and test a solution around your requirements, not a one-size-fits-all template.", icon: Code2 },
  { title: "Deploy & support", text: "We help launch, train users, maintain the system and improve it as your needs grow.", icon: Cloud },
];

export const metadata = {
  title: "Software Development & Digital Systems",
  description: "Explore custom business software, enterprise systems, web and mobile apps, automation, analytics and technology solutions by EDSEC Technologies.",
};

export default function TechnologiesPage() {
  return (
    <main className="min-h-screen bg-white text-slate-950">
      <section className="relative overflow-hidden bg-slate-950 py-24 text-white sm:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(37,99,235,.28),transparent_35%),radial-gradient(circle_at_85%_80%,rgba(6,182,212,.18),transparent_35%)]" />
        <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="max-w-4xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-xs font-bold uppercase tracking-[.2em] text-cyan-300"><Zap className="h-4 w-4" /> EDSEC Technologies</p>
            <h1 className="mt-8 text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">Software for the way your organisation works.</h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-300 sm:text-xl">From a simple business website to complex enterprise platforms, we design and develop custom software, digital systems and connected applications for different industries.</p>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-400">The examples below are solution areas we can scope and build. The right features, integrations, security requirements and delivery plan are defined around each client's actual needs.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-7 py-4 font-bold text-slate-950 transition hover:bg-cyan-300">Discuss your software idea <ArrowUpRight className="h-5 w-5" /></Link>
              <a href="#software-categories" className="inline-flex items-center justify-center rounded-xl border border-white/20 px-7 py-4 font-semibold text-white transition hover:bg-white/10">Explore software categories</a>
            </div>
          </div>
          <div className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[["18","Solution categories"],["Custom","Built around your workflow"],["Web + mobile","Multiple delivery platforms"],["End-to-end","From planning to support"]].map(([value,label]) => <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.06] p-5"><p className="text-2xl font-bold text-cyan-300">{value}</p><p className="mt-1 text-sm text-slate-400">{label}</p></div>)}
          </div>
        </div>
      </section>

      <section id="software-categories" className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="mb-12 max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[.2em] text-blue-600">What we can build</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">Explore software by business function and industry.</h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">Choose a category to see examples and the practical work each system can handle. These are starting points, not fixed packages: systems can be customised, combined or developed from the ground up.</p>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            {categories.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.number} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-xl sm:p-8">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-700"><Icon className="h-6 w-6" /></div>
                    <div className="min-w-0"><p className="text-xs font-bold tracking-[.18em] text-blue-600">CATEGORY {item.number}</p><h3 className="mt-1 text-xl font-bold sm:text-2xl">{item.title}</h3></div>
                  </div>
                  <p className="mt-5 text-sm leading-7 text-slate-600">{item.description}</p>
                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <div><h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Examples</h4><ul className="mt-3 space-y-2">{item.examples.map((x) => <li key={x} className="flex gap-2 text-sm text-slate-700"><ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600" />{x}</li>)}</ul></div>
                    <div><h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">What it can do</h4><ul className="mt-3 space-y-2">{item.capabilities.map((x) => <li key={x} className="flex gap-2 text-sm leading-6 text-slate-700"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />{x}</li>)}</ul></div>
                  </div>
                  <div className="mt-7 border-t border-slate-100 pt-5"><Link href="/contact" className="inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:text-blue-900">Enquire about this type of system <ArrowUpRight className="h-4 w-4" /></Link></div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="max-w-3xl"><p className="text-sm font-bold uppercase tracking-[.2em] text-blue-600">How we work</p><h2 className="mt-3 text-3xl font-bold sm:text-5xl">A clear path from idea to working software.</h2></div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {delivery.map((step,index) => { const Icon=step.icon; return <div key={step.title} className="rounded-2xl border border-slate-200 bg-white p-6"><div className="flex items-center justify-between"><span className="text-sm font-black text-blue-600">0{index+1}</span><Icon className="h-6 w-6 text-slate-400" /></div><h3 className="mt-8 text-xl font-bold">{step.title}</h3><p className="mt-3 text-sm leading-7 text-slate-600">{step.text}</p></div>; })}
          </div>
        </div>
      </section>

      <section className="bg-slate-950 py-20 text-white sm:py-28">
        <div className="mx-auto max-w-5xl px-6 text-center sm:px-8">
          <p className="text-sm font-bold uppercase tracking-[.2em] text-cyan-300">Have a different idea?</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">If your organisation has a process to improve, let's explore the right digital solution.</h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300">You do not need to know the technical name of the software. Tell us what your team does today, what is difficult, and what you want to achieve. We can help define the system, features and implementation plan.</p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row"><Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-7 py-4 font-bold text-slate-950 hover:bg-cyan-300">Talk to EDSEC Technologies <ArrowUpRight className="h-5 w-5" /></Link><Link href="/services" className="inline-flex items-center justify-center rounded-xl border border-white/20 px-7 py-4 font-semibold hover:bg-white/10">Explore business solutions</Link></div>
        </div>
      </section>
    </main>
  );
}
