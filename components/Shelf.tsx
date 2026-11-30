"use client";

import { useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import { site, type App } from "@/content/site";
import Logo from "@/components/Logo";
import { Arrow, Caret, Check, Turn } from "@/components/Icons";

/**
 * The shelving unit: the header sign, then one shelf per app. Each shelf has
 * two back panels (plain behind the words, pegboard behind the box), the
 * app's box, and the shelf lip with its yellow price strip. On phones a lower
 * bay carries the app's copy under the lip.
 *
 * The box is a real 3D object. Its angle lives in one number, fed to CSS as
 * --a (a registered property, so it transitions and the shrink-wrap glare
 * follows it). FRONT and BACK are the two resting angles: three-quarter on to
 * show the studio spine, and nearly square on to read the back panel.
 */
const FRONT = 20;
const BACK = 170;
const DRAG = 0.55; // degrees per pixel dragged

const mod = (n: number, m: number) => ((n % m) + m) % m;

/** The resting angle nearest to `a`, keeping whole turns already made. */
function snap(a: number) {
  const k = Math.floor(a / 360);
  let best = a;
  let bestDist = Infinity;
  for (let i = k - 1; i <= k + 1; i++) {
    for (const rest of [FRONT, BACK]) {
      const c = i * 360 + rest;
      const d = Math.abs(c - a);
      if (d < bestDist) {
        best = c;
        bestDist = d;
      }
    }
  }
  return best;
}

const isBack = (a: number) => mod(snap(a) - FRONT, 360) !== 0;

export default function Shelf() {
  const last = site.apps.length - 1;

  return (
    <section className="unit" aria-labelledby="headline">
      {/* ------------------------------------------------ header sign */}
      <header className="sign">
        <div className="sign__row">
          <Logo className="logo--sign" />
          <a className="sign__mail" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </div>
        <h1 className="sign__h1" id="headline">
          {site.hero.headline[0]} <span className="sign__hi">{site.hero.headline[1]}</span>
        </h1>
      </header>

      {site.apps.map((app, i) => (
        <Bay key={app.id} app={app} first={i === 0} last={i === last} depth={site.apps.length - i} />
      ))}
    </section>
  );
}

/** One shelf of the unit: an app's words, its box, and its label on the lip. */
function Bay({
  app,
  first,
  last,
  depth,
}: {
  app: App;
  first: boolean;
  last: boolean;
  /** Stacking order: each shelf stands in front of the one below it, so its lip casts down. */
  depth: number;
}) {
  const [angle, setAngle] = useState(FRONT);
  const [dragging, setDragging] = useState(false);
  const drag = useRef<{ x: number; a: number; moved: boolean } | null>(null);

  const turned = isBack(angle);
  const boxRef = useRef<HTMLDivElement>(null);

  const turn = () =>
    setAngle((a) => {
      const s = snap(a);
      return isBack(s) ? s - (BACK - FRONT) : s + (BACK - FRONT);
    });

  /**
   * The button can sit a screen away from the box (on phones it is in the
   * bay below the lip), so bring the box into view before turning it: a turn
   * nobody sees is no turn at all.
   */
  const turnFromButton = () => {
    const el = boxRef.current;
    if (el) {
      const r = el.getBoundingClientRect();
      const hidden = r.top < 0 || r.bottom > window.innerHeight;
      if (hidden) {
        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        el.scrollIntoView({ block: "center", behavior: still ? "auto" : "smooth" });
        window.setTimeout(turn, still ? 0 : 420);
        return;
      }
    }
    turn();
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    drag.current = { x: e.clientX, a: angle, moved: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) < 5) return;
    if (!d.moved) {
      d.moved = true;
      setDragging(true);
    }
    setAngle(d.a + dx * DRAG);
  };

  /** A tap turns the box; a drag lets go and settles on the nearest face. */
  const onPointerUp = () => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    setDragging(false);
    if (d.moved) setAngle((a) => snap(a));
    else turn();
  };

  /** The browser took the gesture (a vertical scroll): settle, never turn. */
  const onPointerCancel = () => {
    drag.current = null;
    setDragging(false);
    setAngle((a) => snap(a));
  };

  const b = app.back;

  return (
    <div className="bay" style={{ zIndex: depth }} aria-labelledby={`name-${app.id}`} role="group">
      {/* ------------------------------------------------ back panels */}
      <div className="panel panel--plain" aria-hidden="true" />
      <div className="panel panel--peg" aria-hidden="true" />
      <div className="panel panel--lower" aria-hidden="true" />

      {/* the studio's introduction stands in the first bay only */}
      {first && <p className="lede">{site.hero.body}</p>}

      <div className="prod">
        <h2 className="prod__name" id={`name-${app.id}`}>
          {app.name}
        </h2>
        <p className="prod__p">{app.summary}</p>
        <div className="prod__actions">
          <a className="btn" href={app.href}>
            {app.cta}
            <Arrow className="btn__icon" />
          </a>
          <button
            type="button"
            className="btn btn--line"
            onClick={turnFromButton}
            aria-controls={`box-${app.id}`}
          >
            <Turn className="btn__icon btn__icon--turn" />
            {turned ? site.hero.turn.back : site.hero.turn.front}
          </button>
        </div>
      </div>

      {/* ------------------------------------------------ the box */}
      <div className="stage">
        <div
          id={`box-${app.id}`}
          ref={boxRef}
          className="box"
          data-app={app.id}
          data-dragging={dragging || undefined}
          data-turned={turned || undefined}
          style={{ "--a": angle } as React.CSSProperties}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerCancel}
          role="group"
          aria-roledescription="product box"
          aria-label={`The ${app.name} box`}
        >
          <div className="box__spin">
            {/* front */}
            <div
              className="face face--front"
              style={{ backgroundImage: `url(${app.boxArt})` }}
            >
              <div className="front__band">
                <span className="front__pub">
                  bhop
                  <Caret className="front__caret" />
                  studio
                </span>
                <span>for Mac</span>
              </div>
              <Image
                className="front__icon"
                src={app.icon}
                alt=""
                width={512}
                height={512}
                priority={first}
                draggable={false}
              />
              <p className="front__name">{app.name}</p>
              <p className="front__tag">{app.tagline}</p>
              <p className="front__sources">
                <span>{app.foot.label}</span>
                {app.foot.items.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </p>
              <svg className="sticker" viewBox="0 0 120 120" aria-hidden="true">
                <polygon
                  points={Array.from({ length: 32 }, (_, i) => {
                    const r = i % 2 ? 50 : 59;
                    const t = (Math.PI * 2 * i) / 32;
                    return `${(60 + r * Math.sin(t)).toFixed(1)},${(60 - r * Math.cos(t)).toFixed(1)}`;
                  }).join(" ")}
                />
              </svg>
              <p className="sticker__text">
                <span>{app.sticker[0]}</span>
                <strong>{app.sticker[1]}</strong>
              </p>
            </div>

            {/* back */}
            <div className="face face--back">
              <div className="back__band">
                <Image
                  className="back__icon"
                  src={app.icon}
                  alt=""
                  width={512}
                  height={512}
                  draggable={false}
                />
                <p className="back__h">{b.headline}</p>
              </div>
              <div className="back__body">
                <Image
                  className="back__shot"
                  src={b.screenshot.src}
                  alt={b.screenshot.alt}
                  width={b.screenshot.width}
                  height={b.screenshot.height}
                  sizes="340px"
                  draggable={false}
                />
                <ul className="back__points">
                  {b.points.map((p) => (
                    <li key={p}>
                      <Check className="back__check" />
                      {p}
                    </li>
                  ))}
                </ul>
                <dl className="back__req">
                  {b.requirements.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
                <p className="back__url">
                  <span>
                    bhop
                    <Caret className="front__caret" />
                    studio
                  </span>
                  <span>bhopstudio.com{app.href}</span>
                </p>
              </div>
            </div>

            {/* the studio spine, left */}
            <div className="face face--spine" aria-hidden="true">
              <Image className="spine__icon" src={app.icon} alt="" width={512} height={512} draggable={false} />
              <span className="spine__name">{app.name}</span>
              <Caret className="spine__caret" />
            </div>

            {/* the right side */}
            <div className="face face--side" aria-hidden="true">
              <span className="side__name">{app.name}</span>
              <span className="side__plat">{app.platform}</span>
            </div>

            <div className="face face--top" aria-hidden="true" />

            {/* the shadow it casts on the deck, turning with it */}
            <div className="face face--floor" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* ------------------------------------------------ shelf lip and ticket */}
      <div className="deck" aria-hidden="true" />
      <div className="lip" aria-hidden="true" />

      <div className="ticket">
        <p className="ticket__id">
          <span className="ticket__name">{app.name}</span>
          <span className="ticket__trial">{app.ticketNote}</span>
        </p>
        <p className="ticket__price">{app.price}</p>
        <p className="ticket__note">{app.priceNote}</p>
      </div>

      {last && <div className="plinth" aria-hidden="true" />}
    </div>
  );
}
