import type { Metadata } from 'next';
import { Space_Grotesk, Work_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const workSans = Work_Sans({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-work-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Zohaib — React & Laravel Developer Portfolio',
  description:
    'Independent React & Laravel developer building reliable full-stack web applications, modern frontends, and custom WordPress CMS platforms.',
  openGraph: {
    title: 'Zohaib — React & Laravel Developer Portfolio',
    description:
      'Independent React & Laravel developer building reliable full-stack web applications, modern frontends, and custom WordPress CMS platforms.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zohaib — React & Laravel Developer Portfolio',
    description:
      'Independent React & Laravel developer building reliable full-stack web applications, modern frontends, and custom WordPress CMS platforms.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${workSans.variable} ${jetbrainsMono.variable} dark`}
    >
      <body
        suppressHydrationWarning
        className="bg-surface font-sans text-on-surface selection:bg-primary-container selection:text-on-primary antialiased min-h-screen flex flex-col justify-between"
      >
        {children}
      </body>
    </html>
  );
}
