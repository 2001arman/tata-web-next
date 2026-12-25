'use client';
import { useEffect, useRef, useState } from 'react';

// Screenshots scroll sideways; the arrows move them by most of a view, and show only when they overflow.
export default function ShowcaseCard({ slug, app, ref, ...props }) {
    const track = useRef(null);
    const [nav, setNav] = useState({ overflow: true, atStart: true, atEnd: false });

    const update = () => {
        const { scrollWidth, clientWidth, scrollLeft } = track.current;
        const max = scrollWidth - clientWidth;
        setNav({ overflow: max > 1, atStart: scrollLeft <= 1, atEnd: scrollLeft >= max - 1 });
    };

    // Also fires when a hidden tab or card becomes visible.
    useEffect(() => {
        const observer = new ResizeObserver(update);
        observer.observe(track.current);
        return () => observer.disconnect();
    }, []);

    const scroll = (direction) => track.current.scrollBy({ left: direction * track.current.clientWidth * 0.8, behavior: 'smooth' });
    const chip = app.card === 'bg-white' ? 'bg-frost-50' : 'bg-white';

    return (
        <article ref={ref} data-reveal {...props}
                 className={`rounded-[28px] px-5 pt-6 pb-5 sm:rounded-[45px] sm:px-[30px] sm:pt-[30px] sm:pb-[29px] ${app.card}`}>
            <h3 className="font-display text-2xl leading-none font-bold text-black sm:text-[38px]">
                {app.url
                    ? <a href={app.url} target="_blank" rel="noopener noreferrer">{app.title}<span className="sr-only"> (opens in a new tab)</span></a>
                    : app.title}
            </h3>
            <div className="mt-1.5 flex flex-wrap gap-2 text-[10px] leading-3 font-medium text-azure">
                <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 ${chip}`}>
                    <svg className="size-2.5" aria-hidden="true"><use href={app.store.startsWith('App Store') ? '#apple' : '#google-play'} /></svg>{app.store}
                </span>
                <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 ${chip}`}>
                    <svg className="size-2.5" aria-hidden="true"><use href="#layers" /></svg>{`${app.slides} slides`}
                </span>
            </div>
            <div ref={track} onScroll={update} className="no-scrollbar -mx-5 mt-3 flex snap-x snap-mandatory scroll-px-5 justify-center-safe gap-4 overflow-x-auto px-5 sm:-mx-[30px] sm:scroll-px-[30px] sm:gap-5 sm:px-[30px]">
                {Array.from({ length: app.slides }, (_, i) => (
                    <img key={i} loading="lazy" src={`/assets/showcase/${slug}/slide-${String(i + 1).padStart(2, '0')}.webp`} alt={`${app.title} store screenshot ${i + 1} of ${app.slides}`}
                         width={app.width} height="600" className="h-60 w-auto shrink-0 snap-start rounded-lg sm:h-[300px]" />
                ))}
            </div>
            <div className={`mt-[18px] flex justify-center gap-3 ${nav.overflow ? '' : 'invisible'}`}>
                {[['Previous', -1, nav.atStart], ['Next', 1, nav.atEnd]].map(([label, direction, disabled]) => (
                    <button key={label} type="button" aria-label={`${label} ${app.title} screenshots`} disabled={disabled} onClick={() => scroll(direction)}
                            className="grid size-10 place-items-center rounded-full bg-frost-300 text-primary transition hover:bg-azure-soft hover:text-white disabled:bg-surface disabled:text-white">
                        <svg className={`h-3.5 w-2.5 ${direction === 1 ? 'rotate-180' : ''}`} viewBox="0 0 10 16" aria-hidden="true"><use href="#chevron" /></svg>
                    </button>
                ))}
            </div>
        </article>
    );
}
