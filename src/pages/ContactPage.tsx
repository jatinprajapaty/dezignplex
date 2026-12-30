import { useState, type FormEvent } from 'react';
import PageHero from '../components/PageHero';
import { PhoneIcon, Reveal } from '../components/ui';
import { CHIPS_ROW_1, CHIPS_ROW_2, CONTACT_EMAIL, FOOTER, HERO, LINKS, PROCESS, SERVICES } from '../data/content';
import { asset } from '../data/asset';
import { useTitle } from '../hooks/useTitle';

const TOPICS = [
  ...Object.values(SERVICES).flatMap((s) => (typeof s === 'object' ? [s.title.replace(/\.$/, '')] : [])),
  ...[...CHIPS_ROW_1, ...CHIPS_ROW_2].map((c) => c.t),
  'Something else',
];

type Errors = Partial<Record<'name' | 'email' | 'message', string>>;

export default function ContactPage() {
  useTitle('Contact Us');
  const [f, setF] = useState({ name: '', email: '', topic: TOPICS[0], message: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [opened, setOpened] = useState(false);
  const [copied, setCopied] = useState(false);
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => { setF({ ...f, [k]: e.target.value }); setErrors({ ...errors, [k]: undefined }); };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const err: Errors = {};
    if (!f.name.trim()) err.name = 'Please add your name.';
    if (!/^\S+@\S+\.\S+$/.test(f.email)) err.email = 'Please add a valid email.';
    if (f.message.trim().length < 10) err.message = 'Tell us a little about the project.';
    setErrors(err);
    if (Object.keys(err).length) return;
    const subject = `New project: ${f.topic} — ${f.name}`;
    const body = `Name: ${f.name}\nEmail: ${f.email}\nInterested in: ${f.topic}\n\n${f.message}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(CONTACT_EMAIL); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* clipboard blocked */ }
  };

  return (
    <>
      <PageHero label="Contact" icon={asset('icons/lbl-aboutus.png')} title="Start Your Project" intro={PROCESS[0].desc}>
        <div className="slot">
          <span className="slot__badge"><i className="slot__dot" />{HERO.slot}</span>
          <span className="slot__text">{HERO.slotText}</span>
        </div>
      </PageHero>

      <section className="contact">
        <Reveal className="contact__side" y={30}>
          <div className="contact__card contact__card--dark">
            <h2>Book an intro call</h2>
            <p>{SERVICES.cta}</p>
            <a href={LINKS.bookCall} target="_blank" rel="noopener noreferrer" className="btn btn--blue btn--lg">
              <span className="btn__icon btn__icon--blue"><PhoneIcon size={13} /></span>
              <span className="btn__roll"><span data-text="Pick a time">Pick a time</span></span>
            </a>
          </div>
          <div className="contact__card">
            <h2>Email</h2>
            <p className="contact__email">{CONTACT_EMAIL}</p>
            <button type="button" className="btn btn--outline contact__copy" onClick={copy}>{copied ? 'Copied' : 'Copy address'}</button>
          </div>
          <div className="contact__card">
            <h2>Social</h2>
            <ul className="contact__social">
              {FOOTER.social.map((s) => <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label} ↗</a></li>)}
            </ul>
          </div>
        </Reveal>

        <Reveal as="form" className="contact__form" delay={0.08} y={30} onSubmit={submit} noValidate>
          <div className="field">
            <label htmlFor="c-name">Your name</label>
            <input id="c-name" value={f.name} onChange={set('name')} autoComplete="name" aria-invalid={!!errors.name} aria-describedby="c-name-err" />
            {errors.name && <span className="field__err" id="c-name-err">{errors.name}</span>}
          </div>
          <div className="field">
            <label htmlFor="c-email">Email</label>
            <input id="c-email" type="email" value={f.email} onChange={set('email')} autoComplete="email" aria-invalid={!!errors.email} aria-describedby="c-email-err" />
            {errors.email && <span className="field__err" id="c-email-err">{errors.email}</span>}
          </div>
          <div className="field">
            <label htmlFor="c-topic">What do you need?</label>
            <select id="c-topic" value={f.topic} onChange={set('topic')}>
              {TOPICS.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div className="field">
            <label htmlFor="c-msg">About your project</label>
            <textarea id="c-msg" rows={6} value={f.message} onChange={set('message')} aria-invalid={!!errors.message} aria-describedby="c-msg-err" />
            {errors.message && <span className="field__err" id="c-msg-err">{errors.message}</span>}
          </div>
          <button type="submit" className="btn btn--blue btn--lg contact__submit"><span className="btn__roll"><span data-text="Send message">Send message</span></span></button>
          {opened && (
            <p className="contact__note" role="status">
              Your email app should open with the message ready to send. If it didn't, email <strong>{CONTACT_EMAIL}</strong> directly.
            </p>
          )}
        </Reveal>
      </section>
    </>
  );
}
