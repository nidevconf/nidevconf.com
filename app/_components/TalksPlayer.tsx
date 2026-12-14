/* eslint-disable @next/next/no-img-element */
"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";
import type { Talk } from "../_data/talks2026";

const thumb = (id: string, size: "mq" | "hq") => `https://i.ytimg.com/vi/${id}/${size}default.jpg`;

/* The talks from a year on YouTube: a 16:9 stage with a scrolling list of talks beside
   it on a wide screen, under it on a narrow one. Until someone presses play the stage
   is only a still, so the homepage loads no YouTube player and gets no YouTube cookies;
   a press anywhere (the stage or a talk in the list) swaps in the nocookie embed and
   plays. Picking another talk swaps the embed's source. */
export default function TalksPlayer({ talks, playlist }: { talks: Talk[]; playlist: string }) {
  const [current, setCurrent] = useState(talks[0]);
  const [playing, setPlaying] = useState(false);
  const stage = useRef<HTMLDivElement>(null);

  function play(t: Talk) {
    setCurrent(t);
    setPlaying(true);
    // stacked, the stage is above the list: bring it back into view
    const el = stage.current;
    if (el && el.getBoundingClientRect().top < 0) {
      const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" });
    }
  }

  return (
    <div className="talks">
      <div className="talks-main">
        <div className="talks-stage" ref={stage}>
          {playing ? (
            <iframe
              key={current.videoId}
              src={`https://www.youtube-nocookie.com/embed/${current.videoId}?autoplay=1&rel=0`}
              title={`${current.title}, ${current.speaker}`}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              className="talks-poster"
              onClick={() => play(current)}
              aria-label={`Play ${current.title}, ${current.speaker}, ${current.duration}`}
            >
              <img src={thumb(current.videoId, "hq")} alt="" />
              <span className="teaser-play">
                <Play size={16} fill="currentColor" aria-hidden />
                Watch talk
                <span className="teaser-time">{current.duration}</span>
              </span>
            </button>
          )}
        </div>
        <div className="talks-now">
          <h3>{current.title}</h3>
          <p>
            {current.speaker}
            <span aria-hidden> · </span>
            <a href={`https://www.youtube.com/watch?v=${current.videoId}&list=${playlist}`}>
              Watch on YouTube
            </a>
          </p>
        </div>
      </div>

      <div className="talks-side">
        <ol className="talks-list" aria-label={`${talks.length} talks`}>
          {talks.map((t) => {
            const on = t.videoId === current.videoId;
            return (
              <li key={t.videoId}>
                <button
                  type="button"
                  className={`talks-item${on ? " is-current" : ""}`}
                  aria-current={on || undefined}
                  onClick={() => play(t)}
                >
                  <span className="talks-thumb">
                    <img src={thumb(t.videoId, "mq")} alt="" loading="lazy" />
                    <span className="talks-time">{t.duration}</span>
                  </span>
                  <span className="talks-meta">
                    <b>{t.title}</b>
                    <span>{t.speaker}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
