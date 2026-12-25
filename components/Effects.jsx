'use client';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

// Scroll reveal and navbar hiding, set up again on every client-side navigation because each page brings new elements.
export default function Effects() {
    const pathname = usePathname();

    useEffect(() => {
        // Scroll reveal, styled by [data-reveal] in globals.css. Elements entering together are staggered.
        // It replays in both scroll directions: an element resets once it is well outside the viewport. That 100px
        // margin is larger than the hidden offset, so a reset can't push the element back into view and make it flicker.
        // The footer is left out: the bottom margin would stop it ever counting as in view at the end of the page.
        const revealObserver = new IntersectionObserver((entries) => {
            entries.filter((entry) => entry.isIntersecting).forEach((entry, index) => {
                entry.target.style.setProperty('--reveal-delay', `${Math.min(index, 5) * 80}ms`);
                entry.target.classList.add('is-revealed');
            });
        }, { rootMargin: '0px 0px -8% 0px' });

        const resetObserver = new IntersectionObserver((entries) => {
            entries.filter((entry) => !entry.isIntersecting).forEach((entry) => entry.target.classList.remove('is-revealed'));
        }, { rootMargin: '100px 0px' });

        document.querySelectorAll('[data-reveal]').forEach((element) => {
            revealObserver.observe(element);
            resetObserver.observe(element);
        });

        // Navbar: hidden while scrolling down, back on scroll up. Movements under 8px are ignored so small jitters don't
        // toggle it, and the position is clamped so the bounce at either end of the page on phones doesn't count.
        const siteHeader = document.querySelector('[data-site-header]');
        const scrollPosition = () => Math.min(Math.max(window.scrollY, 0), document.documentElement.scrollHeight - window.innerHeight);
        let lastScrollPosition = scrollPosition();
        const showHeader = () => siteHeader.removeAttribute('data-hidden');
        const onScroll = () => {
            const position = scrollPosition();
            if (Math.abs(position - lastScrollPosition) < 8) return;

            siteHeader.toggleAttribute('data-hidden', position > lastScrollPosition && position > siteHeader.offsetHeight);
            lastScrollPosition = position;
        };

        showHeader();
        window.addEventListener('scroll', onScroll, { passive: true });
        // Keyboard users tabbing into the navbar must be able to see it.
        siteHeader.addEventListener('focusin', showHeader);

        return () => {
            revealObserver.disconnect();
            resetObserver.disconnect();
            window.removeEventListener('scroll', onScroll);
            siteHeader.removeEventListener('focusin', showHeader);
        };
    }, [pathname]);

    return null;
}
