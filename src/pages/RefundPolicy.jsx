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

export default function RefundPolicy() {
  return (
    <div className="legal-page">
      <div className="rc-page-header">
        <div className="rc-page-header-inner">
          <div className="rc-header-left">
            <nav aria-label="Breadcrumb">
              <ol className="rc-breadcrumb">
                <li><Link to="/">Home</Link></li>
                <li className="active"><span>Return and Refund Policy</span></li>
              </ol>
            </nav>
            <h1 className="rc-page-title">Return and Refund Policy</h1>
            <p className="rc-page-desc">Effective Date: 15 December 2026</p>
          </div>
        </div>
      </div>

      <section className="legal-section">
        <article className="legal-card">
          <p>
            At {BRAND_NAME}, customer satisfaction is important to us. We offer a 7-day return
            policy to ensure that customers have sufficient time to review their purchased products
            after delivery.
          </p>
          <p>
            Please read the following policy carefully before requesting a return or refund.
          </p>

          <h2>1. Return Period</h2>
          <p>
            {BRAND_NAME} offers a 7-day return policy starting from the date you receive your order.
          </p>
          <p>
            Customers can request a return within 7 days of receiving the product.
          </p>

          <h2>2. Refund Eligibility</h2>
          <p>
            Customers are eligible for a full refund of the product price for items returned within
            the applicable 7-day return period.
          </p>
          <p>
            We offer this return facility without requiring customers to provide a specific reason
            for returning the product.
          </p>
          <p>
            Please note that shipping charges are excluded from the refund amount.
          </p>

          <h2>3. Damaged Products</h2>
          <p>
            If you receive a damaged product or package, you must immediately raise a claim with the
            respective delivery partner or postal service upon receipt.
          </p>
          <p>Delayed damage claims may not be accepted.</p>
          <p>
            {BRAND_NAME} will consider a replacement or refund where the damage has been promptly
            reported and the applicable claim has been filed.
          </p>
          <p>
            We will coordinate the further replacement or refund process and handle applicable
            insurance-related matters, wherever required.
          </p>

          <h2>4. Refund Processing</h2>
          <p>
            Once a return or refund request has been reviewed and approved, the applicable refund
            will be processed.
          </p>
          <p>
            Refunds will cover the product price, excluding shipping charges.
          </p>
          <p>
            The time taken for the refunded amount to reflect in your account may depend on the
            payment method and the processing timelines of the respective bank or payment service
            provider.
          </p>

          <h2>5. Shipping Charges</h2>
          <p>
            Original shipping charges are non-refundable and will not be included in the refund
            amount.
          </p>

          <h2>6. How to Request a Return or Refund</h2>
          <p>
            To initiate a return or refund request, customers can contact our support team using the
            contact details provided below.
          </p>
          <p>
            Please share your order details and relevant information so that our team can assist
            with the request.
          </p>

          <h2>7. Contact Us</h2>
          <p>
            For return, replacement or refund-related assistance, please contact:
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
