"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

interface Slide {
  id: number;
  titleKey: string;
  subtitleKey: string;
  categoryKey: string;
  image: string;
  hideOverlay?: boolean;
}

const slides: Slide[] = [
  {
    id: 46,
    titleKey: "slide46.title",
    subtitleKey: "slide46.subtitle",
    categoryKey: "slide46.category",
    image: "/images/講座海報1104.png",
    hideOverlay: true,
  },
  {
    id: 45,
    titleKey: "slide45.title",
    subtitleKey: "slide45.subtitle",
    categoryKey: "slide45.category",
    image: "/images/黑白清道夫幻燈片.jpg",
  },
  {
    id: 44,
    titleKey: "slide44.title",
    subtitleKey: "slide44.subtitle",
    categoryKey: "slide44.category",
    image: "/images/接招吧！製作人幻燈片.jpg",
  },
  {
    id: 43,
    titleKey: "slide43.title",
    subtitleKey: "slide43.subtitle",
    categoryKey: "slide43.category",
    image: "/images/來！金來號幻燈片.webp",
  },
  {
    id: 41,
    titleKey: "slide41.title",
    subtitleKey: "slide41.subtitle",
    categoryKey: "slide41.category",
    image: "/images/欠婚幻燈片.jpg",
  },
  {
    id: 42,
    titleKey: "slide42.title",
    subtitleKey: "slide42.subtitle",
    categoryKey: "slide42.category",
    image: "/images/失樂園幻燈片.jpg",
  },
  {
    id: 39,
    titleKey: "slide39.title",
    subtitleKey: "slide39.subtitle",
    categoryKey: "slide39.category",
    image: "/images/乩身幻燈片.jpeg",
  },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [textVisible, setTextVisible] = useState(true);
  const [isLocked, setIsLocked] = useState(false);
  const { t, lang } = useLanguage();

  const goTo = useCallback(
    (index: number) => {
      if (isLocked) return;
      setIsLocked(true);
      // 先立即隱藏文字（無動畫）
      setTextVisible(false);
      // 切換背景圖片
      setCurrent(index);
      // 等背景切換完成後，文字浮上來
      setTimeout(() => {
        setTextVisible(true);
        setTimeout(() => setIsLocked(false), 700);
      }, 600);
    },
    [isLocked]
  );

  const currentSlide = slides[current];
  const showOverlay = !currentSlide.hideOverlay;

  return (
    <section id="hero" className="relative w-full h-screen overflow-hidden bg-dark-900">
      {/* Slide Backgrounds */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
            index === current
              ? "opacity-100 scale-100"
              : "opacity-0 scale-105"
          }`}
        >
          <Image
            src={slide.image}
            alt={t(slide.titleKey)}
            fill
            className={
              slide.hideOverlay
                ? "object-contain object-center bg-dark-900"
                : "object-cover object-top"
            }
            priority={index === 0}
            sizes="100vw"
          />
          {!slide.hideOverlay && (
            <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/20 to-transparent" />
          )}
        </div>
      ))}

      {/* Content */}
      {showOverlay && (
        <div className="relative h-full flex items-end pb-24 sm:pb-32 md:pb-40 section-padding">
          <div
            className={`max-w-4xl ${
              textVisible
                ? "opacity-100 translate-y-0 transition-all duration-700 ease-out"
                : "opacity-0 translate-y-8"
            }`}
          >
            <span className="text-white/60 text-[10px] sm:text-xs md:text-sm font-bold uppercase tracking-[0.3em] mb-1 block">
              {t("hero.production")}
            </span>
            <span className="text-accent text-[10px] sm:text-xs md:text-sm font-bold uppercase tracking-[0.3em] mb-3 sm:mb-4 block">
              {t(currentSlide.categoryKey)}
            </span>
            <h1 className={`font-black leading-[0.95] tracking-tight mb-2 ${
              lang === "en"
                ? "text-2xl sm:text-3xl md:text-5xl lg:text-6xl"
                : "text-3xl sm:text-4xl md:text-7xl lg:text-8xl"
            }`}>
              {t(currentSlide.subtitleKey)}
            </h1>
            <h1 className={`font-black leading-[0.95] tracking-tight text-accent ${
              lang === "en"
                ? "text-2xl sm:text-3xl md:text-5xl lg:text-6xl"
                : "text-3xl sm:text-4xl md:text-7xl lg:text-8xl"
            }`}>
              {t(currentSlide.titleKey)}
            </h1>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-6 sm:mt-8">
              <Link href="/latest" className="btn-primary text-center">
                {t("hero.learnMore")}
              </Link>
              <a href="mailto:ecn2studio@gmail.com" className="btn-outline text-center">
                {t("hero.contactUs")}
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Slide Indicators */}
      <div className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-2 sm:gap-3 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goTo(index)}
            className={`transition-all duration-500 rounded-full ${
              index === current
                ? "w-8 sm:w-10 h-1.5 sm:h-2 bg-accent"
                : "w-1.5 sm:w-2 h-1.5 sm:h-2 bg-white/30 hover:bg-white/60"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Slide Counter */}
      <div className="absolute bottom-6 sm:bottom-10 right-6 sm:right-8 md:right-20 text-white/60 font-mono z-10">
        <span className="text-accent font-bold text-lg sm:text-2xl">
          {String(current + 1).padStart(2, "0")}
        </span>
        <span className="mx-1 sm:mx-2">/</span>
        <span className="text-sm sm:text-base">{String(slides.length).padStart(2, "0")}</span>
      </div>
    </section>
  );
}
