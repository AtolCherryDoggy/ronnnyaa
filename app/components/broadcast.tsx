// The community on air: the camera's frame over every page, with LIVE and
// the time it has been recording, and the teams' scoreboard.
import { useEffect, useRef } from "react";
import { useCurrentInstance } from "~/hooks/useCurrentInstance";
import { useTeamScores } from "~/lib/scores";

const FPS = 24;
const pad = (n: number) => String(n).padStart(2, "0");

/** "38:12:45:07": hours, minutes, seconds and frames. */
export function timecode(ms: number): string {
  const s = Math.floor(ms / 1000);
  const frame = Math.floor(((ms % 1000) * FPS) / 1000);
  return [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60, frame]
    .map(pad)
    .join(":");
}

/** The time since the community opened, running until it ends. */
function Timecode() {
  const { currentInstance } = useCurrentInstance();
  const ref = useRef<HTMLSpanElement>(null);
  const start = currentInstance?.starts_at;
  const end = currentInstance?.ends_at;
  useEffect(() => {
    const from = start ? Date.parse(start) : Number.NaN;
    const until = end ? Date.parse(end) : Number.POSITIVE_INFINITY;
    // Written straight to the page: no render for each frame.
    const tick = () => {
      if (!ref.current) return;
      const ms = Math.min(Date.now(), until) - from;
      ref.current.textContent = timecode(Math.max(ms, 0) || 0);
    };
    tick();
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = setInterval(tick, still ? 1000 : 1000 / FPS);
    return () => clearInterval(timer);
  }, [start, end]);
  return <span ref={ref} />;
}

export function CameraFrame() {
  return (
    <div className="camera" aria-hidden>
      <i />
      <i />
      <i />
      <i />
      <OnAir />
    </div>
  );
}

/** LIVE and the time recorded: in the frame, or in the phone's header. */
function OnAir() {
  return (
    <>
      <div className="camera-live">
        <b />
        LIVE
      </div>
      <div className="camera-rec">
        <em>REC</em>
        <Timecode />
      </div>
    </>
  );
}

/** The phone header's end: LIVE over the time, and the frame's top corners. */
export function HeaderOnAir() {
  return (
    <div className="header-on-air" aria-hidden>
      <i />
      <i />
      <OnAir />
    </div>
  );
}

export function Scoreboard() {
  const { data } = useTeamScores();
  return (
    <section className="scoreboard" aria-label="팀 점수">
      {data?.map((team) => (
        <div key={team.team} data-team={team.team}>
          <span className="tile" aria-hidden>
            {team.glyph}
          </span>
          <span className="sr-only">{team.name}</span>
          <span className="scoreboard-digits">{team.score}</span>
          <span className="scoreboard-unit" aria-hidden>
            P
          </span>
        </div>
      ))}
    </section>
  );
}
