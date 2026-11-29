
'use client';

import './PartnersSection.css';

const partners = [
  {
    name: 'Paramount Healthcare',
    relationship: 'Healthcare Partner',
    logo: '/images/partners/paramount-healthcare.jpg',
    type: 'partner',
  },
  {
    name: 'VIVO Mobiles',
    relationship: 'Corporate Client',
    logo: '/images/partners/vivo.png',
    type: 'client',
  },
];

export default function PartnersSection({ variant = 'home' }) {
  const isCompact = variant === 'about';

  return (
    <section
      className={`partners-section ${isCompact ? 'partners-compact' : ''}`}
    >
      <div className="container">
        <div className="partners-header">
          <span className="section-label">TRUST & COLLABORATION</span>

          <h2>
            Strong relationships.
            <span> Better service.</span>
          </h2>

          <p>
            Building trusted relationships with healthcare partners and
            organizations through quality, professionalism and dependable service.
          </p>
        </div>

        <div className="partners-grid">
          {partners.map((partner) => (
            <div className="partner-card" key={partner.name}>
              <div className="partner-logo">
                <img src={partner.logo} alt={`${partner.name} logo`} />
              </div>

              <div className="partner-info">
                <h3>{partner.name}</h3>
                <span className={`partner-tag ${partner.type}`}>
                  {partner.relationship}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
