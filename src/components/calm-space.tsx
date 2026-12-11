'use client';

import Garden from './garden';
import { useInView } from '@/hooks/useInView';
import { useEffect, useRef, useState } from 'react';

const patterns = [
  { name: 'Box breathing', steps: [4, 4, 4, 4] },
  { name: 'Deep calm', steps: [4, 7, 8] },
];
const instructions = ['Breathe in', 'Hold', 'Breathe out', 'Rest'];
const prompts = [...instructions, 'Paused', 'Ready when you are'];

// Stack the labels so the outgoing word can fade without moving the controls.
function FadingLabel({ labels, current }: { labels: string[]; current: string }) {
  return (
    <span className='fading-label'>
      {labels.map(label => (
        <span key={label} aria-hidden={label !== current}>
          {label}
        </span>
      ))}
    </span>
  );
}

function breathAt(seconds: number, steps: number[]) {
  let position = seconds % steps.reduce((total, duration) => total + duration, 0);
  let phase = 0;
  while (position >= steps[phase]) {
    position -= steps[phase];
    phase++;
  }
  const progress = position / steps[phase];
  const fullness = [progress, 1, 1 - progress, 0][phase];
  return { phase, fullness, remaining: Math.ceil(steps[phase] - position) };
}

export default function CalmSpace() {
  const { ref, visible } = useInView<HTMLElement>();
  const [pattern, setPattern] = useState(patterns[0]);
  const [status, setStatus] = useState<'idle' | 'running' | 'paused'>('idle');
  const [seconds, setSeconds] = useState(0);
  const elapsed = useRef(0);
  const circle = useRef<HTMLDivElement>(null);
  const startButton = useRef<HTMLButtonElement>(null);
  const running = status === 'running';
  const idle = status === 'idle';
  const { phase, remaining } = breathAt(seconds, pattern.steps);

  // One clock keeps the circle and countdown together, including across pauses.
  useEffect(() => {
    if (!running || !visible) return;
    const start = performance.now() - elapsed.current;
    let frame: number;
    function tick() {
      const previous = Math.floor(elapsed.current / 1000);
      elapsed.current = performance.now() - start;
      const time = elapsed.current / 1000;
      if (Math.floor(time) !== previous) setSeconds(Math.floor(time));
      const { fullness } = breathAt(time, pattern.steps);
      const eased = (1 - Math.cos(Math.PI * fullness)) / 2;
      circle.current?.style.setProperty('--fullness', String(eased));
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running, pattern, visible]);

  function reset() {
    setStatus('idle');
    setSeconds(0);
    elapsed.current = 0;
    circle.current?.style.removeProperty('--fullness');
  }

  return (
    <section id='calm-space' className='calm' ref={ref}>
      <Garden quiet={running} />
      <div className='container section calm-layout'>
        <div>
          <h2>Calm Space</h2>
          <p>Choose a rhythm and follow the circle. Pause whenever you like.</p>
          <div className='patterns' role='group' aria-label='Breathing rhythm'>
            {patterns.map(option => (
              <button
                key={option.name}
                type='button'
                aria-pressed={option === pattern}
                onClick={() => {
                  if (option !== pattern) {
                    reset();
                    setPattern(option);
                  }
                }}>
                {option.name} <span>{option.steps.join(' - ')}</span>
              </button>
            ))}
          </div>
        </div>
        <div className='exercise' data-status={status}>
          <div className='guide' ref={circle}>
            <span aria-live='polite' aria-atomic='true'>
              <FadingLabel
                labels={prompts}
                current={idle ? 'Ready when you are' : running ? instructions[phase] : 'Paused'}
              />
            </span>
            <span className='timer' aria-hidden={idle}>
              {remaining}s
            </span>
          </div>
          <div className='controls'>
            <button
              ref={startButton}
              className='button'
              type='button'
              onClick={() => setStatus(running ? 'paused' : 'running')}>
              <FadingLabel
                labels={['Begin', 'Pause', 'Resume']}
                current={idle ? 'Begin' : running ? 'Pause' : 'Resume'}
              />
            </button>
            <button
              className='text-link'
              type='button'
              disabled={idle}
              onClick={() => {
                reset();
                startButton.current?.focus({ preventScroll: true });
              }}>
              Reset
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
