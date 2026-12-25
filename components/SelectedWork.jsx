'use client';
import { useEffect, useRef, useState } from 'react';
import ShowcaseCard from '@/components/ShowcaseCard';
import { Star } from '@/components/Symbols';

const tabs = [['uiux', 'UI/UX Design'], ['showcase', 'App Showcase']];
const initialApps = 4;

// Two tabs: UI/UX case studies (children), and the store screenshots of shipped apps.
export default function SelectedWork({ showcase, children }) {
    const [selected, setSelected] = useState('uiux');
    const [expanded, setExpanded] = useState(false);
    const firstExtra = useRef(null);

    // The Load More button is gone, so keyboard focus moves to the first new card.
    useEffect(() => {
        if (expanded) firstExtra.current.focus();
    }, [expanded]);

    // Arrow keys move between tabs, as the tab pattern expects.
    const onKeyDown = (event, index) => {
        const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
        if (!step) return;
        const [next] = tabs[(index + step + tabs.length) % tabs.length];
        document.getElementById(`tab-${next}`).focus();
        setSelected(next);
    };

    return (
        <section id="projects" className="mx-auto max-w-[1080px] px-6 pt-20 pb-10">
            <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-5">
                <div>
                    <div data-reveal className="inline-flex w-fit items-center gap-2 rounded-full bg-azure px-5 py-2.5">
                        <Star className="size-[18px] shrink-0 fill-white" />
                        <span className="text-sm leading-5 font-medium text-white">Projects</span>
                    </div>
                    <h2 data-reveal className="mt-5 font-display text-4xl leading-[1.1] font-bold text-black sm:text-5xl lg:text-[56px] lg:leading-[1.05]">Selected Work</h2>
                </div>

                <div data-reveal role="tablist" aria-label="Project type" className="flex rounded-full bg-white p-1.5">
                    {tabs.map(([tab, label], index) => (
                        <button key={tab} type="button" role="tab" id={`tab-${tab}`} aria-controls={`panel-${tab}`} aria-selected={tab === selected} tabIndex={tab === selected ? 0 : -1}
                                onClick={() => setSelected(tab)} onKeyDown={(event) => onKeyDown(event, index)}
                                className="rounded-full px-4 py-2.5 text-[15px] leading-6 font-medium text-black transition hover:bg-frost-50 aria-selected:bg-azure aria-selected:font-bold aria-selected:text-white sm:px-5 sm:text-base">{label}</button>
                    ))}
                </div>
            </div>

            <div id="panel-uiux" role="tabpanel" aria-labelledby="tab-uiux" className="mt-6" hidden={selected !== 'uiux'}>
                {children}
            </div>

            <div id="panel-showcase" role="tabpanel" aria-labelledby="tab-showcase" className="mt-6" hidden={selected !== 'showcase'}>
                <div className="grid gap-6">
                    {Object.entries(showcase).map(([slug, app], index) => (
                        <ShowcaseCard key={slug} slug={slug} app={app}
                                      ref={index === initialApps ? firstExtra : undefined}
                                      hidden={index >= initialApps && !expanded}
                                      tabIndex={index >= initialApps ? -1 : undefined} />
                    ))}
                </div>

                {Object.keys(showcase).length > initialApps && !expanded && (
                    <button type="button" onClick={() => setExpanded(true)} className="mx-auto mt-10 flex items-center gap-2 text-base leading-6 font-semibold text-primary sm:text-xl sm:leading-7 transition hover:text-azure">
                        Load More
                        <svg className="h-3.5 w-2.5 -rotate-90" viewBox="0 0 10 16" aria-hidden="true"><use href="#chevron" /></svg>
                    </button>
                )}
            </div>
        </section>
    );
}
