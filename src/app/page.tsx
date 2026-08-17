import type { Metadata } from 'next';
import Link from 'next/link';
import JobCard from '@/components/jobs/JobCard';
import Button from '@/components/ui/Button';
import { Job } from '@/types';
import { serverApiGet } from '@/lib/api/server';
import {
  ArrowRight,
  Briefcase,
  Star,
  TrendingUp,
  Users,
  Zap,
  CheckCircle,
  Search,
  MapPin,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Jobsphere - Find Your Next Career Move',
  description:
    'Connect with top companies hiring now. Browse thousands of remote and on-site jobs across engineering, design, product, and more.',
};

const STATS = [
  { value: '50K+', label: 'Active Jobs', icon: Briefcase },
  { value: '12K+', label: 'Companies', icon: Users },
  { value: '2M+', label: 'Job Seekers', icon: TrendingUp },
  { value: '98%', label: 'Satisfaction', icon: Star },
];

const FEATURES = [
  {
    title: 'One-click Apply',
    description: 'Submit your application instantly with your saved profile.',
    icon: Zap,
  },
  {
    title: 'Smart Matching',
    description: 'Get matched to roles that fit your skills and preferences.',
    icon: CheckCircle,
  },
  {
    title: 'Real-time Alerts',
    description: 'Never miss an opening with instant job match notifications.',
    icon: TrendingUp,
  },
];

async function getFeaturedJobs() {
  return serverApiGet<Job[]>('/jobs/featured', []);
}

export default async function HomePage() {
  const featuredJobs = await getFeaturedJobs();

  return (
    <>
      <section className="relative overflow-hidden bg-background grid-pattern">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-violet-600/10 blur-[120px]" />
        <div className="pointer-events-none absolute -right-20 top-20 h-[400px] w-[400px] rounded-full bg-purple-600/8 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-1.5 text-sm text-violet-300">
              <Zap className="h-3.5 w-3.5" />
              <span>50,000+ jobs added this week</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold leading-tight tracking-tight text-foreground">
              Find Your Next
              <br />
              <span className="gradient-text">Career Move</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-muted-foreground">
              Connect with world-class companies hiring right now. From remote-first startups to
              Fortune 500 enterprises - your dream job is one search away.
            </p>

            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link href="/jobs">
                <Button size="lg" rightIcon={<ArrowRight className="h-5 w-5" />}>
                  Browse All Jobs
                </Button>
              </Link>
              <Link href="/register">
                <Button variant="outline" size="lg">
                  Post a Job
                </Button>
              </Link>
            </div>

            <p className="mt-6 text-xs text-muted">
              Trusted by engineers at Google, Stripe, Figma, Vercel and more
            </p>
          </div>

          <div className="mx-auto mt-14 max-w-3xl">
            <form action="/jobs" method="GET" className="flex flex-col gap-3 rounded-2xl border border-border/60 bg-background/80 p-3 backdrop-blur-xl sm:flex-row sm:gap-2 sm:p-2">
              <div className="flex flex-1 items-center gap-2.5 rounded-xl bg-muted px-4 py-3 sm:py-2.5 min-h-[44px]">
                <Search className="h-5 w-5 shrink-0 text-muted-foreground" />
                <input
                  type="text"
                  name="search"
                  placeholder="Search jobs, skills, companies..."
                  className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none"
                />
              </div>

              <div className="flex flex-1 items-center gap-2.5 rounded-xl bg-muted px-4 py-3 sm:py-2.5 min-h-[44px]">
                <MapPin className="h-5 w-5 shrink-0 text-muted-foreground" />
                <input
                  type="text"
                  name="location"
                  placeholder="City, state, or remote"
                  className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none"
                />
              </div>

              <Button type="submit" size="lg" className="w-full sm:w-auto px-6 py-3 sm:py-2.5 min-h-[44px] justify-center shadow-sm">
                Search Jobs
              </Button>
            </form>
            <p className="mt-3.5 text-center text-xs text-muted-foreground">
              Popular: <Link href="/jobs?search=React" className="hover:text-primary transition-colors">React</Link> · <Link href="/jobs?search=TypeScript" className="hover:text-primary transition-colors">TypeScript</Link> · <Link href="/jobs?location=Remote" className="hover:text-primary transition-colors">Remote</Link> · <Link href="/jobs?search=Senior" className="hover:text-primary transition-colors">Senior</Link> · <Link href="/jobs?search=Design" className="hover:text-primary transition-colors">Design</Link>
            </p>
          </div>
        </div>
      </section>

      <section className="bg-muted py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {STATS.map(({ value, label, icon: Icon }) => (
              <div key={label} className="flex flex-col items-center gap-1 text-center">
                <Icon className="mb-1 h-5 w-5 text-violet-600 dark:text-violet-400" />
                <p className="text-3xl font-bold text-foreground">{value}</p>
                <p className="text-sm font-medium text-muted-foreground">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-widest text-violet-400">Featured</p>
              <h2 className="mt-1 text-3xl font-bold text-foreground">Handpicked Opportunities</h2>
            </div>
            <Link
              href="/jobs"
              className="hidden items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-violet-400 sm:flex"
            >
              View all jobs <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>

          <div className="mt-8 flex justify-center sm:hidden">
            <Link href="/jobs">
              <Button variant="outline" rightIcon={<ArrowRight className="h-4 w-4" />}>
                View all jobs
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-muted py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold text-foreground">
              Why teams choose <span className="gradient-text">Jobsphere</span>
            </h2>
            <p className="mt-3 text-muted-foreground">All the tools you need to hire or be hired faster.</p>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            {FEATURES.map(({ title, description, icon: Icon }) => (
              <div
                key={title}
                className="rounded-2xl bg-card p-6 shadow-sm ring-1 ring-border/50 transition-all hover:-translate-y-0.5 hover:shadow-md hover:ring-violet-500/30"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600/10 dark:bg-violet-500/15">
                  <Icon className="h-5 w-5 text-violet-600 dark:text-violet-400" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-primary dark:bg-gradient-to-br dark:from-violet-600 dark:to-purple-700 p-10 text-center glow-violet">
            <div className="pointer-events-none absolute inset-0 grid-pattern opacity-20" />
            <h2 className="relative text-3xl font-bold text-white sm:text-4xl">
              Ready to land your dream job?
            </h2>
            <p className="relative mt-3 text-white/80">
              Join 2 million professionals already using Jobsphere.
            </p>
            <div className="relative mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Link href="/register">
                <Button
                  variant="secondary"
                  size="lg"
                  className="border-0 bg-background text-violet-700 shadow-none hover:bg-muted"
                >
                  Create Free Account
                </Button>
              </Link>
              <Link href="/jobs">
                <Button
                  variant="ghost"
                  size="lg"
                  className="text-violet-200 hover:bg-background/10 hover:text-foreground"
                >
                  Browse Jobs
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
