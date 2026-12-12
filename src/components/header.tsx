'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { siteMetadata } from '@/hooks/useSiteMetadata';
import ModeToggle from './mode-toggle';

const links = [
  ['about', 'About'],
  ['services', 'Services'],
  ['ymhfa', 'Courses'],
  ['calm-space', 'Calm Space'],
  ['contact', 'Contact'],
];

export default function Header() {
  const onHomePage = usePathname() === '/';
  const sectionPrefix = onHomePage ? '#' : '/#';
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);
  const navigation = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!onHomePage) return;
    const sections = Array.from(document.querySelectorAll('main section[id]')).reverse();

    function updateSection() {
      const atEnd =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = sections.find(
        section => section.getBoundingClientRect().top <= Math.max(106, window.innerHeight * 0.32)
      );
      setActive(atEnd ? 'contact' : (current?.id ?? ''));
    }

    // Wait for the dropdown to fade, then ease longer trips across the page.
    let frame = 0;
    function moveToSection(target: HTMLElement) {
      const width = window.innerWidth;
      const start = window.scrollY;
      const margin = parseFloat(getComputedStyle(target).scrollMarginTop);
      const end = Math.min(
        start + target.getBoundingClientRect().top - margin,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const distance = end - start;
      const duration = Math.min(1250, 400 + Math.abs(distance) * 0.24);
      const began = performance.now();

      function step(now: number) {
        // Rotation can reflow all the sections above the destination.
        if (window.innerWidth !== width) return moveToSection(target);
        const t = Math.min(1, (now - began) / duration);
        const eased = (1 - Math.cos(Math.PI * t)) / 2;
        window.scrollTo({ top: start + distance * eased, behavior: 'instant' });
        frame = t < 1 ? requestAnimationFrame(step) : 0;
      }
      frame = requestAnimationFrame(step);
    }

    let navigating = false;
    const onClick = (event: MouseEvent) => {
      const link = event.target instanceof Element && event.target.closest('a');
      navigating = !!link && !!link.hash && link.pathname === location.pathname;
      if (
        !navigating ||
        !link ||
        !navigation.current?.contains(link) ||
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.shiftKey ||
        !window.matchMedia('(width < 960px) and (prefers-reduced-motion: no-preference)').matches
      )
        return;

      const target = document.getElementById(link.hash.slice(1));
      const menu = link.closest('nav');
      if (!target || !menu) return;

      event.preventDefault();
      navigating = false;
      const pending = requestAnimationFrame(async () => {
        await Promise.allSettled(menu.getAnimations().map(animation => animation.finished));
        if (frame !== pending) return;
        if (location.hash !== link.hash) history.pushState(null, '', link.hash);
        const heading = target.querySelector('h2');
        if (heading) {
          heading.tabIndex = -1;
          heading.focus({ preventScroll: true });
        }
        moveToSection(target);
      });
      frame = pending;
    };
    const finish = () => {
      navigating = false;
    };
    const interrupt = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      if (navigating) window.scrollTo({ top: window.scrollY, behavior: 'instant' });
      finish();
    };

    updateSection();
    document.addEventListener('click', onClick);
    document.addEventListener('scrollend', finish);
    window.addEventListener('wheel', interrupt, { passive: true });
    window.addEventListener('pointerdown', interrupt, { passive: true });
    window.addEventListener('popstate', interrupt);
    window.addEventListener('keydown', interrupt);
    window.addEventListener('scroll', updateSection, { passive: true });
    window.addEventListener('resize', updateSection);
    return () => {
      cancelAnimationFrame(frame);
      frame = 0;
      document.removeEventListener('click', onClick);
      document.removeEventListener('scrollend', finish);
      window.removeEventListener('wheel', interrupt);
      window.removeEventListener('pointerdown', interrupt);
      window.removeEventListener('popstate', interrupt);
      window.removeEventListener('keydown', interrupt);
      window.removeEventListener('scroll', updateSection);
      window.removeEventListener('resize', updateSection);
    };
  }, [onHomePage]);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia('(min-width: 960px)');
    const close = () => setOpen(false);
    const closeOutside = (event: Event) => {
      if (event.target instanceof Node && !navigation.current?.contains(event.target)) close();
    };
    desktop.addEventListener('change', close);
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('focusin', closeOutside);
    return () => {
      desktop.removeEventListener('change', close);
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('focusin', closeOutside);
    };
  }, [open]);

  return (
    <header className='site-header'>
      <div className='container header-layout'>
        <a href={sectionPrefix + 'top'} className='brand' onClick={() => setOpen(false)}>
          <img src='/images/rosemary.svg' alt='' width='46' height='59' />
          <span>
            {siteMetadata.name}
            <span className='profession'>Registered psychologist</span>
          </span>
        </a>
        <div
          className='navigation'
          ref={navigation}
          onKeyDown={event => {
            if (open && event.key === 'Escape') {
              setOpen(false);
              toggle.current?.focus();
            }
          }}>
          <button
            ref={toggle}
            type='button'
            className='nav-toggle'
            aria-expanded={open}
            aria-controls='site-nav'
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}>
            <svg
              width='24'
              height='24'
              viewBox='0 0 24 24'
              stroke='currentColor'
              strokeWidth='1.5'
              aria-hidden='true'>
              <path d='M1 6h22' />
              <path d='M1 12h22' />
              <path d='M1 18h22' />
            </svg>
          </button>
          <nav id='site-nav' aria-label='Main' className={open ? 'open' : ''}>
            {links.map(([id, label]) => (
              <a
                key={id}
                aria-current={onHomePage && active === id ? 'location' : undefined}
                href={sectionPrefix + id}
                onClick={() => setOpen(false)}>
                {label}
              </a>
            ))}
            <ModeToggle />
          </nav>
        </div>
      </div>
    </header>
  );
}
