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

    // Some browsers keep a smooth anchor scroll running over wheel input.
    // Only interrupt a link journey, never an ordinary touch or wheel scroll.
    let navigating = false;
    const onClick = (event: MouseEvent) => {
      const link = event.target instanceof Element && event.target.closest('a');
      navigating = !!link && !!link.hash && link.pathname === location.pathname;
    };
    const finish = () => {
      navigating = false;
    };
    const interrupt = () => {
      if (navigating) window.scrollTo({ top: window.scrollY, behavior: 'instant' });
      finish();
    };

    updateSection();
    document.addEventListener('click', onClick);
    document.addEventListener('scrollend', finish);
    window.addEventListener('wheel', interrupt, { passive: true });
    window.addEventListener('touchstart', interrupt, { passive: true });
    window.addEventListener('keydown', interrupt);
    window.addEventListener('scroll', updateSection, { passive: true });
    window.addEventListener('resize', updateSection);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('scrollend', finish);
      window.removeEventListener('wheel', interrupt);
      window.removeEventListener('touchstart', interrupt);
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
              <path d={open ? 'M4 4l16 16M4 20 20 4' : 'M1 6h22M1 12h22M1 18h22'} />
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
