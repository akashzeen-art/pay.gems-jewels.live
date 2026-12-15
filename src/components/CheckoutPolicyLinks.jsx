import { Link } from 'react-router-dom'

const DEFAULT_LINKS = [
  { to: '/shipping-policy', label: 'Shipping' },
  { to: '/refund-policy', label: 'Returns & Refunds' },
  { to: '/cancellation-policy', label: 'Cancellation' },
  { to: '/privacy-policy', label: 'Privacy' },
  { to: '/terms-of-sale', label: 'Terms' },
]

/**
 * Compact policy links for checkout / order confirmation.
 * Opens in the same tab so customers can read policies before paying.
 */
export default function CheckoutPolicyLinks({
  className = '',
  preface = 'By continuing, you agree to our',
  links = DEFAULT_LINKS,
}) {
  return (
    <nav className={`checkout-policy-links ${className}`.trim()} aria-label="Policies">
      {preface ? <p className="checkout-policy-preface">{preface}</p> : null}
      <ul>
        {links.map((item, i) => (
          <li key={item.to}>
            {i > 0 ? <span className="checkout-policy-sep" aria-hidden="true">·</span> : null}
            <Link to={item.to} target="_blank" rel="noopener noreferrer">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
