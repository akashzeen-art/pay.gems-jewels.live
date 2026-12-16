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

export default function CancellationPolicy() {
  return (
    <div className="legal-page">
      <div className="rc-page-header">
        <div className="rc-page-header-inner">
          <div className="rc-header-left">
            <nav aria-label="Breadcrumb">
              <ol className="rc-breadcrumb">
                <li><Link to="/">Home</Link></li>
                <li className="active"><span>Cancellation Policy</span></li>
              </ol>
            </nav>
            <h1 className="rc-page-title">Cancellation Policy</h1>
            <p className="rc-page-desc">Effective Date: 15th December 2026</p>
          </div>
        </div>
      </div>

      <section className="legal-section">
        <article className="legal-card">
          <p>
            At {BRAND_NAME}, we aim to provide a smooth and convenient shopping experience. This
            Cancellation Policy explains how customers can request the cancellation of their orders.
          </p>

          <h2>1. Order Cancellation</h2>
          <p>
            Customers who wish to cancel an order are requested to contact our customer support team
            as soon as possible after placing the order.
          </p>
          <p>
            Cancellation requests will be reviewed based on the current order processing and
            shipment status.
          </p>

          <h2>2. Cancellation Before Shipment</h2>
          <p>
            Customers may request cancellation before their order has been shipped.
          </p>
          <p>
            If the cancellation request is accepted before dispatch, the order will be cancelled and
            the applicable refund will be initiated if payment has already been received.
          </p>

          <h2>3. Cancellation After Shipment</h2>
          <p>
            Once an order has been shipped, it may no longer be eligible for cancellation.
          </p>
          <p>
            In such cases, customers may refer to our{' '}
            <Link to="/refund-policy">Return and Refund Policy</Link>, which provides a 48 hours
            return facility from the date of receipt of the product.
          </p>

          <h2>4. Refund for Cancelled Orders</h2>
          <p>
            If an order is successfully cancelled before shipment and payment has already been made,
            the applicable refund will be processed.
          </p>
          <p>
            The time required for the refund to reflect in the customer&apos;s account may depend on
            the payment method, bank and payment service provider.
          </p>

          <h2>5. How to Request Cancellation</h2>
          <p>
            To request an order cancellation, customers should contact our support team and provide
            their order details.
          </p>
          <p>
            We recommend submitting cancellation requests as early as possible to avoid delays in
            processing.
          </p>

          <h2>6. Contact Us</h2>
          <p>
            For order cancellation requests or assistance, please contact:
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
