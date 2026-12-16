import { Link } from 'react-router-dom'
import {
  BRAND_NAME,
  COMPANY_ADDRESS,
  COMPANY_EMAIL,
  COMPANY_NAME,
  COMPANY_PHONE,
  COMPANY_PHONE_HREF,
} from '../data/brand'
import '../App.css'

export default function TermsOfSale() {
  return (
    <div className="legal-page">
      <div className="rc-page-header">
        <div className="rc-page-header-inner">
          <div className="rc-header-left">
            <nav aria-label="Breadcrumb">
              <ol className="rc-breadcrumb">
                <li><Link to="/">Home</Link></li>
                <li className="active"><span>Terms and Conditions</span></li>
              </ol>
            </nav>
            <h1 className="rc-page-title">Terms and Conditions</h1>
            <p className="rc-page-desc">Effective Date: 15th December 2026</p>
          </div>
        </div>
      </div>

      <section className="legal-section">
        <article className="legal-card">
          <p>
            Welcome to {BRAND_NAME}. By accessing or using our website and purchasing products
            from us, you agree to comply with the following Terms and Conditions. Please read
            these terms carefully before placing an order.
          </p>

          <h2>1. General</h2>
          <p>
            These Terms and Conditions apply to all products sold through the {BRAND_NAME}{' '}
            website.
          </p>
          <p>
            All product names, trademarks and logos displayed on the website belong to their
            respective owners.
          </p>
          <p>
            The product images displayed on {BRAND_NAME} are sample photographs intended for
            reference purposes. As certain products may be unique in their design, shape and
            appearance, the actual product delivered may vary slightly from the images displayed
            on the website.
          </p>

          <h2>2. Product Information and Authenticity</h2>
          <p>
            {BRAND_NAME} makes reasonable efforts to ensure that product descriptions, images and
            other information displayed on the website are accurate.
          </p>
          <p>We guarantee the authenticity of the items sold through our website.</p>
          <p>
            Please note that the authenticity guarantee may become void if the product is altered,
            modified, or if any accompanying documentation is removed, damaged or misplaced.
          </p>

          <h2>3. Pricing and Payment</h2>
          <p>
            All product prices are displayed in Indian Rupees (INR), unless otherwise specified at
            the time of payment.
          </p>
          <p>
            Customers can complete their payments immediately after placing an order using the
            payment methods available at checkout.
          </p>
          <p>We accept the following payment methods:</p>
          <ul className="legal-list">
            <li>Visa and Mastercard.</li>
            <li>Credit and Debit Cards.</li>
            <li>UPI.</li>
            <li>Bank Transfer.</li>
            <li>Cheque and Money Order.</li>
            <li>Cash payments, where arranged in advance.</li>
          </ul>
          <p>
            Payments through cheque, money order, bank transfer or cash must be completed within
            14 days of placing the order, unless otherwise agreed.
          </p>
          <p>
            Orders will be processed for shipment after the payment has been received and
            confirmed.
          </p>

          <h2 id="shipping">4. Shipping and Delivery</h2>
          <p>
            Products will be shipped after successful receipt and confirmation of payment.
          </p>
          <p>
            Customers are requested to inspect their packages upon delivery. If a package or
            product is received in a damaged condition, the customer must immediately raise a
            claim with the respective delivery partner or postal service.
          </p>
          <p>
            Please refer to our{' '}
            <Link to="/shipping-policy">Shipping Policy</Link> for further details.
          </p>

          <h2>5. Ownership of Products</h2>
          <p>
            {BRAND_NAME} retains ownership of all products until full payment has been received
            and successfully cleared.
          </p>
          <p>
            For example, payments made through cheque will be considered complete only after the
            cheque has been cleared by the issuing bank.
          </p>
          <p>
            Similarly, card and UPI payments must be successfully processed and confirmed.
          </p>

          <h2 id="returns">6. Returns and Refunds</h2>
          <p>
            {BRAND_NAME} offers a 48 hours return policy from the date of receipt of the product.
          </p>
          <p>
            Customers may request a return within this period for a full refund of the product
            price. Shipping charges are excluded from the refund.
          </p>
          <p>
            Please refer to our{' '}
            <Link to="/refund-policy">Return and Refund Policy</Link> for complete details.
          </p>

          <h2 id="privacy">7. Privacy and Data Protection</h2>
          <p>
            We respect the privacy of our customers and are committed to protecting their personal
            information.
          </p>
          <p>
            Personal information collected through our website is processed for legitimate business
            purposes, including order processing, payment verification, customer support and
            delivery.
          </p>
          <p>
            Please refer to our{' '}
            <Link to="/privacy-policy">Privacy Policy</Link> for further information about how
            personal data is collected, used and protected.
          </p>

          <h2>8. Cookies</h2>
          <p>
            Our website may use cookies and browser local storage to improve website functionality
            and user experience.
          </p>
          <p>
            These technologies help support features such as shopping carts, wishlists and payment
            processes.
          </p>
          <p>
            Customers can manage or disable cookies through their browser settings. However,
            disabling cookies may affect certain website features.
          </p>

          <h2>9. Applicable Law</h2>
          <p>
            All products sold through {BRAND_NAME} are subject to the applicable under jurisdiction
            of Indian Law.
          </p>
          <p>
            Any disputes arising in connection with purchases or the use of our website will be
            handled in accordance with applicable under jurisdiction of Indian Law.
          </p>

          <h2>10. Contact Information</h2>
          <p>
            For any questions, concerns or assistance regarding these Terms and Conditions, please
            contact us:
          </p>
          <p className="about-contact">
            <strong>Company Name:</strong> {COMPANY_NAME}<br />
            <strong>Email:</strong>{' '}
            <a href={`mailto:${COMPANY_EMAIL}`}>{COMPANY_EMAIL}</a><br />
            <strong>Phone:</strong>{' '}
            <a href={COMPANY_PHONE_HREF}>{COMPANY_PHONE}</a><br />
            <strong>Address:</strong> {COMPANY_ADDRESS}
          </p>
        </article>
      </section>
    </div>
  )
}
