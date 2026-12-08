import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, BookOpen, Boxes, BriefcaseBusiness,
  Code2, Compass, Cpu, GraduationCap, Lightbulb, Network,
  Rocket, ShieldCheck, Sparkles, Users, Wrench,
} from "lucide-react";

const pathways = [
  {
    number: "01",
    eyebrow: "LEARN",
    title: "EDSEC Academy",
    description: "Build practical technology skills, prepare for professional certifications and develop capabilities that translate into real work.",
    points: ["Software development and programming", "Cybersecurity, networking and cloud", "Data, design and digital business skills"],
    href: "/courses",
    action: "Explore learning programmes",
    icon: GraduationCap,
    tone: "blue",
  },
  {
    number: "02",
    eyebrow: "BUILD",
    title: "EDSEC Technologies",
    description: "Turn ideas and operational challenges into useful digital products, custom software and connected platforms.",
    points: ["Business, enterprise and industry software", "Websites, mobile apps and e-commerce", "AI-enabled workflows, integrations and automation"],
    href: "/technologies",
    action: "Explore software solutions",
    icon: Code2,
    tone: "cyan",
  },
  {
    number: "03",
    eyebrow: "TRANSFORM",
    title: "EDSEC Business Solutions",
    description: "Get the technical expertise, implementation support and infrastructure needed to run technology with confidence.",
    points: ["IT support, networking and infrastructure", "Cybersecurity and technology consulting", "Cloud setup, deployment and maintenance"],
    href: "/services",
    action: "Explore IT services",
    icon: ShieldCheck,
    tone: "violet",
  },
];

const hubSpaces = [
  {
    title: "Innovation & Project Lab",
    description: "A space for learners, developers and teams to turn concepts into prototypes, practical projects and portfolio-ready work.",
    detail: "From first idea to working demo",
    href: "/student-projects",
    icon: Lightbulb,
  },
  {
    title: "Project Showcase",
    description: "Explore practical work, digital products and projects developed through the EDSEC learning and technology ecosystem.",
    detail: "See ideas become real projects",
    href: "/student-projects",
    icon: Rocket,
  },
  {
    title: "Technology Knowledge Centre",
    description: "Discover technology insights, learning guidance, explainers and useful updates for individuals and organisations.",
    detail: "Learn, explore and stay informed",
    href: "/blog",
    icon: BookOpen,
  },
  {
    title: "Tech Community",
    description: "Connect with EDSEC about learning opportunities, project collaboration, partnerships and technology initiatives.",
    detail: "Connect with the EDSEC ecosystem",
    href: "/contact?subject=Technology%20Community",
    icon: Users,
  },
];

const audiences = [
  ["Individuals & learners", "Develop skills, build projects and prepare for technology careers."],
  ["Startups & entrepreneurs", "Validate ideas, launch digital products and improve business operations."],
  ["Small & growing businesses", "Adopt practical software, automation, IT support and secure systems."],
  ["Schools & institutions", "Access education technology, management platforms and staff training."],
  ["Companies & enterprises", "Modernise workflows, integrate systems and strengthen technology operations."],
  ["Developers & technology teams", "Collaborate, experiment, showcase work and solve real-world problems."],
];

export const metadata = {
  title: "EDSEC Technology Hub | Learn, Build, Innovate & Connect",
  description: "Explore the EDSEC Technology Hub: technology education, software development, innovation projects, IT services, digital resources and community.",
};

export default function TechnologyHubPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-950">
      <section className="relative isolate overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 -z-10 opacity-30" style={{ backgroundImage: "linear-gradient(rgba(148,163,184,.16) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,.16) 1px, transparent 1px)", backgroundSize: "48px 48px" }} />
        <div className="absolute -left-40 top-10 -z-10 h-96 w-96 rounded-full bg-blue-600/30 blur-3xl" />
        <div className="absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="mx-auto grid max-w-7xl gap-14 px-6 py-24 sm:px-8 sm:py-32 lg:grid-cols-[1.15fr_.85fr] lg:items-center lg:px-12">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-xs font-bold uppercase tracking-[.2em] text-cyan-300">
              <Sparkles className="h-4 w-4" /> The EDSEC ecosystem
            </div>
            <h1 className="mt-7 max-w-3xl text-5xl font-black leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Welcome to the <span className="text-cyan-300">Technology Hub.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
              One ecosystem to learn technology, build digital products, solve business problems, explore innovation and connect with people shaping the digital future.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="#explore" className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-300 px-6 py-3.5 font-bold text-slate-950 transition hover:bg-cyan-200">Explore the Hub <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10">Talk to EDSEC <ArrowUpRight className="h-4 w-4" /></Link>
            </div>
            <p className="mt-8 text-sm font-semibold tracking-wide text-slate-400">INNOVATE. EDUCATE. ELEVATE.</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: GraduationCap, label: "Learn", text: "Skills & training" },
              { icon: Code2, label: "Build", text: "Software & products" },
              { icon: Lightbulb, label: "Innovate", text: "Ideas & projects" },
              { icon: Network, label: "Connect", text: "People & partners" },
            ].map(({ icon: Icon, label, text }) => (
              <div key={label} className="min-h-40 rounded-3xl border border-white/10 bg-white/[.06] p-6 backdrop-blur">
                <Icon className="h-7 w-7 text-cyan-300" />
                <h2 className="mt-8 text-xl font-bold">{label}</h2>
                <p className="mt-1 text-sm text-slate-400">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="explore" className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[.2em] text-blue-700">Explore what happens here</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">Three divisions. One connected technology ecosystem.</h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">Whether you want to gain a skill, develop a product or improve how your organisation works, there is a pathway into EDSEC.</p>
        </div>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {pathways.map(({ number, eyebrow, title, description, points, href, action, icon: Icon, tone }) => (
            <article key={number} className="flex flex-col rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl sm:p-8">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black tracking-[.2em] text-slate-400">{number} / {eyebrow}</span>
                <span className={`rounded-2xl p-3 ${tone === "blue" ? "bg-blue-50 text-blue-700" : tone === "cyan" ? "bg-cyan-50 text-cyan-700" : "bg-violet-50 text-violet-700"}`}><Icon className="h-6 w-6" /></span>
              </div>
              <h3 className="mt-8 text-2xl font-bold">{title}</h3>
              <p className="mt-3 min-h-24 leading-7 text-slate-600">{description}</p>
              <ul className="mt-5 space-y-3 text-sm text-slate-700">
                {points.map((point) => <li key={point} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />{point}</li>)}
              </ul>
              <Link href={href} className="mt-8 inline-flex items-center gap-2 font-bold text-blue-700 hover:gap-3">{action} <ArrowUpRight className="h-4 w-4" /></Link>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[.2em] text-blue-700">Inside the hub</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">More than courses. More than software.</h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">A technology hub should make it easier to discover knowledge, develop ideas, share work and find the right people to move a project forward.</p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {hubSpaces.map(({ title, description, detail, href, icon: Icon }) => (
              <Link key={title} href={href} className="group rounded-3xl border border-slate-200 bg-white p-7 transition hover:border-blue-300 hover:shadow-lg sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <span className="rounded-2xl bg-slate-950 p-3 text-cyan-300"><Icon className="h-6 w-6" /></span>
                  <ArrowUpRight className="h-5 w-5 text-slate-400 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-700" />
                </div>
                <h3 className="mt-7 text-xl font-bold">{title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{description}</p>
                <p className="mt-5 text-sm font-bold text-blue-700">{detail}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[.2em] text-blue-700">Who the hub is for</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">Technology should create opportunities for everyone.</h2>
            <p className="mt-5 leading-8 text-slate-600">EDSEC brings learning, practical development and technology services into one place for people and organisations at different stages of their journey.</p>
            <Link href="/contact" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-slate-950 px-6 py-3.5 font-bold text-white hover:bg-blue-800">Find your pathway <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {audiences.map(([title, description]) => (
              <div key={title} className="rounded-2xl border border-slate-200 p-6">
                <h3 className="font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-950 px-6 py-20 text-white sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 rounded-3xl border border-white/10 bg-white/[.04] p-8 sm:p-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[.2em] text-cyan-300">Your next step starts here</p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Bring an idea. Find a skill. Solve a challenge.</h2>
            <p className="mt-4 leading-7 text-slate-300">Tell us what you are working towards and we will help you find the right EDSEC pathway.</p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Link href="/courses" className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-300 px-6 py-3.5 font-bold text-slate-950 hover:bg-cyan-200">Start learning</Link>
            <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 px-6 py-3.5 font-bold text-white hover:bg-white/10">Contact EDSEC</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
