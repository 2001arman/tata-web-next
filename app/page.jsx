import { Fragment } from 'react';
import { ProjectCard, ProjectCardLarge } from '@/components/ProjectCard';
import SelectedWork from '@/components/SelectedWork';
import { Star } from '@/components/Symbols';
import data from '@/data/portfolio.json';

export const metadata = { title: 'Tata Azkia Azzahra — UI/UX Designer' };

const projects = Object.entries(data.projects);

const skillBand = ['UI Design', 'UX Research', 'Wireframing', 'Prototyping', 'Vector Illustration', 'Graphic Design', 'Figma'];
const statement = 'i design simple, intuitive, and human-centered interfaces that make digital experiences feel clear, comfortable, and meaningful for users.';

const experience = [
    {
        date: 'December 2025 - Present',
        role: 'UI/UX Designer',
        company: 'PT Arta Teknologi Comunindo (Beacon Engineering)',
        desc: 'Designing web and mobile interfaces for IoT telemetry platforms, translating complex sensor data into clear, usable experiences. Created 50+ custom icons and 10+ technical illustrations, while building a design system that reduced design-to-development handoff time by approximately 30%.',
    },
    {
        date: 'December 2025 - Present',
        role: 'Co-Founder & UI/UX Designer',
        company: 'ArtaCode',
        desc: 'Leading end-to-end product design for Notery, a shared note-taking app for couples. Designed core features, user journeys, and a scalable design system, helping shape a product that has reached 2,000+ downloads and hundreds of daily active users.',
    },
    {
        date: 'Nov 2024 - Dec 2025',
        role: 'Mobile UI/UX Designer',
        company: 'Upwork',
        desc: 'Designed mobile app experiences across 10+ client projects, from user flows and wireframes to high-fidelity prototypes. Simplified navigation and reduced interaction steps by up to 25%, maintaining 95%+ client satisfaction through iterative design and collaboration.',
    },
];

const designProcess = [
    { no: '01', title: 'Discover', desc: 'Understand user needs and product requirements.' },
    { no: '02', title: 'Define', desc: 'Identify problems, user journeys, and priorities.' },
    { no: '03', title: 'Design', desc: 'Create wireframes, interfaces, and prototypes.' },
    { no: '04', title: 'Deliver', desc: 'Refine designs and prepare developer handoff.' },
];

// Scattered skill cloud. Positions are the pill centres on the 1080px grid.
const skillCloud = [
    { label: 'UI Design', icon: 'bg-bright-500', place: 'left-[14.44%] top-[30px] rotate-[5deg]' },
    { label: 'UX Design', icon: 'bg-bright-600', place: 'left-[86.30%] top-[29px] rotate-[-5deg]' },
    { label: 'Mobile Design', icon: 'bg-bright-300', place: 'left-[12.08%] top-[133px] rotate-[2deg]' },
    { label: 'Website Design', icon: 'bg-bright-500', place: 'left-[89.03%] top-[133px] rotate-[-2deg]' },
    { label: 'User Flow', icon: 'bg-primary-dark', place: 'left-[14.40%] top-[237px] rotate-[-2deg]' },
    { label: 'Wireframe', icon: 'bg-bright-200', place: 'left-[86.57%] top-[237px] rotate-[2deg]' },
    { label: 'Design Systems', icon: 'bg-bright-600', place: 'left-[11.25%] top-[340px] rotate-[-5deg]' },
    { label: 'Prototyping', icon: 'bg-primary-dark', place: 'left-[87.08%] top-[340px] rotate-[5deg]' },
];

const infoCards = [
    { title: 'Certification', lead: 'Complete Web & Mobile Designer: UI/UX, Figma, +more', lines: ['Udemy', 'November 2025'] },
    { title: 'Education', lead: 'Bachelor of Education', lines: ['Yogyakarta State University', 'Sept 2021 - July 2025', 'GPA 3.85 / 4.00'] },
    { title: 'Softskills', lead: null, lines: ['Communication, empathy, collaboration, creativity, problem-solving, critical thinking, attention to detail, time management, and adaptability.'] },
    { title: 'Organization', lead: 'Staff & Secretary of the Development and Empowerment Division', lines: ['Geography Education Student Association', 'Feb 2022 - Jan 2023'] },
];

// The words fade in one after another (.reveal-word in globals.css).
function Statement() {
    return statement.split(' ').map((word, index) => (
        <Fragment key={index}><span className="reveal-word" style={{ '--word': index }}>{word}</span> </Fragment>
    ));
}

export default function Home() {
    return (
        <>
            {/* First screen: the hero and skills band fill the viewport below the 70px header, so the band always
                 ends at the bottom of the screen. The photo takes whatever height the text leaves. */}
            <div className="flex min-h-[calc(100svh-70px)] flex-col">
            {/* ───────────────────────── Hero ───────────────────────── */}
            {/* The photo extends past its box; clip at the viewport edge so narrow widths don't scroll sideways. */}
            <div className="flex flex-1 flex-col overflow-x-clip"><section className="mx-auto flex w-full max-w-[1080px] flex-1 flex-col px-6 pt-4 pb-5 short:pt-2 short:pb-3 lg:py-6">
                <div className="flex flex-1 flex-col-reverse items-center gap-5 short:gap-2.5 sm:gap-8 lg:flex-row lg:justify-between lg:gap-0 wide-short:flex-row wide-short:gap-6">
                    <div data-reveal className="flex max-w-[480px] flex-col gap-5 text-center short:gap-3 sm:gap-8 lg:gap-10 lg:text-left wide-short:shrink-0 wide-short:text-left lg-short:gap-5">
                        <div className="flex flex-col gap-2.5 short:gap-1">
                            <p className="font-display text-xl leading-7 font-bold text-primary short:text-base short:leading-5 lg:text-2xl">Hi there!👋🏻</p>
                            <h1 className="font-display text-4xl leading-[1.1] font-bold text-ink short:text-[28px] sm:text-5xl lg:text-[56px] lg:leading-[1.05] lg-short:text-5xl">I’m Tata Azkia Azzahra,</h1>
                            <p className="font-display text-[26px] leading-[1.2] font-bold text-primary short:text-xl sm:text-[32px] lg:text-[40px] lg:leading-[1.2] lg-short:text-[32px]">a UI/UX Designer</p>
                            <p className="mt-1 leading-6 font-medium text-ink short:text-sm short:leading-5 sm:leading-7">
                                A passionate UI/UX Designer who transforms ideas into intuitive,
                                human-centered, and visually engaging experiences.
                            </p>
                        </div>

                        <div className="flex flex-col gap-5 short:gap-2.5">
                            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm leading-6 font-medium text-ink short:gap-x-2 short:gap-y-0 short:text-[11px] short:leading-5 lg:justify-start lg:text-base wide-short:justify-start">
                                <span>💡 Curious Mind</span>
                                <span>🎨 Design Thinker</span>
                                <span>🌏 Problem Solver</span>
                            </div>

                            <div className="flex flex-wrap justify-center gap-3 short:gap-2 sm:gap-4 lg:justify-start wide-short:justify-start">
                                <a href={data.email}
                                   className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-3 text-sm leading-6 font-bold text-white transition hover:bg-primary-dark short:px-3 min-[360px]:short:px-3.5 short:py-2 short:text-[13px] sm:px-8 sm:py-4 sm:text-base lg-short:py-3">
                                    Contact Me!
                                </a>
                                <a href={data.resume} target="_blank" rel="noopener noreferrer"
                                   className="inline-flex items-center justify-center rounded-full border border-frost-300 bg-white px-5 py-3 text-sm leading-6 font-bold text-primary transition hover:bg-frost-50 short:px-3 min-[360px]:short:px-3.5 short:py-2 short:text-[13px] sm:px-8 sm:py-4 sm:text-base lg-short:py-3">
                                    Download Resume
                                </a>
                            </div>
                        </div>
                    </div>

                    <div data-reveal className="relative min-h-[140px] w-full flex-1 short:min-h-[96px] wide-short:self-stretch lg:aspect-[482/648] lg:h-[min(538px,calc(100svh-166px))] lg:w-auto lg:flex-none lg:shrink-0">
                        <div className="absolute inset-y-0 left-1/2 my-auto aspect-[482/648] h-full max-h-[376px] -translate-x-1/2 sm:max-h-[457px] lg:max-h-none">
                            <img src="/assets/hero-photo.webp" alt="Tata Azkia Azzahra"
                                 width="553" height="601"
                                 className="absolute top-[3.7%] left-[-5.187%] w-[114.73%] max-w-none" />
                            <Star className="absolute top-[27.78%] left-[86.1%] w-[15.35%] fill-primary" />
                            <Star className="absolute top-[79.17%] left-[6.02%] w-[15.14%] fill-ink" />
                        </div>
                    </div>
                </div>
            </section></div>

            {/* ───────────────────────── Skills band ───────────────────────── */}
            {/* Twenty identical copies: the keyframe shifts the track by exactly one copy (-5%), so the loop is
                 seamless, and the others keep the band full on very wide screens even with a short skill list.
                 With reduced motion it falls back to a single row that can be swiped. */}
            <section className="shrink-0 overflow-hidden bg-primary motion-reduce:no-scrollbar motion-reduce:overflow-x-auto" aria-label="Areas of practice">
                <div className="flex h-12 w-max animate-marquee items-center text-white hover:[animation-play-state:paused] motion-reduce:mx-auto motion-reduce:animate-none motion-reduce:px-6">
                    {Array.from({ length: 20 }, (_, copy) => (
                        <div key={copy} className={`flex shrink-0 items-center gap-[18px] pr-[18px] motion-reduce:pr-0 ${copy > 0 ? 'motion-reduce:hidden' : ''}`} aria-hidden={copy > 0 ? 'true' : undefined}>
                            {skillBand.map((skill, index) => (
                                <Fragment key={skill}>
                                    <span className="font-display text-lg leading-[1.2] font-bold whitespace-nowrap">{skill}</span>
                                    <Star className={`size-[18px] shrink-0 fill-white ${index === skillBand.length - 1 ? 'motion-reduce:hidden' : ''}`} />
                                </Fragment>
                            ))}
                        </div>
                    ))}
                </div>
            </section>
            </div>

            {/* ───────────────────────── Selected work ───────────────────────── */}
            {/* The first two and the last two projects are the large cards; the grid shows the rest. */}
            <SelectedWork showcase={data.showcase}>
                <div className="grid gap-6 sm:grid-cols-2">
                    {projects.slice(0, 2).map(([slug, project]) => <ProjectCardLarge key={slug} slug={slug} project={project} />)}
                </div>

                <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {projects.slice(2, -2).map(([slug, project]) => <ProjectCard key={slug} slug={slug} project={project} />)}
                </div>

                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                    {projects.slice(-2).map(([slug, project]) => <ProjectCardLarge key={slug} slug={slug} project={project} />)}
                </div>
            </SelectedWork>

            {/* ───────────────────────── Work experience ───────────────────────── */}
            <section id="work" className="mx-auto max-w-[1080px] px-6 py-10">
                <div data-reveal className="inline-flex items-center gap-2 rounded-full bg-azure-soft px-5 py-2.5">
                    <Star className="size-[18px] shrink-0 fill-white" />
                    <span className="text-sm leading-5 font-medium text-white">Work Experience</span>
                </div>
                <h2 data-reveal className="mt-5 max-w-[600px] font-display text-4xl leading-[1.1] font-bold text-black sm:text-5xl lg:text-[56px] lg:leading-[1.05]">Designing across different challenges</h2>

                <div className="mt-10 flex flex-col gap-10 lg:gap-12">
                    {experience.map((job) => (
                        <div key={job.company} data-reveal className="grid gap-2 lg:grid-cols-[220px_1fr] lg:gap-x-6 lg:gap-y-0">
                            <p className="leading-6 font-bold text-black lg:text-right">{job.date}</p>
                            <div className="max-w-[640px]">
                                <h3 className="text-xl leading-[30px] font-bold text-black">{job.role}</h3>
                                <p className="leading-6 font-semibold text-primary">{job.company}</p>
                                <p className="mt-6 leading-6 text-black lg:text-justify">{job.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ───────────────────────── Design process ───────────────────────── */}
            <section className="mx-auto max-w-[1080px] px-6 py-10">
                <div data-reveal className="rounded-[36px] bg-azure px-6 py-8 lg:px-[30px] lg:py-[30px]">
                    <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                        <div>
                            <div className="inline-flex items-center gap-2 rounded-full bg-frost-200 px-4 py-2">
                                <Star className="size-[18px] shrink-0 fill-azure" />
                                <span className="text-sm leading-5 font-medium text-azure">Design Process</span>
                            </div>
                            <h2 className="mt-4 max-w-[460px] font-display text-[26px] leading-[1.2] font-bold text-white sm:text-[30px] lg:text-4xl lg:leading-[1.2]">
                                From Problem Discovery<br className="hidden sm:inline" /> to Effective Solutions
                            </h2>
                        </div>
                        <p className="max-w-[265px] text-xs leading-[18px] text-frost-300 lg:text-right">
                            A structured, user-centered design process driven by collaboration and iteration.
                        </p>
                    </div>

                    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-[46px] lg:grid-cols-4">
                        {designProcess.map((step) => (
                            <div key={step.no} data-reveal className="flex flex-col rounded-[22px] bg-frost-100 p-[17px]">
                                <span className="grid size-9 place-items-center rounded-full bg-white text-sm leading-5 font-medium text-azure">{step.no}</span>
                                <h3 className="mt-4 font-display text-[22px] leading-[26px] font-bold text-primary">{step.title}</h3>
                                <p className="mt-1.5 text-sm leading-[21px] text-black">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ───────────────────────── Skills cloud ───────────────────────── */}
            {/* Pills alternate left and right in skillCloud, so odd ones slide in from the left. Clipped so they can't cause sideways scrolling. */}
            <div className="overflow-x-clip"><section id="about" className="mx-auto max-w-[1080px] px-6 py-10">
                {/* Stacked below lg, scattered at lg */}
                <div className="flex flex-col items-center gap-8 lg:hidden">
                    <p data-reveal="words" className="text-center text-xl leading-[1.4] font-medium text-ink-muted sm:text-[26px]">
                        <Statement />
                    </p>
                    <div className="flex flex-wrap justify-center gap-3">
                        {skillCloud.map((pill, index) => (
                            <span key={pill.label} data-reveal={index % 2 === 0 ? 'left' : 'right'} className="inline-flex items-center gap-2 rounded-full bg-surface p-2 shadow-[3px_3px_3px_rgba(0,0,0,0.25)]">
                                <span className={`grid size-8 shrink-0 place-items-center rounded-full ${pill.icon}`}>
                                    <Star className="size-[22px] fill-white" />
                                </span>
                                <span className="pr-1.5 text-sm leading-5 text-ink-muted">{pill.label}</span>
                            </span>
                        ))}
                    </div>
                </div>

                <div className="relative hidden h-[372px] lg:block">
                    <p data-reveal="words" className="absolute top-[197px] left-1/2 w-[402px] -translate-x-1/2 -translate-y-1/2 text-center text-[26px] leading-9 font-medium text-ink-muted">
                        <Statement />
                    </p>
                    {skillCloud.map((pill, index) => (
                        <span key={pill.label} data-reveal={index % 2 === 0 ? 'left' : 'right'} className={`absolute inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full bg-surface p-2 shadow-[3px_3px_3px_rgba(0,0,0,0.25)] ${pill.place}`}>
                            <span className={`grid size-8 shrink-0 place-items-center rounded-full ${pill.icon}`}>
                                <Star className="size-[22px] fill-white" />
                            </span>
                            <span className="pr-1.5 text-sm leading-5 whitespace-nowrap text-ink-muted">{pill.label}</span>
                        </span>
                    ))}
                </div>
            </section></div>

            {/* ───────────────────────── Credentials ───────────────────────── */}
            <section className="mx-auto max-w-[1080px] px-6 py-10">
                <div className="grid gap-4 lg:grid-cols-[1fr_280px] lg:gap-x-[66px]">
                    <div className="grid gap-4 sm:grid-cols-2">
                        {infoCards.map((card) => (
                            <div key={card.title} data-reveal className="flex flex-col gap-[18px] rounded-[9px] bg-frost-200 p-[17px]">
                                <h3 className="font-serif text-[22px] leading-7 font-bold text-primary">{card.title}</h3>
                                <div className="text-sm leading-[21px] text-black">
                                    {card.lead && <p className="font-bold">{card.lead}</p>}
                                    {card.lines.map((line) => <p key={line}>{line}</p>)}
                                </div>
                            </div>
                        ))}
                    </div>

                    <img data-reveal src="/assets/work/profile-secondary.webp" alt="Tata Azkia Azzahra"
                         width="329" height="490"
                         className="mx-auto h-auto w-[280px] max-w-full lg:mx-0" />
                </div>
            </section>
        </>
    );
}
