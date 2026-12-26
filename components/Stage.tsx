'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { projects, ui, type Lang, type Project } from '@/lib/content';

type Device = 'computer' | 'phone';
const SIZE = { computer: { w: 1372, h: 857 }, phone: { w: 390, h: 780 } };

export default function Stage({ lang, current, onPick }: { lang: Lang; current: string; onPick: (id: string) => void }) {
  const t = ui[lang];
  const [wanted, setDevice] = useState<Device>('computer');
  const [live, setLive] = useState<string | null>(null);
  const p = projects.find((x) => x.id === current) ?? projects[0];
  const device = p.noEmbed ? 'computer' : wanted;
  const isLive = live === p.id && !p.noEmbed;

  return (
    <section id="work" className="work" style={{ '--tint': p.color } as React.CSSProperties}>
      <div className="work-head">
        <h2>{t.workTitle}</h2>
        <p>{t.workIntro}</p>
      </div>

      {/* Wide screens: a list and one big working browser */}
      <div className="stage">
        <ul className="picker">
          {projects.map((x) => (
            <li key={x.id}>
              <button type="button" aria-pressed={x.id === p.id} onClick={() => onPick(x.id)}>
                <span className="picker-name">{x.name}</span>
                <span className="picker-kind">{x.kind[lang]}</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="viewer">
          <div className="viewer-tools">
            <div className="switch" role="group" hidden={p.noEmbed}>
              {(['computer', 'phone'] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  aria-pressed={device === d}
                  onClick={() => {
                    setDevice(d);
                    if (d === 'phone') setLive(p.id);
                  }}
                >
                  {t[d]}
                </button>
              ))}
            </div>
            <a className="btn" href={p.url} target="_blank" rel="noopener noreferrer">
              {t.open}
            </a>
          </div>

          <Browser project={p} device={device} live={isLive || device === 'phone'} onLive={() => setLive(p.id)} lang={lang} />

          <div className="viewer-text">
            <p>{p.about[lang]}</p>
            <ul>
              {p.has[lang].map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Phones: every site in a simple scroll, tap to open */}
      <div className="stack">
        {projects.map((x) => (
          <article key={x.id} id={`site-${x.id}`} style={{ background: x.color }}>
            <a href={x.url} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
              <Image src={`/work/${x.id}.webp`} alt="" width={1372} height={857} sizes="100vw" />
            </a>
            <h3>{x.name}</h3>
            <p>{x.about[lang]}</p>
            <a className="btn" href={x.url} target="_blank" rel="noopener noreferrer">
              {t.open}
              <span className="sr"> {x.name}</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

function Browser({ project, device, live, onLive, lang }: { project: Project; device: Device; live: boolean; onLive: () => void; lang: Lang }) {
  const t = ui[lang];
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const { w, h } = SIZE[device];

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="desk">
      <div className={`browser browser-${device}`}>
        <div className="browser-bar">{project.url.replace('https://', '')}</div>
        <div ref={box} className="browser-page" style={{ aspectRatio: `${w} / ${h}` }}>
          {device === 'computer' && (
            <Image key={project.id} src={`/work/${project.id}.webp`} alt={`${t.preview} ${project.name}`} width={1372} height={857} sizes="70vw" />
          )}
          {live && width > 0 && (
            <iframe
              key={`${project.id}-${device}`}
              src={project.url}
              title={project.name}
              style={{ width: w, height: h, transform: `scale(${width / w})` }}
            />
          )}
          {project.noEmbed && (
            <a className="try" href={project.url} target="_blank" rel="noopener noreferrer">
              <span className="btn btn-hot">{t.open}</span>
            </a>
          )}
          {!live && !project.noEmbed && (
            <button type="button" className="try" onClick={onLive}>
              <span className="btn btn-hot">{t.tryIt}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
