import { CookieDeclaration } from '~/components';
import Image from 'next/image';
import Link from 'next/link';
import { locations } from '~/data/locations';

const germanyLegal = [
  'Registergericht: Amtsgericht Tostedt',
  'HRB Nr: HRB 211318',
  'Steuernummer: DE451995054',
  'Geschäftsführung: Nurten Kabaca',
];

const FooterThree = () => {
  const hq = locations.find((location) => location.id === 'nl');
  const baltic = locations.find((location) => location.id === 'fi');
  const germany = locations.find((location) => location.id === 'de');

  const renderOffice = (location) => {
    if (!location) return null;

    const { office } = location;
    const addressLine = [office.addressLine1, office.city, office.country].filter(Boolean).join(', ');
    const phoneHref = `tel:${office.phone.replace(/\s+/g, '')}`;
    const isGermany = location.id === 'de';
    const detailHref = `/locations/${location.slug}`;

    return (
      <div className="footer-text" style={{ fontSize: '12px', lineHeight: 1.55 }}>
        <Link
          href={detailHref}
          style={{ display: 'block', color: 'inherit', textDecoration: 'none' }}
        >
          <strong style={{ display: 'block', marginBottom: '4px', fontSize: '13px' }}>{office.name}</strong>
          <span style={{ display: 'block' }}>{addressLine}</span>
        </Link>
        <a href={phoneHref} style={{ display: 'inline-block', marginTop: '4px', color: 'inherit', textDecoration: 'none' }}>
          {office.phone}
        </a>
        {isGermany && (
          <Link href={detailHref} style={{ display: 'block', color: 'inherit', textDecoration: 'none' }}>
            {germanyLegal.map((line) => (
              <span key={line} style={{ display: 'block' }}>{line}</span>
            ))}
          </Link>
        )}
      </div>
    );
  };

  return (
    <footer className="footer-wrapper footer-layout2 bg-title shape-mockup-wrap">
      <style>{`
        .footer-aligned-grid {
          display: grid;
          grid-template-columns: 1fr;
          column-gap: 0;
          row-gap: 24px;
        }
        .footer-aligned-cell {
          min-width: 0;
        }
        .footer-aligned-divider {
          display: none;
          grid-column: 1 / -1;
          height: 1px;
          background: rgba(255,255,255,0.12);
          margin: 4px 0;
        }
        @media (min-width: 992px) {
          .footer-aligned-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            row-gap: 28px;
          }
          .footer-aligned-cell {
            padding: 0 28px;
          }
          .footer-aligned-cell.is-start {
            padding-left: 0;
          }
          .footer-aligned-cell.is-end {
            padding-right: 0;
          }
          .footer-aligned-cell.is-mid,
          .footer-aligned-cell.is-end {
            border-left: 1px solid rgba(255,255,255,0.15);
          }
          .footer-aligned-divider {
            display: block;
          }
        }
      `}</style>

      <div className="container">
        <div className="widget-area">
          <div className="footer-aligned-grid">
            <div className="footer-aligned-cell is-start">
              <div className="widget widget-about footer-widget" style={{ marginBottom: 0 }}>
                <div className="footer-logo">
                  <a href="/">
                    <Image
                      src="/main-assets/img/logo-white.svg"
                      alt="Task-in Services"
                      width={400}
                      height={40}
                    />
                  </a>
                </div>
              </div>
            </div>

            <div className="footer-aligned-cell is-mid">
              <div className="widget widget_nav_menu footer-widget" style={{ marginBottom: 0 }}>
                <div className="menu-all-pages-container grid-style">
                  <ul className="menu">
                    <li><a href="/about">ABOUT</a></li>
                    <li><a href="/services">SERVICES</a></li>
                    <li><a href="/certifications">CERTIFICATIONS</a></li>
                  </ul>
                  <ul className="menu">
                    <li><a href="/training-center">FACILITIES</a></li>
                    <li><a href="/locations">LOCATIONS</a></li>
                    <li><a href="/contact">CONTACT</a></li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="footer-aligned-cell is-end">
              <div className="widget footer-widget" style={{ marginBottom: 0 }}>
                <h3 className="widget_title" style={{ fontSize: '18px', marginBottom: '10px', marginTop: 0 }}>Follow Us</h3>
                <p className="footer-text" style={{ fontSize: '13px', marginBottom: '12px' }}>
                  Stay connected with us on social media for the latest updates and news.
                </p>
                <div className="social-btn style3">
                  <a href="https://www.linkedin.com/company/task-in-services/" target="_blank" rel="noopener noreferrer">
                    <i className="ri-linkedin-fill"></i>
                  </a>
                </div>
              </div>
            </div>

            <div className="footer-aligned-divider" aria-hidden="true" />

            <div className="footer-aligned-cell is-start">{renderOffice(hq)}</div>
            <div className="footer-aligned-cell is-mid">{renderOffice(baltic)}</div>
            <div className="footer-aligned-cell is-end">{renderOffice(germany)}</div>
          </div>
        </div>
      </div>

      <div className="copyright-wrap">
        <div className="container">
          <div className="row gy-3 justify-content-center">
            <div className="col-auto align-self-center">
              <p className="copyright-text text-center">
                © 2025 <a href="#">Task-In Services</a> | All rights reserved
              </p>
            </div>
          </div>
        </div>
      </div>
      <CookieDeclaration />
    </footer>
  );
};

export default FooterThree;
