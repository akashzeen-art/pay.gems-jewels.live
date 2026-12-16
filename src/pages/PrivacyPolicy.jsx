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

export default function PrivacyPolicy() {
  return (
    <div className="legal-page">
      <div className="rc-page-header">
        <div className="rc-page-header-inner">
          <div className="rc-header-left">
            <nav aria-label="Breadcrumb">
              <ol className="rc-breadcrumb">
                <li><Link to="/">Home</Link></li>
                <li className="active"><span>Privacy Policy</span></li>
              </ol>
            </nav>
            <h1 className="rc-page-title">Privacy Policy</h1>
            <p className="rc-page-desc">Effective Date: 15th December 2026</p>
          </div>
        </div>
      </div>

      <section className="legal-section">
        <article className="legal-card">
          <p>
            At {BRAND_NAME}, we respect your privacy and are committed to protecting the personal
            information you share with us. This Privacy Policy explains how we collect, use,
            process, store and protect your personal information when you visit or make a purchase
            through our website.
          </p>

          <h2>1. Information We Collect</h2>
          <p>
            Personal data refers to any information that relates to an identified or identifiable
            individual.
          </p>
          <p>
            Depending on your interaction with our website, we may collect the following
            information:
          </p>
          <ul className="legal-list">
            <li>Name.</li>
            <li>Age and date of birth, where provided.</li>
            <li>Billing and delivery address.</li>
            <li>Telephone number.</li>
            <li>Email address.</li>
            <li>IP address.</li>
            <li>Website usage and browsing information.</li>
            <li>Order and transaction-related information.</li>
          </ul>
          <p>
            Information that cannot reasonably be linked to an identifiable individual, such as
            anonymised data, is not considered personal data.
          </p>

          <h2>2. How We Use Your Information</h2>
          <p>
            We process personal information only for specific and legitimate business purposes,
            including:
          </p>
          <ul className="legal-list">
            <li>Processing and managing customer orders.</li>
            <li>Verifying payments and transactions.</li>
            <li>Arranging product shipping and delivery.</li>
            <li>Responding to customer enquiries and support requests.</li>
            <li>Maintaining website functionality.</li>
            <li>Improving our website and customer experience.</li>
            <li>Complying with applicable legal and regulatory requirements.</li>
          </ul>

          <h2>3. Data Protection and Sharing</h2>
          <p>
            We are committed to maintaining the confidentiality and security of customer
            information.
          </p>
          <p>We do not sell or commercially distribute customers&apos; personal information.</p>
          <p>
            Personal information may be processed by relevant service providers, such as payment
            processors and delivery partners, where necessary to complete transactions and fulfil
            orders. Information may also be disclosed where required by applicable law or legal
            obligations.
          </p>
          <p>
            We take reasonable measures to protect personal data against unauthorised access,
            misuse, alteration or disclosure.
          </p>

          <h2>4. Data Storage and Retention</h2>
          <p>
            We retain personal information only for as long as necessary to fulfil the purpose for
            which it was collected.
          </p>
          <p>
            Once the purpose of processing is completed and there is no legitimate reason to retain
            the information, we take appropriate steps to delete it.
          </p>
          <p>
            However, certain information may be retained for specific periods where necessary to:
          </p>
          <ul className="legal-list">
            <li>Comply with applicable under jurisdiction of Indian Law and regulations.</li>
            <li>Maintain business and transaction records.</li>
            <li>Resolve disputes.</li>
            <li>Establish, exercise or defend legal claims.</li>
          </ul>

          <h2>5. Cookies and Local Storage</h2>
          <p>
            Our website uses cookies and may use browser local storage to support website
            functionality and improve the browsing experience.
          </p>
          <p>
            Cookies are small text files stored in your browser when you visit a website.
          </p>
          <p>These technologies may be used to support features such as:</p>
          <ul className="legal-list">
            <li>Shopping cart functionality.</li>
            <li>Wishlist features.</li>
            <li>Website preferences.</li>
            <li>Payment and checkout processes.</li>
            <li>General website performance.</li>
          </ul>
          <p>
            You can manage, restrict or delete cookies through your browser settings.
          </p>
          <p>
            Please note that disabling cookies or local storage may affect the functionality of
            certain website features.
          </p>

          <h2>6. Third-Party Services</h2>
          <p>
            Our website may use third-party services to facilitate payments, deliveries and other
            operational activities.
          </p>
          <p>
            These third-party providers may process relevant information in accordance with their
            own privacy policies and applicable legal requirements.
          </p>
          <p>
            Customers are encouraged to review the privacy policies of such service providers where
            applicable.
          </p>

          <h2>7. Changes to This Privacy Policy</h2>
          <p>
            {BRAND_NAME} reserves the right to update or modify this Privacy Policy when necessary.
          </p>
          <p>
            Any changes will be published on this page. Customers are encouraged to review this
            policy periodically.
          </p>

          <h2>8. Contact Us</h2>
          <p>
            If you have any questions, concerns or requests regarding your personal information or
            this Privacy Policy, please contact us:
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
