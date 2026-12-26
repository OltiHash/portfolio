'use client';
import { useRef } from 'react';
import Image from 'next/image';
import { projects } from '@/lib/content';
import { Ring, Star } from './Mark';

interface Props {
  onPick: (id: string) => void;
  previewLabel: string;
}

// The hero: the logo at full size with the real websites lying on top of it.
export default function Playground({ onPick, previewLabel }: Props) {
  return (
    <div className="play">
      <Ring className="play-o" />
      <Star className="play-y" />
      {projects.map((p) => (
        <Tile key={p.id} id={p.id} name={p.name} label={`${previewLabel} ${p.name}`} onPick={onPick} />
      ))}
    </div>
  );
}

let top = 10;

function Tile({ id, name, label, onPick }: { id: string; name: string; label: string; onPick: (id: string) => void }) {
  const at = useRef({ x: 0, y: 0 });
  const drag = useRef<{ x: number; y: number; moved: boolean } | null>(null);
  const dragged = useRef(false);

  return (
    <button
      type="button"
      className={`tile tile-${id}`}
      onPointerDown={(e) => {
        dragged.current = false;
        if (e.pointerType !== 'mouse' || e.button !== 0) return;
        drag.current = { x: e.clientX - at.current.x, y: e.clientY - at.current.y, moved: false };
        e.currentTarget.setPointerCapture(e.pointerId);
        e.currentTarget.style.zIndex = String(++top);
      }}
      onPointerMove={(e) => {
        const d = drag.current;
        if (!d) return;
        const x = e.clientX - d.x;
        const y = e.clientY - d.y;
        if (!d.moved && Math.hypot(x - at.current.x, y - at.current.y) < 5) return;
        d.moved = true;
        at.current = { x, y };
        e.currentTarget.style.translate = `${x}px ${y}px`;
      }}
      onPointerUp={() => {
        dragged.current = drag.current?.moved ?? false;
        drag.current = null;
      }}
      onPointerCancel={() => {
        drag.current = null;
      }}
      onClick={() => {
        if (!dragged.current) onPick(id);
        dragged.current = false;
      }}
    >
      <span className="tile-bar">{name}</span>
      <Image src={`/work/${id}.webp`} alt={label} width={1372} height={857} sizes="(max-width: 800px) 60vw, 28vw" draggable={false} preload />
    </button>
  );
}
