import { useState } from 'react';
import logo from './assets/crochet-logo.png';
import transparentLogo from './assets/crochet-logo-transparent.png';
import label from './assets/crochet-label.png';
import card from './assets/crochet-card.png';
import saaLogo from './assets/saa-logo.png';
import saaSign from './assets/saa-sign.png';
import saaTray from './assets/saa-tray.png';

const crochet = [
  { id: 'crochet-logos', title: 'Logo design' },
  { id: 'label', title: 'Fabric label', image: label, alt: 'Brown Crochet logo embroidered on a label stitched to cream yarn' },
  { id: 'card', title: 'Business card', image: card, alt: 'Cream Crochet logo on a textured chocolate brown business card' },
];

const saa = [
  { id: 'saa-logo', title: 'Logo design', image: saaLogo, width: 1254, height: 1254, alt: 'Steaming yomari above the Devanagari lettering साः' },
  { id: 'saa-sign', title: 'Storefront sign', image: saaSign, alt: 'Saa logo on a round illuminated sign outside the food corner' },
  { id: 'saa-tray', title: 'Printed card', image: saaTray, width: 1087, height: 1446, alt: 'Rust-colored Saa logo printed on a cream card resting on a gold tray' },
];

function BrandProject({ brand, applications, children }) {
  const [active, setActive] = useState(applications[0].id);

  return (
    <section className="branding-grid" aria-label={brand}>
      <div>
        <h3>{brand}</h3>
        <p>{children}</p>
      </div>
      <div className="brand-gallery">
        {applications.map(({ id, title, image, alt, width = 1536, height = 1024 }) => {
          const open = active === id;
          return (
            <div className="brand-item" key={id}>
              <h4>
                <button type="button" aria-expanded={open}
                  aria-controls={id} onClick={() => setActive(open ? null : id)}>
                  {brand} <span>{title}</span>
                </button>
              </h4>
              <div className="brand-panel" id={id} aria-hidden={!open}>
                <div>
                  {image ? (
                    <img src={image} alt={alt} width={width} height={height} loading="lazy" />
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
    </section>
  );
}

export default function Branding() {
  return (
    <section className="branding section" id="branding" aria-labelledby="branding-title">
      <div className="container">
        <div className="section-heading">
          <h2 id="branding-title">Brand &amp; logo design</h2>
        </div>
        <BrandProject brand="Crochet" applications={crochet}>
          The C in Crochet doubles as a ball of yarn, with a crochet hook tucked into the lettering.
        </BrandProject>
        <BrandProject brand="साः" applications={saa}>
          साः means “yummy” in Newari. The logo for this Newar food corner pairs a steaming yomari with rounded Devanagari lettering.
        </BrandProject>
      </div>
    </section>
  );
}
