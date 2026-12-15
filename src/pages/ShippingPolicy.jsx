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

export default function ShippingPolicy() {
  return (
    <div className="legal-page">
      <div className="rc-page-header">
        <div className="rc-page-header-inner">
          <div className="rc-header-left">
            <nav aria-label="Breadcrumb">
              <ol className="rc-breadcrumb">
                <li><Link to="/">Home</Link></li>
                <li className="active"><span>Shipping Policy</span></li>
              </ol>
            </nav>
            <h1 className="rc-page-title">Shipping Policy</h1>
            <p className="rc-page-desc">Effective Date: 15 December 2026</p>
          </div>
        </div>
      </div>

      <section className="legal-section">
        <article className="legal-card">
          <p>
            At {BRAND_NAME}, we aim to ensure that your orders are processed and shipped smoothly.
            Please review our Shipping Policy to understand our order processing, shipping and
            damaged-package procedures.
          </p>

          <h2>1. Order Processing</h2>
          <p>
            All orders are processed after successful receipt and confirmation of payment.
          </p>
          <p>
            Products will be shipped immediately after the payment has been received and confirmed.
          </p>
          <p>
            For payments made through cheque or bank transfer, order processing will begin once the
            payment has been successfully cleared.
          </p>

          <h2>2. Shipping and Delivery</h2>
          <p>
            Once your payment is confirmed, your order will be prepared and dispatched for delivery.
          </p>
          <p>
            The delivery process will be handled through the applicable delivery partner or postal
            service.
          </p>
          <p>
            Delivery timelines may vary depending on the destination and the delivery service being
            used.
          </p>

          <h2>3. Damaged Products or Packages</h2>
          <p>
            Customers are requested to inspect their packages immediately upon receipt.
          </p>
          <p>
            If an item or package is received in a damaged condition, customers must immediately
            file a damage claim with the respective delivery partner or postal service.
          </p>
          <p>Please note that delayed claims may not be accepted.</p>
          <p>
            {BRAND_NAME} will consider a replacement or refund only when the damage has been
            reported promptly upon receipt of the package.
          </p>
          <p>
            Once the claim is appropriately raised, we will coordinate the applicable replacement or
            refund process and take care of further insurance-related procedures, wherever
            applicable.
          </p>

          <h2>4. Lost Shipments</h2>
          <p>
            A package will be considered lost if it has not arrived within 6 weeks from the date the
            order was placed.
          </p>
          <p>
            If your package has not arrived within this period, please contact our customer support
            team for assistance.
          </p>

          <h2>5. Shipping Charges</h2>
          <p>
            Applicable shipping charges, if any, will be communicated or displayed during the
            checkout process.
          </p>
          <p>
            Please note that shipping charges are excluded from refunds under our{' '}
            <Link to="/refund-policy">Return and Refund Policy</Link>.
          </p>

          <h2>6. Contact Us</h2>
          <p>
            For any questions or concerns regarding your shipment, please contact us:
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
