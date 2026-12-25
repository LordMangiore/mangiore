import type { Metadata } from 'next';
import Script from 'next/script';
import { IM_Fell_Double_Pica, Libre_Franklin, Source_Serif_4 } from 'next/font/google';
import { SITE } from '@/lib/site';
import TopBar from '@/components/TopBar';
import Footer from '@/components/Footer';
import './globals.css';

const fell = IM_Fell_Double_Pica({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-fell',
  display: 'swap',
});

const display = Libre_Franklin({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const body = Source_Serif_4({
  subsets: ['latin'],
  weight: ['400', '600'],
  style: ['normal', 'italic'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.baseUrl),
  title: {
    default: `${SITE.name} | ${SITE.tagline}`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    title: `${SITE.name} | ${SITE.tagline}`,
    description: 'We build great digital things. We ship our own to prove it.',
    url: SITE.baseUrl,
    siteName: SITE.name,
    images: [SITE.ogImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE.name} | ${SITE.tagline}`,
    description: 'We build great digital things. We ship our own to prove it.',
    images: [SITE.ogImage.url],
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: '#15140f',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning /* the home page marks <html> before it paints */
      className={`${fell.variable} ${display.variable} ${body.variable}`}
    >
      <head>
        {/* Privacy-friendly analytics by Plausible */}
        <Script
          defer
          src="https://plausible.io/js/pa-lL_IjYDcR9Zmsz7g_Va5A.js"
          strategy="afterInteractive"
        />
        <Script id="plausible-init" strategy="afterInteractive">
          {`window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)},plausible.init=plausible.init||function(i){plausible.o=i||{}};plausible.init()`}
        </Script>
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <TopBar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
