"use client";

import React, { useEffect, useRef, useState } from "react";
import { Play, Pause, Volume2, VolumeX, RotateCcw, Subtitles } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { EhsaasLogo } from "./EhsaasLogo";

const CAPTION_CUES = [
  {
    start: 0,
    end: 4,
    en: "Welcome to Ehsaas — Pakistan's unified citizen relief platform.",
    ur: "احساس میں خوش آمدید — پاکستان کا متحد عوامی ریلیف پلیٹ فارم۔",
  },
  {
    start: 4,
    end: 8,
    en: "Choose your need: student loans, fee waivers, healthcare, ration, or housing.",
    ur: "اپنی ضرورت منتخب کریں: طلبہ قرضہ، فیس معافی، علاج، راشن یا گھر۔",
  },
  {
    start: 8,
    end: 12,
    en: "Compare verified Government schemes and trusted Pakistani NGOs side by side.",
    ur: "مستند سرکاری اسکیموں اور تصدیق شدہ این جی اوز کا ایک ساتھ موازنہ کریں۔",
  },
  {
    start: 12,
    end: 16.5,
    en: "Apply safely in English or Urdu — 100% free and AES-256 encrypted.",
    ur: "انگریزی یا اردو میں محفوظ اور بالکل مفت درخواست دیں — AES-256 محفوظ۔",
  },
];

export function HeroVideoPlayer() {
  const { locale, t } = useLocale();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [showCaptions, setShowCaptions] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(16);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    // Respect browser autoplay policy (muted autoplay with instant unmute control)
    vid.muted = true;
    const playPromise = vid.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        setIsPlaying(false);
      });
    }
  }, []);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      void vid.play();
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
    if (!vid.muted && vid.paused) {
      void vid.play();
      setIsPlaying(true);
    }
  };

  const handleReplay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.currentTime = 0;
    void vid.play();
    setIsPlaying(true);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const vid = videoRef.current;
    if (!vid) return;
    const nextTime = Number(e.target.value);
    vid.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const activeCue = CAPTION_CUES.find((c) => currentTime >= c.start && currentTime < c.end);
  const formattedTime = `0:${String(Math.min(16, Math.floor(currentTime))).padStart(2, "0")} / 0:16`;

  return (
    <div className="relative overflow-hidden rounded-3xl border border-[var(--ehsaas-emerald)]/25 bg-[#061c15] shadow-2xl shadow-emerald-950/20">
      {/* Header strip */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#08241b] px-4 py-2.5 text-xs text-stone-100">
        <div className="flex items-center gap-2 font-semibold text-amber-300">
          <EhsaasLogo size="sm" />
          <span>{t.hero.videoBadge}</span>
        </div>
        <span className="ltr-token rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-stone-200">
          {formattedTime}
        </span>
      </div>

      {/* 16:9 Video Canvas */}
      <div className="relative aspect-video w-full bg-[#061c15]">
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          src="/media/ehsaas-intro-16s.mp4"
          poster="/media/ehsaas-poster.jpg"
          playsInline
          muted={isMuted}
          loop
          preload="metadata"
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => {
            if (e.currentTarget.duration && Number.isFinite(e.currentTarget.duration)) {
              setDuration(e.currentTarget.duration);
            }
          }}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          aria-label={t.hero.videoTitle}
        >
          <track
            kind="captions"
            src="/media/ehsaas-en.vtt"
            srcLang="en"
            label="English"
          />
          <track
            kind="captions"
            src="/media/ehsaas-ur.vtt"
            srcLang="ur"
            label="اردو"
          />
        </video>

        {/* Crisp Custom Bilingual Caption Overlay (renders authentic Urdu Nastaliq/Naskh cleanly) */}
        {showCaptions && activeCue && (
          <div className="pointer-events-none absolute inset-x-3 bottom-3 flex justify-center sm:inset-x-5 sm:bottom-4">
            <div className="max-w-full rounded-xl border border-amber-300/30 bg-[#04140f]/88 px-3.5 py-2 text-center text-xs font-medium text-stone-50 shadow-lg backdrop-blur-md sm:text-sm">
              {locale === "ur" ? activeCue.ur : activeCue.en}
            </div>
          </div>
        )}

        {/* Center Play Overlay when Paused */}
        {!isPlaying && (
          <button
            type="button"
            onClick={togglePlay}
            aria-label={t.hero.videoPlay}
            className="absolute inset-0 flex items-center justify-center bg-black/30 transition hover:bg-black/40"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-amber-400 text-emerald-950 shadow-xl transition hover:scale-105">
              <Play className="ms-1 h-7 w-7 fill-current" />
            </span>
          </button>
        )}
      </div>

      {/* Accessible Interactive Control Bar */}
      <div className="flex flex-col gap-2 bg-[#08241b] px-4 py-3 text-stone-100">
        <div className="flex items-center gap-3">
          <input
            type="range"
            min={0}
            max={duration || 16}
            step={0.1}
            value={currentTime}
            onChange={handleSeek}
            aria-label="Video timeline"
            className="h-1.5 w-full cursor-pointer accent-amber-400"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? t.hero.videoPause : t.hero.videoPlay}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-2.5 py-1.5 text-xs font-semibold text-white transition hover:bg-white/20"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">
                {isPlaying ? t.hero.videoPause : t.hero.videoPlay}
              </span>
            </button>

            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? t.hero.videoUnmute : t.hero.videoMute}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                isMuted
                  ? "bg-amber-400 text-emerald-950 hover:bg-amber-300"
                  : "bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
              <span>{isMuted ? t.hero.videoUnmute : t.hero.videoMute}</span>
            </button>

            <button
              type="button"
              onClick={handleReplay}
              aria-label={t.hero.videoReplay}
              className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1.5 text-xs font-semibold text-stone-200 transition hover:bg-white/20"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowCaptions((v) => !v)}
            aria-pressed={showCaptions}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
              showCaptions
                ? "border-amber-400/60 bg-amber-400/20 text-amber-200"
                : "border-white/15 bg-white/5 text-stone-300 hover:bg-white/10"
            }`}
          >
            <Subtitles className="h-3.5 w-3.5" />
            <span>
              {t.hero.videoCaptions}: {locale === "ur" ? "اردو" : "EN"}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
