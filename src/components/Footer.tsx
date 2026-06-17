import logo from '../assets/logo only.png';
import socialIcon1 from '../assets/downloaded/6a170129f862e8742c829422_Social_Media_Icon.svg';
import socialIcon2 from '../assets/downloaded/6a170129f862e8742c829426_Social_Media_Icon_(4).svg';
import socialIcon3 from '../assets/downloaded/6a170129f862e8742c829424_Social_Media_Icon_(3).svg';
import socialIcon4 from '../assets/downloaded/6a170129f862e8742c829425_Social_Media_Icon_(2).svg';
import socialIcon5 from '../assets/downloaded/6a170129f862e8742c829423_Social_Media_Icon_(1).svg';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="section footer" style={{ backgroundColor: '#ffffff', padding: '80px 20px 40px 20px', borderTop: '1px solid #eaeaea' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
        <Link className="footer-logo-block w-nav-brand" data-w-id="a6e9625d-4906-7186-e8fe-b2f2bf9adaed" to="/">
          <img alt="ZTverse Studios" className="footer-logo" loading="lazy" src={logo} style={{ width: '100%', maxWidth: '280px', height: 'auto', objectFit: 'contain' }} />
        </Link>
        <div style={{ color: '#555', fontSize: '1.1rem', lineHeight: 1.6, margin: '32px 0', fontWeight: 400 }}>
          ZTverse Studios AI builds premium websites, AI products, and digital experiences for ambitious brands.
        </div>
        <div style={{ display: 'flex', gap: '24px', marginBottom: '60px', justifyContent: 'center', alignItems: 'center' }}>
          <a className="social-media-link-block w-inline-block" data-w-id="a6e9625d-4906-7186-e8fe-b2f2bf9adaf4" href="#" target="_blank" rel="noreferrer">
            <img alt="Social Media" className="social-media-iocn" loading="lazy" src={socialIcon1} />
          </a>
          <a className="social-media-link-block w-inline-block" data-w-id="a6e9625d-4906-7186-e8fe-b2f2bf9adaf6" href="#" target="_blank" rel="noreferrer">
            <img alt="Social Media" className="social-media-iocn" loading="lazy" src={socialIcon2} />
          </a>
          <a className="social-media-link-block w-inline-block" data-w-id="a6e9625d-4906-7186-e8fe-b2f2bf9adaf8" href="#" target="_blank" rel="noreferrer">
            <img alt="Social Media" className="social-media-iocn" loading="lazy" src={socialIcon3} />
          </a>
          <a className="social-media-link-block w-inline-block" data-w-id="a6e9625d-4906-7186-e8fe-b2f2bf9adafa" href="#" target="_blank" rel="noreferrer">
            <img alt="Social Media" className="social-media-iocn" loading="lazy" src={socialIcon4} />
          </a>
          <a className="social-media-link-block w-inline-block" data-w-id="a6e9625d-4906-7186-e8fe-b2f2bf9adafc" href="https://github.com/" target="_blank" rel="noreferrer">
            <img alt="Social Media" className="social-media-iocn" loading="lazy" src={socialIcon5} />
          </a>
        </div>
        <div style={{ color: '#999', fontSize: '0.95rem', borderTop: '1px solid #eaeaea', width: '100%', paddingTop: '32px' }}>
          © 2026 ZTverse Studios AI. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
