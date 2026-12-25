import Link from 'next/link';
import { notFound } from 'next/navigation';
import Carousel from '@/components/Carousel';
import { Star } from '@/components/Symbols';
import data from '@/data/portfolio.json';

const slugs = Object.keys(data.projects);

export const dynamicParams = false;
export const generateStaticParams = () => slugs.map((slug) => ({ slug }));

export async function generateMetadata({ params }) {
    const { slug } = await params;
    return { title: `${data.projects[slug]?.title} — Tata Azkia Azzahra` };
}

const sectionHeading = 'font-display text-2xl leading-[1.2] font-bold text-azure sm:text-3xl';

// In copy, [[Slide Label|words]] links those words to the first slide with that label in the carousel.
function SlideLinks({ text, slides }) {
    return text.split(/(\[\[.+?\|.+?\]\])/).map((part, i) => {
        const match = part.match(/^\[\[(.+?)\|(.+?)\]\]$/);
        if (!match) return part;

        const index = slides.findIndex((slide) => slide.label === match[1]);
        return index === -1 ? match[2] : <a key={i} href="#showcase" data-carousel-goto={index} className="font-semibold text-primary hover:text-azure">{match[2]}</a>;
    });
}

export default async function Project({ params }) {
    const { slug } = await params;
    const project = data.projects[slug];
    if (!project) notFound();

    const position = slugs.indexOf(slug);
    const previousSlug = slugs[(position - 1 + slugs.length) % slugs.length];
    const nextSlug = slugs[(position + 1) % slugs.length];
    // "View Full Design System" opens this slide in the carousel.
    const designSlide = project.slides.findIndex((slide) => slide.label === 'Design System');

    return (
        <>
            {/* ───────────────────────── Title ───────────────────────── */}
            <section className="mx-auto max-w-[1080px] px-6 pt-12 lg:pt-16">
                <div data-reveal className="flex items-center gap-2 text-azure">
                    <Star className="size-[18px] shrink-0 fill-azure" />
                    <span className="text-sm leading-5 font-medium">Projects</span>
                </div>
                <h1 data-reveal className="mt-2 font-display text-4xl leading-[1.05] font-bold text-ink sm:text-6xl lg:text-[72px]">{project.title}</h1>

                <div className="mt-5 grid gap-6 lg:grid-cols-[minmax(0,1fr)_260px]">
                    <p data-reveal className="max-w-[480px] leading-6 text-ink">{project.intro ?? project.desc}</p>

                    {project.role && (
                        <dl data-reveal className="flex gap-6 sm:gap-10 lg:flex-col lg:gap-5">
                            <div>
                                <dt className="text-[13px] leading-4 font-bold text-[#a7a7a7]">ROLE</dt>
                                <dd className="mt-1 text-[15px] leading-[22px] font-medium text-primary">{project.role}</dd>
                            </div>
                            <div>
                                <dt className="text-[13px] leading-4 font-bold text-[#a7a7a7]">TYPE</dt>
                                <dd className="mt-1 text-[15px] leading-[22px] font-medium text-primary">{project.type}</dd>
                            </div>
                        </dl>
                    )}
                </div>
            </section>

            {/* ───────────────────────── Showcase ───────────────────────── */}
            <section id="showcase" className="mx-auto max-w-[1080px] px-6 pt-12 lg:pt-14">
                <h2 data-reveal className={sectionHeading}>Showcase</h2>
                <Carousel title={project.title} slides={project.slides} />
            </section>

            {/* ───────────────────────── Design system ───────────────────────── */}
            {project.designCards.length > 0 && (
                <section className="mx-auto max-w-[1080px] px-6 pt-12 lg:pt-14">
                    <h2 data-reveal className={sectionHeading}>Design System</h2>

                    <div className="mt-6 flex flex-col gap-6 md:flex-row">
                        {project.designCards.map((card) => (
                            <img key={card.image} data-reveal loading="lazy" src={`/${card.image}`} alt={`${project.title} design system: ${card.label}`}
                                 width={card.width} height={card.height}
                                 style={{ '--grow': card.grow }}
                                 className="h-auto w-full min-w-0 rounded-[24px] md:w-auto md:[flex:var(--grow)_1_0%]" />
                        ))}
                    </div>

                    {designSlide !== -1 && (
                        <div className="mt-4 flex justify-end">
                            <a href="#showcase" data-carousel-goto={designSlide}
                               className="inline-flex items-center gap-2 font-semibold text-primary hover:underline">
                                View Full Design System
                                <svg className="size-4 rotate-180" viewBox="0 0 28 28" fill="none" aria-hidden="true"><use href="#arrow-left" /></svg>
                            </a>
                        </div>
                    )}
                </section>
            )}

            {/* ───────────────────────── About the project ───────────────────────── */}
            {project.about && (
                <section className="mx-auto max-w-[1080px] px-6 pt-12 lg:pt-14">
                    <h2 data-reveal className={sectionHeading}>About the Project</h2>
                    <div className="mt-6 grid gap-x-8 gap-y-7 lg:grid-cols-2">
                        {project.about.map((item) => (
                            <div key={item.title} data-reveal>
                                <h3 className="leading-5 font-bold text-primary">{item.title}</h3>
                                <p className="mt-3 leading-6 text-ink"><SlideLinks text={item.text} slides={project.slides} /></p>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* ───────────────────────── Process ───────────────────────── */}
            {project.process && (
                <section className="mx-auto max-w-[1080px] px-6 pt-12 lg:pt-14">
                    <h2 data-reveal className={sectionHeading}>Process</h2>
                    <div className={`mt-6 grid gap-[18px] sm:grid-cols-2 ${project.process.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
                        {project.process.map((step) => (
                            <div key={step.no} data-reveal className="rounded-2xl bg-white p-6">
                                <p className="text-sm leading-4 font-bold text-azure-soft">{step.no}</p>
                                <h3 className="mt-2 text-sm leading-4 font-bold text-primary">{step.title}</h3>
                                <p className="mt-2.5 text-[13px] leading-5 text-ink">{step.text}</p>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* ───────────────────────── Dribbble shot ───────────────────────── */}
            {project.dribbble && (
                <aside data-reveal aria-label="Dribbble" className="mx-auto max-w-[1080px] px-6 pt-12 lg:pt-14">
                    <div className="relative flex flex-col gap-5 overflow-hidden rounded-[25px] bg-dribbble-pale p-6 sm:flex-row sm:items-center sm:justify-between lg:p-[38px]">
                        <svg className="pointer-events-none absolute -top-9 -right-20 size-[251px] text-dribbble-light/10 sm:right-[195px]" aria-hidden="true"><use href="#dribbble-filled" /></svg>
                        <div className="relative flex items-start gap-3 sm:items-center">
                            <span className="grid size-[52px] shrink-0 place-items-center rounded-[10px] bg-dribbble text-white">
                                <svg className="size-[30px]" aria-hidden="true"><use href="#dribbble" /></svg>
                            </span>
                            <div>
                                <h2 className="font-display text-2xl leading-none font-bold text-primary sm:text-[30px]">Want to Explore More?</h2>
                                <p className="mt-1.5 text-sm leading-5 text-ink sm:text-base sm:leading-5">Discover more details and design explorations of this project on Dribbble.</p>
                            </div>
                        </div>
                        <a href={project.dribbble} target="_blank" rel="noopener noreferrer"
                           className="relative inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-dribbble px-[22px] py-2 leading-[25px] font-bold text-white transition hover:brightness-95 sm:self-auto">
                            {/* The trailing space is its own flex item, so it adds a gap before the icon as in the Laravel page. */}
                            Explore on Dribbble<span className="sr-only"> (opens in a new tab)</span>{' '}
                            <svg className="size-[22px]" aria-hidden="true"><use href="#arrow-out" /></svg>
                        </a>
                    </div>
                </aside>
            )}

            {/* ───────────────────────── Previous and next project ───────────────────────── */}
            <nav data-reveal aria-label="More projects" className="mx-auto max-w-[1080px] px-6 pt-12 lg:pt-14">
                <div className="flex flex-col gap-5 rounded-[20px] bg-frost-300 p-6 sm:flex-row sm:items-center sm:justify-between lg:px-[30px] lg:py-[30px]">
                    <Link href={`/projects/${previousSlug}`} rel="prev" className="group flex items-center gap-3">
                        <span className="grid size-[42px] shrink-0 place-items-center rounded-full bg-white text-primary transition group-hover:scale-110">
                            <svg className="size-[22px]" viewBox="0 0 28 28" fill="none" aria-hidden="true"><use href="#arrow-left" /></svg>
                        </span>
                        <span>
                            <span className="block text-[13px] leading-4 font-semibold text-white">PREVIOUS PROJECT</span>
                            <span className="mt-1 block font-display text-xl leading-6 font-bold text-primary lg:text-2xl">{data.projects[previousSlug].title}</span>
                        </span>
                    </Link>
                    <Link href={`/projects/${nextSlug}`} rel="next" className="group flex flex-row-reverse items-center gap-3 text-right sm:ml-auto">
                        <span className="grid size-[42px] shrink-0 place-items-center rounded-full bg-white text-primary transition group-hover:scale-110">
                            <svg className="size-[22px] rotate-180" viewBox="0 0 28 28" fill="none" aria-hidden="true"><use href="#arrow-left" /></svg>
                        </span>
                        <span>
                            <span className="block text-[13px] leading-4 font-semibold text-white">NEXT PROJECT</span>
                            <span className="mt-1 block font-display text-xl leading-6 font-bold text-primary lg:text-2xl">{data.projects[nextSlug].title}</span>
                        </span>
                    </Link>
                </div>
            </nav>
            <div className="h-10 lg:h-16"></div>
        </>
    );
}
