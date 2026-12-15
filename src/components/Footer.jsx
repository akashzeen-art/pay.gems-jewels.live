import { Link } from 'react-router-dom'
import {
  BRAND_LOGO,
  COMPANY_ADDRESS,
  COMPANY_EMAIL,
  COMPANY_NAME,
  COMPANY_PHONE,
  COMPANY_PHONE_HREF,
  onBrandLogoFallback,
} from '../data/brand'
import '../App.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <img src={BRAND_LOGO} alt="Gems & Jewels" onError={onBrandLogoFallback} />
          <p>
            Authentic Rudraksha, gemstones, yantras and idols —
            guided by tradition and care.
          </p>
        </div>

        <div className="footer-grid footer-grid-4">
          <div className="footer-col">
            <h4>Shop</h4>
            <ul>
              <li><Link to="/rudraksha">Rudraksha</Link></li>
              <li><Link to="/p/natural-jyotish-gemstones">Gemstones</Link></li>
              <li><Link to="/yantra">Yantras</Link></li>
              <li><Link to="/idols">Idols</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Help</h4>
            <ul>
              <li><Link to="/about-us">About Us</Link></li>
              <li><Link to="/contact-us">Contact Us</Link></li>
              <li><Link to="/cart">Cart</Link></li>
              <li><Link to="/account">My Account</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Policies</h4>
            <ul>
              <li><Link to="/shipping-policy">Shipping Policy</Link></li>
              <li><Link to="/refund-policy">Return &amp; Refund Policy</Link></li>
              <li><Link to="/cancellation-policy">Cancellation Policy</Link></li>
              <li><Link to="/privacy-policy">Privacy Policy</Link></li>
              <li><Link to="/terms-of-sale">Terms &amp; Conditions</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Reach Us</h4>
            <p className="footer-addr">
              {COMPANY_NAME}<br />
              {COMPANY_ADDRESS}<br />
              Email: <a href={`mailto:${COMPANY_EMAIL}`}>{COMPANY_EMAIL}</a><br />
              Call: <a href={COMPANY_PHONE_HREF}>{COMPANY_PHONE}</a>
            </p>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <nav className="footer-bottom-links" aria-label="Legal policies">
          <Link to="/shipping-policy">Shipping</Link>
          <Link to="/refund-policy">Returns</Link>
          <Link to="/cancellation-policy">Cancellation</Link>
          <Link to="/privacy-policy">Privacy</Link>
          <Link to="/terms-of-sale">Terms</Link>
        </nav>
        <p>All Rights Reserved | Copyright © Gems & Jewels</p>
      </div>
    </footer>
  )
}
