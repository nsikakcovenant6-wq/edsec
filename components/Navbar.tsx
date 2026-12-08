import Image from "next/image";
import Link from "next/link";

import { getCurrentUser } from "@/app/lib/auth";
import AuthButtons from "@/components/AuthButtons";

export default async function Navbar() {
  const user = await getCurrentUser();

  /**
   * Route users to the correct dashboard based on their role.
   *
   * ADMIN   → /admin
   * STUDENT → /student/dashboard
   */
  const dashboardHref =
    user?.role === "ADMIN"
      ? "/admin"
      : user?.role === "STUDENT"
        ? "/student/dashboard"
        : "/";

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3"
          aria-label="EDSEC ICT Institute Home"
        >
          <div className="grid h-11 w-11 place-items-center rounded-xl border border-slate-200 bg-white shadow-sm">
            <Image
              src="/edsec-logo.png"
              alt="EDSEC ICT Institute"
              width={46}
              height={46}
              priority
              className="h-9 w-auto object-contain"
            />
          </div>

          <div>
            <p className="text-base font-bold tracking-tight text-slate-950">
              EDSEC
            </p>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
              ICT INSTITUTE
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          <Link href="/" className="text-sm font-medium text-slate-600 transition hover:text-blue-600">
            Home
          </Link>

          <Link href="/hub" className="text-sm font-semibold text-blue-700 transition hover:text-cyan-600">Technology Hub</Link>

          <Link href="/#divisions" className="text-sm font-medium text-slate-600 transition hover:text-blue-600">Our Divisions</Link>

          <Link href="/technologies" className="text-sm font-medium text-slate-600 transition hover:text-blue-600">Software</Link>

          <Link href="/courses" className="text-sm font-medium text-slate-600 transition hover:text-blue-600">
            Courses
          </Link>

          <Link href="/student-projects" className="text-sm font-medium text-slate-600 transition hover:text-blue-600">
            Projects
          </Link>

          <Link href="/blog" className="text-sm font-medium text-slate-600 transition hover:text-blue-600">Blog</Link>

          <Link href="/gallery" className="text-sm font-medium text-slate-600 transition hover:text-blue-600">
            Gallery
          </Link>

          <Link href="/services" className="text-sm font-medium text-slate-600 transition hover:text-blue-600">
            Services
          </Link>

          <Link href="/school-management-system" className="rounded-full bg-blue-600 px-4 py-2 text-sm font-bold text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-700">School Platform</Link>

          <Link href="/contact" className="text-sm font-medium text-slate-600 transition hover:text-blue-600">
            Contact
          </Link>

          {user && (
            <Link
              href={dashboardHref}
              className="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Dashboard
            </Link>
          )}

          <AuthButtons
            isLoggedIn={!!user}
            role={user?.role ?? null}
          />
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <Link href="/hub" className="rounded-lg bg-slate-950 px-2.5 py-2 text-xs font-bold text-white">Hub</Link>
          <Link href="/technologies" className="hidden rounded-lg border border-slate-300 px-2.5 py-2 text-xs font-semibold text-slate-700 sm:inline-flex">Software</Link>
          <Link href="/school-management-system" className="rounded-lg bg-blue-600 px-2.5 py-2 text-xs font-bold text-white">Schools</Link>
          {!user ? (
            <>
              <Link
                href="/login"
                className="rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="rounded-xl bg-blue-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Register
              </Link>
            </>
          ) : (
            <>
              <Link
                href={dashboardHref}
                className="rounded-xl bg-slate-900 px-3 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Dashboard
              </Link>
              <AuthButtons isLoggedIn={true} role={user.role ?? null} />
            </>
          )}
        </div>
      </div>
      <div className="border-t border-blue-100 bg-blue-50/90 px-5 py-2.5"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-semibold sm:text-sm"><span className="hidden text-blue-800 sm:inline">Explore EDSEC solutions:</span><Link href="/school-management-system/demo" className="rounded-full bg-blue-600 px-4 py-1.5 font-bold text-white hover:bg-blue-700">Try School Demo →</Link><Link href="/school-management-system" className="text-blue-800 hover:underline">School Management System</Link><Link href="/school-portfolio" className="text-blue-800 hover:underline">School Portfolio</Link><Link href="/services" className="text-slate-700 hover:underline">Business Services</Link></div></div>
    </header>
  );
}
