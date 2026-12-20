import { useEffect } from 'react'
import { COMPANY_PHONE, COMPANY_PHONE_HREF } from '../data/brand'

export default function OnDemandModal({ open, productName = '', onClose }) {
  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => { if (e.key === 'Escape') onClose?.() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="bn-modal-overlay" role="presentation" onClick={onClose}>
      <div
        className="bn-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="od-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="bn-modal-close" aria-label="Close" onClick={onClose}>
          <i className="fa-solid fa-xmark" />
        </button>

        <div className="bn-done">
          <div style={{ fontSize: '2rem', textAlign: 'center' }}>📞</div>
          <h2 id="od-title" className="bn-modal-title" style={{ textAlign: 'center' }}>
            On Demand Product
          </h2>
          {productName ? (
            <p className="bn-modal-sub" style={{ textAlign: 'center' }}>{productName}</p>
          ) : null}
          <p style={{ fontSize: '0.93rem', lineHeight: 1.55, textAlign: 'center', color: 'var(--rt-ink)' }}>
            If you want to buy this product, please contact us. Our support team will assist you personally with your order.
          </p>
          <a
            className="pd-btn pd-btn-solid bn-submit"
            href={COMPANY_PHONE_HREF}
            style={{ textAlign: 'center', marginTop: '4px' }}
          >
            <i className="fa-solid fa-phone" style={{ marginRight: '6px' }} />
            Contact Us — {COMPANY_PHONE}
          </a>
          <button
            type="button"
            className="pd-btn pd-btn-outline bn-submit"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
