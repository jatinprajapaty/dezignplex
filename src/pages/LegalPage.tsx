import { Reveal } from '../components/ui';
import { useTitle } from '../hooks/useTitle';

const DOCS = {
  terms: {
    title: 'Terms & Conditions',
    sections: ['Acceptance of these terms', 'Our services', 'Quotes, payments & invoices', 'Timelines & revisions', 'Intellectual property', 'Confidentiality', 'Limitation of liability', 'Cancellation & termination', 'Governing law', 'Contact'],
  },
  privacy: {
    title: 'Privacy Policy',
    sections: ['Who we are', 'Information we collect', 'How we use your information', 'Cookies & analytics', 'Sharing with third parties', 'How long we keep data', 'Your rights', 'Contact'],
  },
} as const;

/**
 * Layout for the legal pages. The live site's legal text could not be recovered,
 * so every section shows a clearly marked blank for your own wording.
 */
export default function LegalPage({ doc }: { doc: keyof typeof DOCS }) {
  const d = DOCS[doc];
  useTitle(d.title);
  return (
    <article className="legal">
      <Reveal as="h1" className="legal__title">{d.title}</Reveal>
      <Reveal as="p" className="legal__updated" delay={0.05}>Last updated: <span className="blank">add date</span></Reveal>
      <Reveal className="legal__notice" delay={0.1} role="note">
        Placeholder page — replace each marked section with your own legal text before publishing.
      </Reveal>
      <nav className="legal__toc" aria-label="On this page">
        {d.sections.map((s, i) => <a key={s} href={`#s${i + 1}`}>{i + 1}. {s}</a>)}
      </nav>
      {d.sections.map((s, i) => (
        <Reveal as="section" key={s} className="legal__section" id={`s${i + 1}`} y={16}>
          <h2>{i + 1}. {s}</h2>
          <p className="blank blank--block">Add your “{s}” text here.</p>
        </Reveal>
      ))}
    </article>
  );
}
