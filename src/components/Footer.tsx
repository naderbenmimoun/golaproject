import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Share2, Globe, MessageCircle, Share } from 'lucide-react'
import GolaLogo from './GolaLogo'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      {/* Red stripe */}
      <div className="footer__stripe" />

      <div className="footer__body">
        <div className="container">
          <div className="footer__grid">
            {/* Brand */}
            <div className="footer__brand">
              <div className="footer__logo">
                <GolaLogo size={52} />
                <div>
                  <span className="footer__logo-name">GOLA SERVICES</span>
                  <p className="footer__logo-tag">PC & Components Retailer</p>
                </div>
              </div>
              <p className="footer__desc">
                Tunisia's leading PC retailer since 2017. We build custom PCs, stock premium components,
                and deliver expert hardware servicing.
              </p>
              <div className="footer__social">
                <a href="#" aria-label="Facebook"><Share2 size={18} /></a>
              <a href="#" aria-label="Instagram"><Globe size={18} /></a>
              <a href="#" aria-label="Youtube"><MessageCircle size={18} /></a>
              <a href="#" aria-label="Twitter"><Share size={18} /></a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer__col">
              <h4 className="footer__heading">Quick Links</h4>
              <ul className="footer__links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/custom-build">Custom Build</Link></li>
                <li><Link to="/prebuilt">Prebuilt PCs</Link></li>
                <li><Link to="/services">Services</Link></li>
                <li><Link to="/login">Login</Link></li>
                <li><Link to="/register">Register</Link></li>
              </ul>
            </div>

            {/* Services */}
            <div className="footer__col">
              <h4 className="footer__heading">Our Services</h4>
              <ul className="footer__links">
                <li><a href="#">Hardware Servicing</a></li>
                <li><a href="#">SSD Upgrades</a></li>
                <li><a href="#">OS Installation</a></li>
                <li><a href="#">PC Maintenance</a></li>
                <li><a href="#">Custom Builds</a></li>
                <li><a href="#">Web Development</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div className="footer__col">
              <h4 className="footer__heading">Contact Us</h4>
              <ul className="footer__contact-list">
                <li>
                  <Phone size={15} />
                  <span>+216 71 709 558</span>
                </li>
                <li>
                  <Phone size={15} />
                  <span>+216 97 712 681</span>
                </li>
                <li>
                  <Mail size={15} />
                  <span>contact@gola.tn</span>
                </li>
                <li>
                  <MapPin size={15} />
                  <span>Tunis, Tunisia</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer__bottom">
            <p>© {new Date().getFullYear()} Gola Services. All rights reserved.</p>
            <div className="footer__bottom-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
