import logo from '../assets/logo only.png';
import logoTab from '../assets/ztverse_logo.png';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <div className="navbar w-nav" data-animation="default" data-collapse="medium" data-duration="400" data-easing="ease" data-easing2="ease" data-w-id="b073285d-e1ec-cbc8-1dc9-cb46b9cacb98" role="banner">
      <div className="navbar-main">
        <div className="container w-container">
          <div className="padding-global nav">
            <div className="nav-stork">
              <div className="navbar-content-flex" data-w-id="b073285d-e1ec-cbc8-1dc9-cb46b9cacb9b">
                <div className="nav-left-content">
                  <Link aria-current="page" className="navbar-logo-block w-nav-brand w--current" to="/">
                    <img alt="ZTverse Studios" className="navbar-logo desktob" loading="lazy" src={logo} style={{ width: '100%', maxWidth: '240px', height: 'auto', objectFit: 'contain', marginTop: '5px' }} />
                    <img alt="ZTverse Studios" className="navbar-logo tab" loading="lazy" src={logoTab} style={{ width: '100%', maxWidth: '240px', height: 'auto', objectFit: 'contain', marginTop: '5px' }} />
                  </Link>
                </div>
                <nav className="menu-wrapper w-nav-menu" role="navigation">
                  <div className="nav-menu-block">
                    <div className="nav-menu">
                      <Link className="secondary-button w-inline-block" data-w-id="73e38e3e-5c60-b5fc-331a-af4dee2c2915" data-wf--secondary-button--variant="base" to="/about">
                        <div className="secondary-link-wrapper">
                          <div className="text-regular black-500">About</div>
                          <div className="text-regular primary-500">About</div>
                        </div>
                      </Link>
                      <Link className="secondary-button w-inline-block" data-w-id="73e38e3e-5c60-b5fc-331a-af4dee2c2915" data-wf--secondary-button--variant="base" to="/services">
                        <div className="secondary-link-wrapper">
                          <div className="text-regular black-500">Services</div>
                          <div className="text-regular primary-500">Services</div>
                        </div>
                      </Link>
                      <Link className="secondary-button w-inline-block" data-w-id="73e38e3e-5c60-b5fc-331a-af4dee2c2915" data-wf--secondary-button--variant="base" to="/projects">
                        <div className="secondary-link-wrapper">
                          <div className="text-regular black-500">Projects</div>
                          <div className="text-regular primary-500">Projects</div>
                        </div>
                      </Link>
                      <Link className="secondary-button w-inline-block" data-w-id="73e38e3e-5c60-b5fc-331a-af4dee2c2915" data-wf--secondary-button--variant="base" to="/contact">
                        <div className="secondary-link-wrapper">
                          <div className="text-regular black-500">Contact</div>
                          <div className="text-regular primary-500">Contact</div>
                        </div>
                      </Link>
                    </div>
                  </div>
                </nav>
                <div className="nav-right-content">
                  <div className="navbar-button-group">
                    <Link className="primary-button w-inline-block" data-wf--primary-button--variant="base" to="/contact">
                      <div className="primary-button-text-block">
                        <div className="text-regular white-500">Start Project</div>
                        <div className="text-regular white-500">Start Project</div>
                      </div>
                    </Link>
                  </div>
                  <div className="menu-icon-block w-nav-button">
                    <div className="menu-icon w-icon-nav-menu"></div>
                    <div className="menu-line-block">
                      <div className="menu-line top"></div>
                      <div className="menu-line bottom"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="section-divider"></div>
    </div>
  );
}
