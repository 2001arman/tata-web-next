import Link from 'next/link';
import data from '@/data/portfolio.json';

// Floats over the page, hiding on scroll down and returning on scroll up (Effects.jsx). The extra 32px also moves
// the pill's shadow out of view. The header takes up 70px, which the home hero subtracts to fit the first screen.
// Only the pill catches clicks, so the empty space beside it doesn't block the page underneath.
export default function Header() {
    return (
        <header data-site-header className="pointer-events-none sticky top-0 z-50 px-6 pt-3 transition-transform duration-300 ease-out data-hidden:-translate-y-[calc(100%+32px)] motion-reduce:transition-none">
            {/* Matches the home content width (1080px less its 24px side padding). The equal outer columns keep the links centred. */}
            <nav className="pointer-events-auto mx-auto grid w-full max-w-[1032px] grid-cols-[1fr_auto_1fr] items-center gap-1 rounded-full border border-primary bg-frost-100/85 p-1.5 shadow-[0_8px_24px_rgba(1,63,142,0.12)] backdrop-blur-md min-[400px]:gap-3 lg:gap-2">
                <Link href="/" className="grid size-11 shrink-0 place-items-center justify-self-start rounded-full bg-white" aria-label="Tata Azkia Azzahra — home">
                    <img src="/assets/icons/avatar.webp" alt="" width="182" height="182" className="size-[46px] max-w-none" />
                </Link>

                <div className="flex items-center">
                    <Link href="/#projects" className="rounded-full px-1 py-2.5 text-center min-[360px]:px-2 min-[400px]:px-3.5 text-sm leading-6 text-primary transition hover:bg-white/70 lg:px-5 lg:text-base">Projects</Link>
                    <Link href="/#work" className="rounded-full px-1 py-2.5 text-center min-[360px]:px-2 min-[400px]:px-3.5 text-sm leading-6 text-primary transition hover:bg-white/70 lg:px-5 lg:text-base">Work</Link>
                    <Link href="/#about" className="rounded-full px-1 py-2.5 text-center min-[360px]:px-2 min-[400px]:px-3.5 text-sm leading-6 text-primary transition hover:bg-white/70 lg:px-5 lg:text-base">About</Link>
                </div>

                <a href={data.linkedin} target="_blank" rel="noopener noreferrer"
                   className="grid size-11 shrink-0 place-items-center justify-self-end rounded-full bg-primary text-white transition hover:bg-primary-dark lg:hidden"
                   aria-label="Find me on LinkedIn">
                    <svg className="size-5" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
                        <path fillRule="evenodd" clipRule="evenodd" d="M0.75 2.1285C0.750397 1.76302 0.895759 1.41263 1.15419 1.15419C1.41262 0.895761 1.76302 0.750399 2.1285 0.750002H15.87C16.0512 0.749706 16.2306 0.785149 16.3981 0.854302C16.5656 0.923455 16.7178 1.02496 16.8459 1.153C16.9741 1.28105 17.0758 1.43312 17.1451 1.60051C17.2145 1.7679 17.2501 1.94732 17.25 2.1285V15.87C17.25 16.2359 17.1047 16.5868 16.8461 16.8455C16.5874 17.1043 16.2366 17.2498 15.8707 17.25H2.1285C1.76289 17.2496 1.41238 17.1041 1.15393 16.8455C0.895473 16.5869 0.750198 16.2364 0.75 15.8708V2.1285ZM7.281 7.041H9.51525V8.163C9.83775 7.518 10.6628 6.9375 11.9025 6.9375C14.2793 6.9375 14.8425 8.22225 14.8425 10.5795V14.946H12.4373V11.1165C12.4373 9.774 12.1147 9.0165 11.2957 9.0165C10.1595 9.0165 9.687 9.83325 9.687 11.1165V14.946H7.281V7.041ZM3.156 14.8433H5.562V6.9375H3.156V14.8433ZM5.90625 4.359C5.91079 4.56501 5.87413 4.76984 5.79843 4.96149C5.72273 5.15313 5.60951 5.32773 5.46542 5.47503C5.32133 5.62232 5.14927 5.73936 4.95934 5.81926C4.76941 5.89916 4.56543 5.94031 4.35938 5.94031C4.15332 5.94031 3.94934 5.89916 3.75941 5.81926C3.56948 5.73936 3.39742 5.62232 3.25333 5.47503C3.10924 5.32773 2.99602 5.15313 2.92032 4.96149C2.84462 4.76984 2.80796 4.56501 2.8125 4.359C2.8214 3.95464 2.98829 3.56985 3.27741 3.28702C3.56654 3.00419 3.95492 2.84581 4.35938 2.84581C4.76383 2.84581 5.15221 3.00419 5.44134 3.28702C5.73046 3.56985 5.89735 3.95464 5.90625 4.359Z" />
                    </svg>
                </a>

                <a href={data.linkedin} target="_blank" rel="noopener noreferrer"
                   className="hidden items-center gap-2 justify-self-end rounded-full bg-primary px-5 py-2.5 text-sm font-semibold leading-5 text-white transition hover:bg-primary-dark lg:inline-flex">
                    Find me on LinkedIn
                    <svg className="size-5" aria-hidden="true"><use href="#arrow-out" /></svg>
                </a>
            </nav>
        </header>
    );
}
