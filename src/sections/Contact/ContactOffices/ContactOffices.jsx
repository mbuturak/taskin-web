import Link from 'next/link';
import { locations } from '~/data/locations';

const cardStyle = {
  padding: '18px 16px',
  borderRadius: '10px',
  border: '1px solid #e2e8f0',
  backgroundColor: '#ffffff',
  height: '100%',
  position: 'relative',
  transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
};

const labelStyle = {
  color: '#0f172a',
  fontWeight: 600,
};

const valueStyle = {
  color: '#475569',
};

const actionLinkStyle = {
  color: '#1d4ed8',
  textDecoration: 'none',
  wordBreak: 'break-word',
  position: 'relative',
  zIndex: 1,
};

const OfficeCard = ({ office, badge, href }) => {
  const phoneHref = `tel:${office.phone.replace(/\s+/g, '')}`;

  return (
    <article style={cardStyle} className="contact-office-card">
      <Link
        href={href}
        aria-label={`View details for ${office.name}`}
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '10px',
          zIndex: 0,
        }}
      />
      {badge && (
        <span
          style={{
            display: 'inline-block',
            marginBottom: '8px',
            padding: '2px 8px',
            borderRadius: '999px',
            backgroundColor: '#eff6ff',
            color: '#1d4ed8',
            fontSize: '11px',
            fontWeight: 700,
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
            position: 'relative',
            zIndex: 1,
          }}
        >
          {badge}
        </span>
      )}
      <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#0f172a', marginBottom: '10px', lineHeight: 1.35, position: 'relative', zIndex: 1 }}>
        {office.name}
      </h3>
      <div style={{ display: 'grid', gap: '6px', fontSize: '13px', lineHeight: 1.5, position: 'relative', zIndex: 1 }}>
        <div>
          <span style={labelStyle}>Address: </span>
          <span style={valueStyle}>{office.addressLine1}</span>
        </div>
        <div>
          <span style={labelStyle}>City / Region: </span>
          <span style={valueStyle}>{[office.city, office.region].filter(Boolean).join(', ')}</span>
        </div>
        <div>
          <span style={labelStyle}>Country: </span>
          <span style={valueStyle}>{office.country}</span>
        </div>
        {office.contact && (
          <div>
            <span style={labelStyle}>Contact: </span>
            <span style={valueStyle}>{office.contact}</span>
          </div>
        )}
        <div>
          <span style={labelStyle}>Phone: </span>
          <a href={phoneHref} style={actionLinkStyle}>
            {office.phone}
          </a>
        </div>
        <div>
          <span style={labelStyle}>Email: </span>
          <a href={`mailto:${office.email}`} style={actionLinkStyle}>
            {office.email}
          </a>
        </div>
      </div>
    </article>
  );
};

const ContactOffices = () => {
  const offices = locations.map((location) => ({
    id: location.id,
    office: location.office,
    badge: location.id === 'nl' ? 'Headquarters' : 'Branch',
    href: `/locations/${location.slug}`,
  }));

  if (!offices.length) return null;

  return (
    <section aria-labelledby="headquarters-branches" style={{ marginBottom: '40px' }}>
      <style>{`
        .contact-office-card:hover {
          border-color: #93c5fd !important;
          box-shadow: 0 10px 24px -18px rgba(15, 23, 42, 0.45);
        }
      `}</style>
      <div className="title-area text-center mb-30">
        <h2 id="headquarters-branches" style={{ fontSize: '24px', fontWeight: 700, color: '#0f172a', marginBottom: '8px' }}>
          Headquarters & Branches
        </h2>
        <p className="sec-text" style={{ margin: 0, color: '#64748b', fontSize: '14px' }}>
          Reach our headquarters or contact one of our regional service stations.
        </p>
      </div>

      <div className="row gy-3">
        {offices.map((item) => (
          <div key={item.id} className="col-md-6 col-lg-4">
            <OfficeCard office={item.office} badge={item.badge} href={item.href} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default ContactOffices;
