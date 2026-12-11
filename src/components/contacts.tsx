'use client';

import { useInView } from '@/hooks/useInView';
import { siteMetadata } from '@/hooks/useSiteMetadata';

export default function Contacts() {
  const { ref, visible } = useInView<SVGSVGElement>();
  const { contactEmail } = siteMetadata;

  return (
    <section id='contact' className='section'>
      <div className='container'>
        <h2>Get in touch</h2>
        <p>
          To ask about appointments or courses on the Gold Coast, you&rsquo;re welcome to email me.
          A short note is enough.
        </p>
        <a className='text-link email' href={`mailto:${contactEmail}`}>
          {contactEmail}
        </a>
      </div>
      <svg
        className='bay scenery'
        viewBox='0 0 1600 180'
        preserveAspectRatio='xMidYMax slice'
        ref={ref}
        data-visible={visible}
        aria-hidden='true'
        focusable='false'>
        <use href='/images/bay.svg#shore' />
        <g className='sailing'>
          <use className='boat' href='/images/bay.svg#sailboat' />
        </g>
      </svg>
    </section>
  );
}
