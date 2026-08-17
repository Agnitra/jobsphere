import Link from 'next/link';
import CurrentYear from './CurrentYear';
import Logo from '@/components/common/Logo';

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.2a1.64 1.64 0 0 0-1.66 1.63 1.63 1.63 0 0 0 1.66 1.63 1.63 1.63 0 0 0 1.64-1.63A1.64 1.64 0 0 0 7.83 6.2z" />
    </svg>
  );
}

const FOOTER_LINKS = {
  candidates: [
    { label: 'Browse Jobs', href: '/jobs' },
    { label: 'Companies', href: '/companies' },
    { label: 'Salary Guide', href: '/help' },
    { label: 'Career Advice', href: '/blog' },
  ],
  employers: [
    { label: 'Post a Job', href: '/register' },
    { label: 'Search Candidates', href: '/login' },
    { label: 'Hiring Solutions', href: '/about' },
    { label: 'Pricing Plans', href: '/careers' },
  ],
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Careers', href: '/careers' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/help' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Security & Compliance', href: '/privacy' },
  ],
};

const SOCIAL_ICONS = [GithubIcon, XIcon, LinkedInIcon];

export default function Footer() {
  return (
    <footer className="border-t border-border/50 bg-background">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-5 lg:gap-8">
          
          {/* Column 1: Brand & Social */}
          <div className="lg:col-span-2">
            <Logo size="md" />
            
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              The enterprise-grade job portal connecting top tier engineering and design talent with world-class companies. 
              Find your next career-defining move today.
            </p>
            
            <div className="mt-8 flex items-center gap-4">
              {SOCIAL_ICONS.map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-muted-foreground transition-all hover:bg-primary/10 hover:text-primary"
                  aria-label={['GitHub', 'X (Twitter)', 'LinkedIn'][index]}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Columns 2-5: Structured Links */}
          {Object.entries(FOOTER_LINKS).map(([group, links]) => (
            <div key={group}>
              <h4 className="font-semibold text-foreground tracking-tight capitalize">{group}</h4>
              <ul className="mt-6 flex flex-col gap-3.5">
                {links.map((link) => (
                  <li key={`${group}-${link.label}`}>
                    <Link
                      href={link.href}
                      className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider & Sub-Footer */}
        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-border/50 pt-8 md:flex-row md:items-end">
          
          <div className="text-center md:text-left">
            <p className="text-sm text-muted-foreground">
              &copy; <CurrentYear /> Jobsphere Inc. All rights reserved.
            </p>
            <p className="mt-1 text-xs text-muted-foreground/80">
              Trusted by engineers at Google, Stripe, Figma, and Vercel.
            </p>
          </div>
          
          <div className="flex items-center gap-2 rounded-full border border-border/50 bg-muted/50 px-4 py-1.5 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
            </span>
            <p className="text-xs font-medium text-muted-foreground">All systems operational</p>
          </div>

        </div>
      </div>
    </footer>
  );
}
