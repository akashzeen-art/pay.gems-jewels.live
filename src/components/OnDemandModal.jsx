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
    <div
      className="bn-modal-overlay"
      role="presentation"
      onClick={onClose}
    >
      <div
        className="bn-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="od-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="bn-modal-close"
          aria-label="Close"
          onClick={onClose}
        >
          <i className="fa-solid fa-xmark" />
        </button>

        <div className="bn-done">
          <div style={{ fontSize: '2.2rem', marginBottom: '0.5rem' }}>📞</div>
          <h2 id="od-modal-title" className="bn-modal-title" style={{ marginBottom: '0.5rem' }}>
            On Demand Product
          </h2>
          {productName ? (
            <p className="bn-modal-sub" style={{ marginBottom: '0.75rem' }}>{productName}</p>
          ) : null}
          <p className="bn-done-msg">
            This is a premium on-demand product. Please contact our support team to place your order and we will assist you personally.
          </p>
          <a
            className="pd-btn pd-btn-solid bn-submit"
            href={COMPANY_PHONE_HREF}
            style={{ display: 'block', textAlign: 'center', marginTop: '1rem' }}
          >
            <i className="fa-solid fa-phone" style={{ marginRight: '0.4rem' }} />
            Call Support — {COMPANY_PHONE}
          </a>
          <button
            type="button"
            className="pd-btn pd-btn-outline bn-submit"
            style={{ marginTop: '0.5rem' }}
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
