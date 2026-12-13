"use client";

import { useEffect, useRef, useState } from "react";
import { playScore, type Score } from "./score";

// Màn mở cửa tiên môn. HTML luôn được render ở server nhưng chỉ hiện khi đoạn script
// đầu trang gắn class "intro-on" (lần ghé đầu tiên, hoặc khi địa chỉ có ?intro).
// Nội dung trang vẫn nằm sẵn bên dưới nên công cụ tìm kiếm đọc được bình thường.
export const INTRO_KEY = "n2t-intro-seen";

type Stage = "idle" | "opening" | "parting" | "fading" | "done";

export function Intro({ brand }: { brand: string }) {
  const [stage, setStage] = useState<Stage>("idle");
  const [soundOn, setSoundOn] = useState(false);
  const [muted, setMuted] = useState(false);
  const audio = useRef<Score | null>(null);
  const timers = useRef<number[]>([]);

  const later = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms));

  useEffect(() => {
    if (!document.documentElement.classList.contains("intro-on")) setStage("done");
    return () => {
      timers.current.forEach(clearTimeout);
      audio.current?.ctx.close().catch(() => {});
    };
  }, []);

  const finish = () => {
    try { localStorage.setItem(INTRO_KEY, "1"); } catch {}
    document.documentElement.classList.remove("intro-on");
    setStage("done");
  };

  const open = (withSound: boolean) => {
    if (stage !== "idle") return;
    try { localStorage.setItem(INTRO_KEY, "1"); } catch {}
    if (withSound) {
      const s = playScore(muted);
      if (s) {
        audio.current = s;
        setSoundOn(true);
        later(s.endsInMs, () => {
          if (audio.current === s) {
            s.ctx.close().catch(() => {});
            audio.current = null;
            setSoundOn(false);
          }
        });
      }
    }
    setStage("opening");
    later(1500, () => setStage("parting"));
    later(3300, () => setStage("fading"));
    later(4200, finish);
  };

  const skip = () => {
    timers.current.forEach(clearTimeout);
    finish();
  };

  const toggleMute = () => {
    const m = !muted;
    const a = audio.current;
    if (a) a.master.gain.setTargetAtTime(m ? 0 : 0.9, a.ctx.currentTime, 0.05);
    setMuted(m);
  };

  const opening = stage === "opening";
  const parted = stage === "parting" || stage === "fading";
  const idle = stage === "idle";

  return (
    <>
      {stage !== "done" && (
        <div
          className="intro"
          role="dialog"
          aria-label={`Màn mở đầu ${brand}`}
          style={{ opacity: stage === "fading" ? 0 : 1, pointerEvents: idle ? "auto" : "none" }}
        >
          <div className="intro-stage">
            <div aria-hidden="true" className="rays" style={{ opacity: opening ? 1 : parted ? 0.6 : 0.45 }} />
            <div aria-hidden="true" className="door door-l" style={{ transform: parted ? "translateX(-102%)" : "none" }}>
              <img src="/images/cophong/cong-tien-mon.webp" alt="" />
            </div>
            <div aria-hidden="true" className="door door-r" style={{ transform: parted ? "translateX(102%)" : "none" }}>
              <img src="/images/cophong/cong-tien-mon.webp" alt="" />
            </div>
            <div aria-hidden="true" className="seam" style={{ opacity: idle ? 1 : 0 }} />
            <div className="intro-center">
              <div
                className="intro-medal"
                style={{ transform: opening ? "scale(1.12)" : parted ? "scale(1.9)" : "scale(1)", opacity: parted ? 0 : 1 }}
              >
                <div aria-hidden="true" className="pulse" />
                <img src="/images/cophong/huy-hieu-de.webp" alt={`Huy hiệu dê vàng ${brand}`} width={400} height={400} />
              </div>
              <div className="intro-card" style={{ opacity: idle ? 1 : 0 }}>
                <span className="intro-brand">{brand}</span>
                <span className="intro-sub">Từ cổ tích đến hiện đại</span>
                <button type="button" className="gate-btn intro-enter" onClick={() => open(true)}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M9 18V5l12-2v13" />
                    <circle cx="6" cy="18" r="3" />
                    <circle cx="18" cy="16" r="3" />
                  </svg>
                  Mở cửa tiên môn
                </button>
                <button type="button" className="intro-skip" onClick={skip}>
                  Vào thẳng trang, không nhạc
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {soundOn && (
        <button type="button" className="mute" onClick={toggleMute} aria-label={muted ? "Bật tiếng" : "Tắt tiếng"}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M11 5 6 9H2v6h4l5 4V5Z" />
            <path d={muted ? "M22 9l-6 6M16 9l6 6" : "M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"} />
          </svg>
          {muted ? "Bật tiếng" : "Tắt tiếng"}
        </button>
      )}
    </>
  );
}
