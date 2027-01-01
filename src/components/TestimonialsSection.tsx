import { useEffect, useRef, useState } from 'react';
import { MOSTRAR_DEPOIMENTOS, TESTIMONIAL_IMAGES } from '../config/salesConfig';

export function TestimonialsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dragStateRef = useRef<{
    isDown: boolean;
    startX: number;
    startScrollLeft: number;
  }>({ isDown: false, startX: 0, startScrollLeft: 0 });

  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let rafId = 0;
    const updateActive = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const trackRect = track.getBoundingClientRect();
        let closestIndex = 0;
        let closestDistance = Number.POSITIVE_INFINITY;

        cardRefs.current.forEach((card, index) => {
          if (!card) return;
          const rect = card.getBoundingClientRect();
          const distance = Math.abs(rect.left - trackRect.left);
          if (distance < closestDistance) {
            closestDistance = distance;
            closestIndex = index;
          }
        });

        setActiveIndex(closestIndex);
      });
    };

    track.addEventListener('scroll', updateActive, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      track.removeEventListener('scroll', updateActive);
    };
  }, []);

  if (!MOSTRAR_DEPOIMENTOS) {
    return null;
  }

  const handleMouseDown = (event: React.MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track) return;
    dragStateRef.current = {
      isDown: true,
      startX: event.pageX - track.offsetLeft,
      startScrollLeft: track.scrollLeft,
    };
    setIsDragging(true);
  };

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track || !dragStateRef.current.isDown) return;
    event.preventDefault();
    const x = event.pageX - track.offsetLeft;
    const walk = (x - dragStateRef.current.startX) * 1.15;
    track.scrollLeft = dragStateRef.current.startScrollLeft - walk;
  };

  const stopDragging = () => {
    if (!dragStateRef.current.isDown) return;
    dragStateRef.current.isDown = false;
    setIsDragging(false);
  };

  const scrollToSlide = (index: number) => {
    const track = trackRef.current;
    const card = cardRefs.current[index];
    if (!track || !card) return;
    track.scrollTo({
      left: card.offsetLeft,
      behavior: 'smooth',
    });
    setActiveIndex(index);
  };

  return (
    <section
      id="depoimentos"
      className="w-full overflow-x-clip bg-canvas py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
          <h2 className="font-heading-accent text-[clamp(1.95rem,4.4vw,3rem)] font-extrabold leading-[1.15] tracking-[-0.025em] text-petrol-900 [text-wrap:balance]">
            Depoimentos de quem já ouviu
            <br className="hidden sm:inline" /> o choro atrás da{'\u00A0'}porta
          </h2>
        </div>

        <div
          ref={trackRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDragging}
          onMouseLeave={stopDragging}
          role="region"
          aria-roledescription="carrossel"
          aria-label="Depoimentos"
          className={`relative mt-8 flex gap-4 overflow-x-auto overscroll-x-contain pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
            isDragging
              ? 'cursor-grabbing select-none snap-none'
              : 'cursor-grab snap-x snap-mandatory scroll-smooth'
          }`}
        >
          {TESTIMONIAL_IMAGES.map((src, index) => (
            <div
              key={src}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              className="w-[82%] shrink-0 snap-start sm:w-[58%] md:w-[46%] lg:w-[calc((100%-2rem)/3)]"
            >
              <div className="overflow-hidden rounded-2xl border border-hairline bg-[#0b141a] shadow-sm">
                <img
                  src={src}
                  alt={`Depoimento ${index + 1}`}
                  loading="lazy"
                  draggable={false}
                  referrerPolicy="no-referrer"
                  className="block h-auto w-full select-none object-contain"
                />
              </div>
            </div>
          ))}
        </div>

        <div
          className="mt-6 flex items-center justify-center gap-2"
          aria-label="Posição no carrossel de depoimentos"
        >
          {TESTIMONIAL_IMAGES.map((src, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={src}
                type="button"
                aria-label={`Ir para depoimento ${index + 1}`}
                aria-current={isActive ? 'true' : undefined}
                onClick={() => scrollToSlide(index)}
                className={`h-2.5 rounded-full transition-all duration-200 ${
                  isActive
                    ? 'w-7 bg-petrol-900'
                    : 'w-2.5 bg-petrol-900/25 hover:bg-petrol-900/45'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
