import { useInView } from '@/hooks/useInView';

const garden = '/images/garden.svg';

export default function Garden({ quiet }: { quiet: boolean }) {
  const { ref, visible } = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className='garden scenery'
      aria-hidden='true'
      data-visible={visible}
      data-quiet={quiet}>
      <div className='garden-landscape'>
        <svg viewBox='0 0 1600 600' preserveAspectRatio='none' focusable='false'>
          <use href={garden + '#pond'} />
          <use className='reflections' href={garden + '#reflections'} />
          <use className='pines' href={garden + '#pines'} />
          <use href={garden + '#bank'} />
          <use className='near-lilies' href={garden + '#near-lilies'} />
          <use className='far-lilies' href={garden + '#far-lilies'} />
          <use href={garden + '#reeds'} />
        </svg>
        <svg
          className='pond-edge'
          viewBox='0 0 1600 260'
          preserveAspectRatio='none'
          focusable='false'>
          <use href={garden + '#pond-edge'} />
        </svg>
      </div>
      <svg viewBox='0 0 1600 600' preserveAspectRatio='none' focusable='false'>
        <defs>
          <radialGradient id='amber'>
            <stop stopColor='#fff1b6' />
            <stop offset='.36' stopColor='#ffc16b' stopOpacity='.44' />
            <stop offset='1' stopColor='#ffa54b' stopOpacity='0' />
          </radialGradient>
          <g id='glow'>
            <circle r='12' fill='url(#amber)' />
            <circle r='2.3' fill='#fff5b8' />
          </g>
        </defs>

        <g transform='translate(1326 388)' className='lantern'>
          <circle r='63' fill='url(#amber)' />
          <path fill='#ffdd91' d='M-13-9h11v19h-11ZM2-9h11v19H2Z' />
          <g className='flame'>
            <circle r='99' fill='url(#amber)' />
            <path fill='#fff4bb' d='M-13-9h11v19h-11ZM2-9h11v19H2Z' />
            <ellipse cy='113' rx='37' ry='5' fill='url(#amber)' />
          </g>
        </g>

        <g className='moonlight' stroke='#fff0c5' strokeLinecap='round' fill='none'>
          <path
            d='M747 488h76m-65 6h82m-107 7h65m12 0h41m-96 9h72m-102 10h61m14 0h37m-81 10h77m-108 12h75m-39 14h59m-92 17h80'
            strokeWidth='2.5'
          />
        </g>

        <g className='visitors'>
          <g className='fireflies'>
            <use href='#glow' x='210' y='396' />
            <use href='#glow' x='298' y='423' />
            <use href='#glow' x='499' y='456' />
            <use href='#glow' x='1193' y='418' />
            <use href='#glow' x='1415' y='369' />
          </g>
          <path className='falling-leaf' fill='#c3985a' d='M-10-4Q5-9 11 4Q-5 8-10-4Z' />
          <g transform='translate(538 516)'>
            <ellipse className='ripple' rx='56' ry='9' />
          </g>
          <g transform='translate(1140 549)'>
            <ellipse className='ripple distant' rx='44' ry='8' />
          </g>
        </g>
      </svg>
    </div>
  );
}
