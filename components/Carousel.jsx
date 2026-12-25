'use client';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Star } from '@/components/Symbols';

const Slide = ({ slide, title, eager, ...props }) => (
    <div role="group" aria-roledescription="slide" {...props}
         className="relative flex w-full shrink-0 snap-start flex-col justify-center gap-4 p-5 pb-3 sm:p-6 sm:pb-3 lg:block lg:aspect-[1080/734] lg:p-0">
        <div className="inline-flex w-fit items-center gap-2 self-start rounded-full bg-azure px-5 py-2.5 text-white lg:absolute lg:top-[5.45%] lg:left-[3.7%]">
            <Star className="size-[18px] shrink-0 fill-white" />
            <span className="text-sm leading-5 font-medium">{slide.label}</span>
        </div>
        <img loading={eager ? 'eager' : 'lazy'} src={`/${slide.image}`} alt={`${title}: ${slide.label}`}
             width={slide.width} height={slide.height}
             style={{ '--x': `${slide.x}%`, '--y': `${slide.y}%`, '--w': `${slide.w}%` }}
             className="h-auto w-full lg:absolute lg:top-[var(--y)] lg:left-[var(--x)] lg:w-[var(--w)]" />
    </div>
);

// Slides swipe natively with scroll snapping; the buttons drive the same scroll position.
// From lg up, each slide keeps the Figma proportions and the controls sit over it.
// Any [data-carousel-goto] link on the page opens that slide.
export default function Carousel({ title, slides }) {
    const trackRef = useRef(null);
    const settling = useRef();
    const [current, setCurrent] = useState(0);
    const [copies, setCopies] = useState(false);
    const count = slides.length;

    // Positions count the copies at both ends: 1 is the first real slide.
    const position = () => trackRef.current.scrollLeft / trackRef.current.clientWidth;
    const scrollToPosition = (target, behavior) => trackRef.current.scrollTo({ left: target * trackRef.current.clientWidth, behavior });
    const behavior = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');

    // On a copy, jump to the real slide with the same picture. The jump can't be seen.
    const leaveCopy = () => {
        if (position() < 0.5) {
            scrollToPosition(position() + count, 'instant');
        } else if (position() > count + 0.5) {
            scrollToPosition(position() - count, 'instant');
        }
    };
    const step = (delta) => {
        leaveCopy();
        scrollToPosition(Math.round(position()) + delta, behavior());
    };
    const goTo = (index) => {
        leaveCopy();
        scrollToPosition(index + 1, behavior());
    };

    // A copy of the last slide sits before the first, and a copy of the first after the last, so arrows and swipes
    // keep moving the same way at both ends. Added after mount: without scripts the track must start on the first slide.
    useLayoutEffect(() => setCopies(true), []);
    useLayoutEffect(() => {
        if (copies) scrollToPosition(1, 'instant');
    }, [copies]);

    useEffect(() => {
        const onClick = (event) => {
            const link = event.target.closest('[data-carousel-goto]');
            if (link) goTo(Number(link.dataset.carouselGoto));
        };
        document.addEventListener('click', onClick);
        return () => {
            document.removeEventListener('click', onClick);
            clearTimeout(settling.current);
        };
    }, []);

    const onScroll = () => {
        setCurrent((((Math.round(position()) - 1) % count) + count) % count);

        clearTimeout(settling.current);
        settling.current = setTimeout(() => {
            if (Math.abs(position() - Math.round(position())) < 0.01) leaveCopy();
        }, 150);
    };

    return (
        <div data-reveal role="group" aria-roledescription="carousel" aria-label={`${title} showcase`}
             className="relative mt-6 overflow-hidden rounded-[36px] bg-frost-200">
            <div ref={trackRef} onScroll={copies ? onScroll : undefined} className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto">
                {copies && <Slide slide={slides[count - 1]} title={title} eager aria-hidden="true" inert />}
                {slides.map((slide, index) => (
                    <Slide key={index} slide={slide} title={title} eager={index === 0} aria-label={`${index + 1} of ${count}: ${slide.label}`} />
                ))}
                {copies && <Slide slide={slides[0]} title={title} eager aria-hidden="true" inert />}
            </div>

            <div className="flex items-center justify-between px-5 pb-5 sm:px-6 lg:contents">
                <button type="button" aria-label="Previous slide" onClick={() => step(-1)}
                        className="grid size-10 shrink-0 place-items-center rounded-full bg-frost-300 text-primary transition hover:bg-white lg:absolute lg:top-[51.5%] lg:left-[3.7%] lg:-translate-y-1/2">
                    <svg className="size-4" viewBox="0 0 10 16" fill="currentColor" aria-hidden="true"><use href="#chevron" /></svg>
                </button>

                <div className="flex items-center justify-center gap-1.5 lg:absolute lg:bottom-[5.5%] lg:left-1/2 lg:-translate-x-1/2">
                    {slides.map((slide, index) => (
                        <button key={index} type="button" aria-label={`Go to slide ${index + 1}: ${slide.label}`} onClick={() => goTo(index)}
                                aria-current={index === current ? 'true' : undefined}
                                className="relative h-[7px] w-[7px] rounded-full bg-azure-soft transition-all after:absolute after:-inset-x-[3px] after:-inset-y-4 aria-[current=true]:w-7 aria-[current=true]:bg-primary"></button>
                    ))}
                </div>

                <button type="button" aria-label="Next slide" onClick={() => step(1)}
                        className="grid size-10 shrink-0 place-items-center rounded-full bg-frost-300 text-primary transition hover:bg-white lg:absolute lg:top-[51.5%] lg:right-[3.7%] lg:-translate-y-1/2">
                    <svg className="size-4 rotate-180" viewBox="0 0 10 16" fill="currentColor" aria-hidden="true"><use href="#chevron" /></svg>
                </button>
            </div>
        </div>
    );
}
