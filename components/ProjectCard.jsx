import Link from 'next/link';
import data from '@/data/portfolio.json';

// Project badges on a home card: each label's colours come from data.badges.
function Badges({ badges, className }) {
    return (
        <ul className={`${className} flex flex-wrap gap-1.5`}>
            {badges.map((badge) => (
                <li key={badge} className={`rounded-full px-2 py-[2.5px] text-[10px] leading-none font-medium ${data.badges[badge]}`}>{badge}</li>
            ))}
        </ul>
    );
}

export function ProjectCard({ slug, project }) {
    const badges = project.badges?.length > 0;

    return (
        <article data-reveal className={`project-card group relative flex flex-col rounded-[24px] px-3.5 pt-7 pb-3.5 ${project.card}`}>
            <img src={`/${project.image}`} alt={`${project.title} preview`}
                 className="aspect-[304/209] w-full rounded-[20px] object-cover" />
            {badges && <Badges badges={project.badges} className="mt-2.5" />}
            <h3 className={`${badges ? 'mt-1' : 'mt-2.5'} max-w-[200px] font-display text-xl leading-6 font-bold ${project.text}`}><Link href={`/projects/${slug}`} className="after:absolute after:inset-0">{project.title}</Link></h3>
            <p className={`mt-1 line-clamp-2 max-w-[230px] text-xs leading-[18px] ${project.text}`}>{project.desc}</p>
            <span className={`pointer-events-none absolute right-4 bottom-3.5 grid transition group-hover:scale-110 size-[42px] place-items-center rounded-full ${project.circle} ${project.text}`}>
                <svg className="size-3" aria-hidden="true"><use href="#arrow-out" /></svg>
            </span>
        </article>
    );
}

// Large project card (home "UI/UX Design" tab): the first two and the last two projects.
export function ProjectCardLarge({ slug, project }) {
    const badges = project.badges?.length > 0;

    return (
        <article data-reveal className={`project-card group relative flex flex-col rounded-[36px] px-[22px] pt-[46px] pb-[44px] ${project.card}`}>
            <img src={`/${project.image}`} alt={`${project.title} preview`} width="944" height="756"
                 className="aspect-[472/378] w-full rounded-[20px] object-cover" />
            {badges && <Badges badges={project.badges} className="mt-3.5" />}
            <h3 className={`${badges ? 'mt-1.5' : 'mt-3.5'} font-display text-2xl leading-8 font-bold text-black sm:text-[30px] sm:leading-9`}><Link href={`/projects/${slug}`} className="after:absolute after:inset-0">{project.title}</Link></h3>
            <p className="mt-3 line-clamp-2 pr-11 text-[13px] leading-5 text-black lg:max-w-[300px] lg:pr-0 lg:text-base lg:leading-6">{project.desc}</p>
            <span className={`pointer-events-none absolute right-4 bottom-4 grid transition group-hover:scale-110 size-[42px] place-items-center lg:right-6 lg:bottom-6 lg:size-16 rounded-full text-black ${project.circle}`}>
                <svg className="size-3 lg:size-[18px]" aria-hidden="true"><use href="#arrow-out" /></svg>
            </span>
        </article>
    );
}
