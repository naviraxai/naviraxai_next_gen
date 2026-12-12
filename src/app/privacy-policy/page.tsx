import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/layout/PageHero';
import { siteConfig } from '@/config/site';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Privacy Policy',
  description: 'How Navirax AI collects, uses and protects personal information submitted through naviraxai.com.',
  path: '/privacy-policy'
});

const sections = [
  { id: 'who-we-are', title: 'Who we are' },
  { id: 'information', title: 'Information we collect' },
  { id: 'use', title: 'How we use information' },
  { id: 'legal-basis', title: 'Legal basis' },
  { id: 'sharing', title: 'Sharing and processors' },
  { id: 'retention', title: 'Data retention' },
  { id: 'security', title: 'Security' },
  { id: 'rights', title: 'Your rights' },
  { id: 'cookies', title: 'Cookies and analytics' },
  { id: 'transfers', title: 'International transfers' },
  { id: 'changes', title: 'Changes to this policy' },
  { id: 'contact', title: 'Contact & grievances' }
];

export default function PrivacyPage() {
  const { legal, name, domain } = siteConfig;

  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        lead={`Last updated: ${legal.privacyLastUpdated}. This policy explains how ${name} handles personal information submitted through ${domain}.`}
      />

      <section className="section" aria-label="Privacy policy">
        <div className="container legal-layout">
          <nav className="legal-toc" aria-label="On this page">
            <p className="mini-title">On this page</p>
            <ol>
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.title}</a>
                </li>
              ))}
            </ol>
          </nav>

          <article className="legal-body prose">
            <h2 id="who-we-are">1. Who we are</h2>
            <p>
              This website, {domain}, is operated by {name} (&quot;{name}&quot;, &quot;we&quot;, &quot;us&quot;),
              based in {siteConfig.contact.address}. {name} is responsible for the personal information collected
              through this website.
            </p>

            <h2 id="information">2. Information we collect</h2>
            <p>We collect only the information needed to operate this website and respond to inquiries:</p>
            <ul>
              <li>
                <strong>Contact form data:</strong> your name, business email, company name, optional phone number, the
                service you are interested in and your project description.
              </li>
              <li>
                <strong>Technical data:</strong> standard hosting logs such as IP address, browser type and pages
                requested, used for security and to keep the site running reliably. With your inquiry we also store
                the page you first landed on, the referring website and any campaign (UTM) tags, to understand how you
                found us.
              </li>
              <li>
                <strong>Analytics data (only with your consent):</strong> if you accept analytics cookies, Google
                Analytics records pages viewed, buttons clicked, approximate location, device and browser type.
              </li>
            </ul>
            <p>Please do not submit sensitive personal data (for example health or financial account details) through the contact form.</p>

            <h2 id="use">3. How we use information</h2>
            <ul>
              <li>To respond to your inquiry and discuss potential services or partnerships.</li>
              <li>To maintain records of business communications.</li>
              <li>To protect the website against spam, abuse and security threats.</li>
            </ul>
            <p>We do not sell personal information, and we do not send marketing emails unless you have asked us to.</p>

            <h2 id="legal-basis">4. Legal basis</h2>
            <p>
              We process inquiry data on the basis of the consent you give when submitting the contact form, in line
              with India&apos;s Digital Personal Data Protection Act, 2023. Where other laws such as the GDPR apply, we
              also rely on our legitimate interest in responding to business requests. You may withdraw consent at any
              time. Applicable law: {legal.jurisdiction}.
            </p>

            <h2 id="sharing">5. Sharing and processors</h2>
            <p>
              We share data only with service providers that help us operate the website and handle inquiries, such as
              hosting and email delivery providers, under appropriate confidentiality and data-processing terms. We use
              Google Firebase (Google LLC) to store inquiries in Cloud Firestore and Google Analytics for consented
              usage statistics, and Vercel Inc. to host this website. We may disclose information where required by
              law or to protect our rights.
            </p>

            <h2 id="retention">6. Data retention</h2>
            <p>
              We keep inquiry data for as long as needed to handle your request and any resulting business
              relationship. Inquiries that do not lead to an engagement are deleted within 24 months of our last
              contact, unless a longer period is required by law. You can ask us to delete your data sooner at any
              time.
            </p>

            <h2 id="security">7. Security</h2>
            <p>
              The website is served over encrypted HTTPS connections, and access to inquiry data is limited to people who
              need it. No method of transmission or storage is completely secure, but we take reasonable measures to
              protect your information.
            </p>

            <h2 id="rights">8. Your rights</h2>
            <p>
              Depending on where you live, you may have the right to access, correct, delete or restrict the use of your
              personal data, to object to processing, to data portability, and to complain to a data protection
              authority. To exercise these rights, contact us using the details below.
            </p>

            <h2 id="cookies">9. Cookies and analytics</h2>
            <p>
              We do not use advertising cookies. Google Analytics cookies (such as <code>_ga</code>) are set only if
              you click &quot;Accept analytics&quot; in the cookie banner. If you decline, no analytics cookies are
              set. We store your choice in your browser&apos;s local storage, and you can change it at any time using
              the &quot;Cookie settings&quot; link in the footer.
            </p>

            <h2 id="transfers">10. International transfers</h2>
            <p>
              Our service providers (Google and Vercel) may store or process data on servers outside India, including
              in the United States and the European Union. These providers apply contractual and technical safeguards
              to protect the data, and transfers are made in accordance with applicable Indian law.
            </p>

            <h2 id="changes">11. Changes to this policy</h2>
            <p>We may update this policy as our services develop. The &quot;last updated&quot; date above shows when it last changed.</p>

            <h2 id="contact">12. Contact and grievance officer</h2>
            <p>
              For privacy questions, requests or complaints, please contact our Grievance Officer. We will acknowledge
              your request promptly and aim to resolve it within 30 days.
            </p>
            <ul>
              <li><strong>Name:</strong> {siteConfig.founder.name}, {siteConfig.founder.role}</li>
              <li>
                <strong>Email:</strong> <a href={`mailto:${legal.privacyEmail}`}>{legal.privacyEmail}</a>
              </li>
              <li><strong>Location:</strong> {siteConfig.contact.address}</li>
            </ul>
            <p>
              You can also reach us through our <Link href="/contact">contact form</Link>. If you are not satisfied
              with our response, you may contact the Data Protection Board of India once it is operational.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
