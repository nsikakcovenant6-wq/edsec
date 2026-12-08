import Link from "next/link";
import { ArrowUpRight, GraduationCap, Code2, Building2, BookOpenCheck, Award, MonitorCog, Workflow, ShieldCheck, Network, Headset, Settings2 } from "lucide-react";

const divisions = [
  {
    id: "academy",
    eyebrow: "01 / LEARN & ADVANCE",
    name: "EDSEC Academy",
    summary: "Build the skills, confidence and professional capabilities to thrive in a digital world.",
    description: "Practical ICT training and professional development for individuals, teams and organisations.",
    services: [
      ["ICT training", "Hands-on digital and technical skills"],
      ["Professional courses", "Career-focused learning pathways"],
      ["Corporate training", "Tailored programmes for teams"],
      ["Online learning", "Flexible access to lessons and resources"],
      ["Certification preparation", "Structured preparation for professional exams"],
    ],
    icon: GraduationCap,
    accent: "from-sky-500/20 to-blue-500/5",
    links: [{ label: "Explore courses", href: "/courses" }, { label: "Corporate training", href: "/corporate-training" }],
  },
  {
    id: "technologies",
    eyebrow: "02 / BUILD & TRANSFORM",
    name: "EDSEC Technologies",
    summary: "Technology products and digital platforms that help organisations work smarter.",
    description: "We design, develop and implement reliable software and digital experiences for schools and businesses.",
    services: [
      ["School management systems", "Connected tools for school operations"],
      ["Business software", "Purpose-built applications for daily work"],
      ["Websites", "Professional, responsive digital experiences"],
      ["Enterprise applications", "Systems designed around your workflows"],
      ["Automation", "Reduce repetitive work and connect processes"],
    ],
    icon: Code2,
    accent: "from-violet-500/20 to-indigo-500/5",
    links: [{ label: "School management", href: "/school-management-system" }, { label: "View our work", href: "/school-portfolio" }],
  },
  {
    id: "business-solutions",
    eyebrow: "03 / SUPPORT & SECURE",
    name: "EDSEC Business Solutions",
    summary: "Dependable technology support, consulting and implementation for growing organisations.",
    description: "From infrastructure and cybersecurity to ongoing IT operations, we help keep your business connected and protected.",
    services: [
      ["IT support", "Technical assistance and troubleshooting"],
      ["Cybersecurity", "Security guidance and protection practices"],
      ["Technology consulting", "Practical advice and technology planning"],
      ["Networking", "Network setup, configuration and support"],
      ["Implementation & maintenance", "Deployment, upgrades and ongoing care"],
    ],
    icon: Building2,
    accent: "from-emerald-500/20 to-teal-500/5",
    links: [{ label: "Explore services", href: "/services" }, { label: "Contact our team", href: "/contact" }],
  },
];

const serviceIcons = [MonitorCog, BookOpenCheck, Workflow, Award, Settings2];

export default function EdsecDivisions() {
  return (
    <section id="divisions" className="relative overflow-hidden bg-slate-950 py-24 text-white sm:py-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute inset-0 opacity-[0.08]" style={{ backgroundImage: "linear-gradient(rgba(148,163,184,.35) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,.35) 1px, transparent 1px)", backgroundSize: "48px 48px" }} />
      </div>
      <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[.22em] text-sky-300">One organisation. Three specialised divisions.</span>
          <h2 className="mt-6 text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">Technology, learning and business growth.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-300">EDSEC brings education, software innovation and professional technology services together to help people and organisations move forward.</p>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {divisions.map((division) => {
            const Icon = division.icon;
            return (
              <article key={division.id} className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.055] p-7 shadow-2xl shadow-black/10 transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.08] sm:p-8">
                <div className={`pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b ${division.accent} opacity-80`} />
                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-extrabold tracking-[.2em] text-sky-300">{division.eyebrow}</span>
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/10"><Icon className="h-6 w-6 text-white" /></div>
                  </div>
                  <h3 className="mt-8 text-2xl font-extrabold tracking-tight">{division.name}</h3>
                  <p className="mt-3 min-h-20 text-base font-semibold leading-7 text-white">{division.summary}</p>
                  <p className="mt-3 min-h-20 text-sm leading-6 text-slate-400">{division.description}</p>
                  <div className="my-7 h-px bg-white/10" />
                  <ul className="space-y-4">
                    {division.services.map(([name, detail], index) => {
                      const ServiceIcon = serviceIcons[index];
                      return <li key={name} className="flex gap-3">
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-sky-300"><ServiceIcon className="h-4 w-4" /></span>
                        <span><span className="block text-sm font-bold text-white">{name}</span><span className="mt-1 block text-xs leading-5 text-slate-400">{detail}</span></span>
                      </li>;
                    })}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3">
                    {division.links.map((link) => <Link key={link.href} href={link.href} className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-bold text-white transition hover:border-sky-300/50 hover:bg-sky-300/10">{link.label}<ArrowUpRight className="h-4 w-4" /></Link>)}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:flex-row sm:px-8">
          <div><p className="font-bold text-white">Not sure which division you need?</p><p className="mt-1 text-sm text-slate-400">Tell us what you want to learn, build or improve. We’ll help you find the right EDSEC team.</p></div>
          <Link href="/contact" className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-slate-950 transition hover:bg-sky-100">Talk to EDSEC <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </section>
  );
}
