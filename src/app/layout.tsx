import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/common/Navbar';
import Footer from '@/components/common/Footer';
import ReactQueryProvider from '@/components/common/ReactQueryProvider';
import ToastContainer from '@/components/ui/ToastContainer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://jobsphere.dev'),
  title: {
    default: 'Jobsphere - Find Your Next Career Move',
    template: '%s | Jobsphere',
  },
  description:
    'Jobsphere connects top talent with world-class companies. Browse thousands of jobs, apply in one click, and build the career you deserve.',
  keywords: ['jobs', 'careers', 'job portal', 'hiring', 'recruitment', 'remote jobs'],
  authors: [{ name: 'Jobsphere' }],
  creator: 'Jobsphere',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://jobsphere.dev',
    siteName: 'Jobsphere',
    title: 'Jobsphere - Find Your Next Career Move',
    description: 'Browse thousands of jobs from world-class companies. Apply in one click.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jobsphere',
    description: 'Find your next career move.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: '#0f0f1a',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
(function() {
  try {
    const theme = localStorage.getItem('theme') || 'system';
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const resolved = theme === 'system' ? (systemDark ? 'dark' : 'light') : theme;
    document.documentElement.classList.add(resolved);
  } catch (e) {}
})();
`,
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col antialiased">
        <ReactQueryProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <ToastContainer />
        </ReactQueryProvider>
      </body>
    </html>
  );
}
