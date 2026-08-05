"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";

/**
 * A looping demonstration of an automation run.
 *
 * This is the one element on the page that argues rather than describes: an
 * automation studio's site should visibly run something.
 *
 * Deterministic timings (no Math.random, no Date.now) so server and client
 * markup agree. Honest by construction — the panel is labelled as an example,
 * and under prefers-reduced-motion it renders complete and still.
 */

const STEP_MS = [820, 1150, 940, 700, 1020, 780];
const HOLD_MS = 2600;

export default function RunPanel() {
  const tasks = site.demo.tasks;
  const total = tasks.length;

  /** 0..total-1 = that step running. `total` = finished, holding. */
  const [cursor, setCursor] = useState(0);
  const [still, setStill] = useState(false);

  useEffect(() => {
    setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (still) return;
    const wait = cursor >= total ? HOLD_MS : STEP_MS[cursor % STEP_MS.length];
    const id = setTimeout(() => {
      setCursor((c) => (c >= total ? 0 : c + 1));
    }, wait);
    return () => clearTimeout(id);
  }, [cursor, still, total]);

  const stateOf = (i: number): "done" | "active" | "pending" => {
    if (still || i < cursor) return "done";
    if (i === cursor) return "active";
    return "pending";
  };

  const doneCount = still ? total : Math.min(cursor, total);
  const finished = still || cursor >= total;

  return (
    <div className="panel" aria-hidden="true">
      <div className="panel__bar">
        <span className={`dot ${finished ? "" : "dot--run dot--live"}`} />
        <span className="panel__title">{site.demo.title}</span>
        <span className="panel__meta">{site.demo.subtitle}</span>
      </div>

      <div className="run__list">
        {tasks.map((task, i) => {
          const state = stateOf(i);
          return (
            <div className="run__row" data-state={state} key={task}>
              <span className="run__mark">
                {state === "done" ? "✓" : state === "active" ? "^" : "·"}
              </span>
              <span className="run__label">{task}</span>
              <span className="run__ms">
                {state === "done" ? `${STEP_MS[i % STEP_MS.length]}ms` : ""}
              </span>
            </div>
          );
        })}
      </div>

      <div className="panel__foot">
        <span className="run__stat">
          <b>
            {doneCount}/{total}
          </b>{" "}
          steps
        </span>
        <span className="run__stat">
          {site.demo.footerLabel} <b>{site.demo.footerValue}</b>
        </span>
        <span className="run__note">{site.demo.footerNote}</span>
      </div>
    </div>
  );
}
