'use client';
import { useEffect, useState } from 'react';
import { needs, people, projects, ui } from '@/lib/content';
import { Ring, Star } from './Mark';
import Playground from './Playground';
import Stage from './Stage';
import { setLang, useLang } from './useLang';

const digits = (phone: string) => phone.replace(/\D/g, '');

export default function Site() {
  const lang = useLang();
  const t = ui[lang];
  const [current, setCurrent] = useState(projects[0].id);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // From the hero or the needs list: select the site and take the visitor to it.
  const show = (id: string) => {
    setCurrent(id);
    const card = document.getElementById(`site-${id}`);
    const target = card?.offsetParent ? card : document.querySelector('.stage');
    target?.scrollIntoView({ block: 'start' });
  };

  const wa = (phone: string) => `https://wa.me/${digits(phone)}?text=${encodeURIComponent(t.message)}`;

  return (
    <>
      <a className="skip" href="#work">
        {t.skip}
      </a>

      <header className="top">
        <a className="logo" href="#top" aria-label="OY Web Tech">
          <Ring className="logo-o" />
          <Star className="logo-y" />
          <span>Web Tech</span>
        </a>
        <nav>
          <a href="#work">{t.navWork}</a>
          <a href="#people">{t.navPeople}</a>
          <button type="button" className="lang" lang={lang === 'en' ? 'sq' : 'en'} onClick={() => setLang(lang === 'en' ? 'sq' : 'en')}>
            {lang === 'en' ? 'Shqip' : 'English'}
          </button>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <h1>{t.title}</h1>
          <Playground onPick={show} previewLabel={t.preview} />
          <p className="hint">
            <span className="hint-mouse">{t.hint}</span>
            <span className="hint-touch">{t.hintTouch}</span>
          </p>
        </section>

        <Stage lang={lang} current={current} onPick={setCurrent} />

        <section className="needs">
          <h2>{t.needTitle}</h2>
          <ul>
            {needs.map((n) => (
              <li key={n.project}>
                <button type="button" onClick={() => show(n.project)}>
                  <span className="need-text">{n.text[lang]}</span>
                  <span className="need-eg">
                    {t.example} {projects.find((p) => p.id === n.project)?.name}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section id="people" className="people">
          <div className="people-head">
            <h2>{t.peopleTitle}</h2>
            <p>{t.peopleText}</p>
          </div>
          {([
            ['olti', Ring],
            ['yll', Star],
          ] as const).map(([key, Shape]) => {
            const p = people[key];
            return (
              <div key={key} className={`person person-${key}`}>
                <Shape className="person-shape" />
                <h3>{p.name}</h3>
                <a className="person-phone" href={`tel:+${digits(p.phone)}`}>
                  <span className="sr">{t.call} </span>
                  {p.phone}
                </a>
                <a className="btn" href={wa(p.phone)} target="_blank" rel="noopener noreferrer">
                  {t.whatsapp}
                </a>
              </div>
            );
          })}
        </section>
      </main>

      <footer>
        <span>OY Web Tech</span>
        <span>{t.place}</span>
      </footer>
    </>
  );
}
