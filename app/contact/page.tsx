import Traveler from '@/components/fall/Traveler';
import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Mangiore about a project. Messages go straight to the principal, who usually replies within a day.',
  alternates: { canonical: '/contact/' },
  openGraph: {
    type: 'website',
    title: 'Contact | Mangiore',
    description:
      'Tell us about your project. Messages go straight to a person, usually answered within a day.',
    url: `${SITE.baseUrl}/contact/`,
    images: [SITE.ogImage],
  },
};

export default function ContactPage() {
  return (
    <section className="page-hero contact-page">
      <div className="wrap">
        <h1 className="page-title">Tell us about your project.</h1>
        <p className="page-lead">
          A few lines is plenty. We&apos;ll ask follow-up questions if we need
          them.
        </p>

        <div className="contact-grid">
          <ContactForm />
          <aside className="contact-aside">
            <div className="post"><Traveler pose="mail" /></div>
            <div className="aside-block">
              <h2 className="aside-h">What happens next</h2>
              <p>
                {SITE.principal} reads every message and usually replies within
                a day. If we&apos;re not the right fit, we&apos;ll say so and
                point you somewhere better if we can.
              </p>
            </div>
            <div className="aside-block">
              <h2 className="aside-h">Email</h2>
              <p>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </p>
            </div>
            <div className="aside-block">
              <h2 className="aside-h">Location</h2>
              <p>{SITE.location}</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
