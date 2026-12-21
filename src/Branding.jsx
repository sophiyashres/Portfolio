import { useState } from 'react';
import logo from './assets/crochet-logo.png';
import transparentLogo from './assets/crochet-logo-transparent.png';
import label from './assets/crochet-label.png';
import card from './assets/crochet-card.png';

const applications = [
  { id: 'crochet-logos', title: 'Logo design' },
  { id: 'label', title: 'Fabric label', image: label, alt: 'Brown Crochet logo embroidered on a label stitched to cream yarn' },
  { id: 'card', title: 'Business card', image: card, alt: 'Cream Crochet logo on a textured chocolate brown business card' },
];

export default function Branding() {
  const [active, setActive] = useState('crochet-logos');

  return (
    <section className="branding section" id="branding" aria-labelledby="branding-title">
      <div className="container branding-grid">
        <div className="section-heading">
          <h2 id="branding-title">Brand &amp; logo design</h2>
          <p>The C in Crochet doubles as a ball of yarn, with a crochet hook tucked into the lettering.</p>
        </div>
        <div className="brand-gallery">
          {applications.map(({ id, title, image, alt }) => {
            const open = active === id;
            return (
              <div className="brand-item" key={id}>
                <h3>
                  <button type="button" aria-expanded={open}
                    aria-controls={id} onClick={() => setActive(open ? null : id)}>
                    Crochet <span>{title}</span>
                  </button>
                </h3>
                <div className="brand-panel" id={id} aria-hidden={!open}>
                  <div>
                    {image ? (
                      <img src={image} alt={alt} width="1536" height="1024" loading="lazy" />
                    ) : (
                      <div className="brand-logos">
                        <img src={logo} alt="Cream Crochet wordmark on chocolate brown" width="859" height="334" />
                        <img src={transparentLogo} alt="Transparent Crochet wordmark shown on terracotta" width="859" height="334" />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
