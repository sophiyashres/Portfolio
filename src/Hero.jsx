import { useEffect, useRef } from 'react';

function TitleWord({ word }) {
  return (
    <span className="hero-title-word">
      {Array.from(word, (letter, index) => (
        <span className="hero-letter" data-letter={letter} key={index}>
          <span className="hero-letter-measure">{letter}</span>
          <span className="hero-letter-ink">{letter}</span>
        </span>
      ))}
    </span>
  );
}

function moveSpectrum(event) {
  if (!event.isPrimary) return;

  const stage = event.currentTarget;
  const title = stage.querySelector('.hero-title');
  const radius = Number.parseFloat(getComputedStyle(title).fontSize) * 1.25;
  const letters = Array.from(title.querySelectorAll('.hero-letter'), letter => ({
    letter,
    bounds: letter.getBoundingClientRect(),
  }));

  for (const { letter, bounds } of letters) {
    const horizontal = (event.clientX - bounds.left - bounds.width / 2) / radius;
    const vertical = Math.max(0, Math.abs(event.clientY - bounds.top - bounds.height / 2) - bounds.height / 2)
      / (bounds.height * 1.75);
    const focus = Math.exp(-(horizontal ** 2 + vertical ** 2));
    // The strongest separation sits between the heavy center and thin outer text.
    const separation = 0.18 + 0.82 * Math.sin(Math.PI * focus);
    letter.style.setProperty('--letter-focus', focus.toFixed(3));
    letter.style.setProperty('--letter-separation', separation.toFixed(3));
  }
  stage.dataset.spectrum = 'active';
}

function clearSpectrum(stage) {
  delete stage.dataset.spectrum;
}

export default function Hero({ emailDraftHref }) {
  const releaseTimer = useRef(null);
  useEffect(() => () => clearTimeout(releaseTimer.current), []);

  function startSpectrum(event) {
    clearTimeout(releaseTimer.current);
    moveSpectrum(event);
  }

  function releaseSpectrum(event) {
    if (event.pointerType === 'touch' && event.isPrimary) {
      const stage = event.currentTarget;
      releaseTimer.current = setTimeout(() => clearSpectrum(stage), 320);
    }
  }

  function cancelSpectrum(event) {
    clearTimeout(releaseTimer.current);
    clearSpectrum(event.currentTarget);
  }

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-inner container">
        <div className="hero-meta">
          <p>Sophiya Shrestha</p>
          <p>Kathmandu, Nepal</p>
        </div>
        <div
          className="hero-stage"
          onPointerDown={startSpectrum}
          onPointerMove={moveSpectrum}
          onPointerUp={releaseSpectrum}
          onPointerLeave={event => {
            if (event.pointerType !== 'touch') cancelSpectrum(event);
          }}
          onPointerCancel={cancelSpectrum}
        >
          <h1 className="hero-title" id="hero-title" aria-label="UI/UX Designer">
            <span className="hero-title-words" aria-hidden="true">
              <TitleWord word="UI/UX" />{' '}<TitleWord word="Designer" />
            </span>
          </h1>
        </div>
        <div className="hero-footer">
          <p>I’m a Computer Science student who designs simple, thoughtful and engaging digital experiences.</p>
          <div className="hero-actions">
            <a className="hero-work-link" href="#work">View my work <span aria-hidden="true">↓</span></a>
            <a className="hero-contact-link" href={emailDraftHref}>Let’s talk <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </div>
    </section>
  );
}

