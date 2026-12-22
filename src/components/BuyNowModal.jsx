import { useEffect, useMemo, useRef, useState } from 'react'
import CheckoutPolicyLinks from './CheckoutPolicyLinks'
import {
  createClickId,
  fetchCSPaymentPortal,
  fetchCSSubStatus,
  initiateCSPaymentRedirect,
  CS_SERVICE_PACK,
} from '../api/paymentPortal'
import { lookupPincode } from '../api/pincodeLookup'

const LS_KEY = 'gj-buyer-details'

function normalizeMobile(v = '') { return String(v).replace(/\D/g, '').slice(0, 10) }
function normalizePincode(v = '') { return String(v).replace(/\D/g, '').slice(0, 6) }
function isValidMobile(v = '') { return /^[6-9]\d{9}$/.test(v) }
function fmt(n) {
  const num = Number(n)
  return Number.isFinite(num) ? `₹${num.toLocaleString('en-IN')}` : `₹${n}`
}

function loadSaved() {
  try { return JSON.parse(localStorage.getItem(LS_KEY) || '{}') } catch { return {} }
}
function saveBuyer(data) {
  try { localStorage.setItem(LS_KEY, JSON.stringify(data)) } catch { /* ignore */ }
}

const EMPTY = { name: '', mobile: '', email: '', address: '', city: '', state: '', pincode: '' }

export default function BuyNowModal({
  open,
  productName = '',
  productBasePrice = 0,
  energyLabel = null,
  energyPrice = 0,
  certLabel = null,
  certPrice = 0,
  qty = 1,
  initialMobile = '',
  onClose,
  onComplete,
}) {
  // step: form | checking | confirm | active | redirecting
  const [step, setStep] = useState('form')
  const [form, setForm] = useState(EMPTY)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [pinStatus, setPinStatus] = useState('') // '' | 'looking' | 'ok' | 'fail'
  const portalRef = useRef(null)
  const pinTimerRef = useRef(null)

  const safeBase   = useMemo(() => Math.max(0, Number(productBasePrice) || 0), [productBasePrice])
  const safeEnergy = useMemo(() => Math.max(0, Number(energyPrice) || 0), [energyPrice])
  const safeCert   = useMemo(() => Math.max(0, Number(certPrice) || 0), [certPrice])
  const safeQty    = useMemo(() => Math.max(1, Number(qty) || 1), [qty])
  const grandTotal = useMemo(() => (safeBase + safeEnergy + safeCert) * safeQty, [safeBase, safeEnergy, safeCert, safeQty])

  // Reset + prefill from localStorage on open
  useEffect(() => {
    if (!open) return undefined
    const saved = loadSaved()
    const merged = {
      ...EMPTY,
      ...saved,
      mobile: normalizeMobile(saved.mobile || initialMobile),
    }
    setForm(merged)
    setError('')
    setLoading(false)
    setPinStatus(merged.city && merged.state ? 'ok' : '')
    portalRef.current = null
    setStep('form')
    return undefined
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  // Auto-lookup pincode when 6 digits entered
  useEffect(() => {
    if (step !== 'form') return undefined
    const pin = form.pincode
    if (!/^\d{6}$/.test(pin)) {
      if (pin.length < 6) setPinStatus('')
      return undefined
    }
    clearTimeout(pinTimerRef.current)
    setPinStatus('looking')
    pinTimerRef.current = setTimeout(async () => {
      try {
        const place = await lookupPincode(pin)
        setForm(f => ({ ...f, city: place.city, state: place.state }))
        setPinStatus('ok')
        setError('')
      } catch {
        setForm(f => ({ ...f, city: '', state: '' }))
        setPinStatus('fail')
      }
    }, 350)
    return () => clearTimeout(pinTimerRef.current)
  }, [form.pincode, step])

  // subStatus + portal check
  useEffect(() => {
    if (step !== 'checking') return undefined
    let cancelled = false
    setLoading(true)
    setError('')
    const msisdn = normalizeMobile(form.mobile)

    Promise.all([
      fetchCSPaymentPortal({ clickId: createClickId() }),
      fetchCSSubStatus({ mobile: msisdn }),
    ])
      .then(([portal, sub]) => {
        if (cancelled) return
        portalRef.current = portal
        setLoading(false)
        setStep(String(sub?.status).toUpperCase() === 'ACTIVE' ? 'active' : 'confirm')
      })
      .catch((err) => {
        if (cancelled) return
        setLoading(false)
        setError(err.message || 'Could not reach payment server')
        setStep('form')
      })

    return () => { cancelled = true }
  }, [step, form.mobile])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => { if (e.key === 'Escape' && !loading && step !== 'redirecting') onClose?.() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, loading, step, onClose])

  if (!open) return null

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }))

  const submitForm = (e) => {
    e.preventDefault()
    if (form.name.trim().length < 2)        { setError('Enter your full name'); return }
    if (!isValidMobile(form.mobile))         { setError('Enter a valid 10-digit mobile number'); return }
    if (form.address.trim().length < 5)      { setError('Enter your address'); return }
    if (!/^\d{6}$/.test(form.pincode))       { setError('Enter a valid 6-digit pincode'); return }
    if (pinStatus === 'looking')             { setError('Please wait, looking up pincode…'); return }
    if (form.city.trim().length < 2)         { setError('Enter your city'); return }
    if (form.state.trim().length < 2)        { setError('Enter your state'); return }
    setError('')
    saveBuyer({ name: form.name.trim(), mobile: form.mobile, email: form.email.trim(), address: form.address.trim(), city: form.city.trim(), state: form.state.trim(), pincode: form.pincode })
    setStep('checking')
  }

  const confirmOrder = (e) => {
    e.preventDefault()
    const clickId = portalRef.current?.clickId
    if (!clickId) { setError('Session expired. Please try again.'); setStep('form'); return }
    setStep('redirecting')
    try {
      initiateCSPaymentRedirect({
        mobile: normalizeMobile(form.mobile),
        email: form.email.trim(),
        clickId,
        servicePack: CS_SERVICE_PACK,
        amount: String(grandTotal),
      })
      onComplete?.({ mobile: form.mobile, amount: String(grandTotal) })
    } catch (err) {
      setError(err.message || 'Payment initiation failed')
      setStep('confirm')
    }
  }

  return (
    <div
      className="bn-modal-overlay"
      role="presentation"
      onClick={() => !loading && step !== 'redirecting' && onClose?.()}
    >
      <div
        className="bn-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="bn-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="bn-modal-close"
          aria-label="Close"
          disabled={loading || step === 'redirecting'}
          onClick={onClose}
        >
          <i className="fa-solid fa-xmark" />
        </button>

        <h2 id="bn-modal-title" className="bn-modal-title">
          {step === 'form'        && 'Your Details'}
          {step === 'checking'    && 'Verifying…'}
          {step === 'confirm'     && 'Order Summary'}
          {step === 'active'      && 'Already Subscribed'}
          {step === 'redirecting' && 'Redirecting to Payment…'}
        </h2>

        {productName && (step === 'form' || step === 'confirm') ? (
          <p className="bn-modal-sub">{productName}</p>
        ) : null}

        {/* ── Step: form ── */}
        {step === 'form' && (
          <form className="bn-modal-form" onSubmit={submitForm}>

            <label className="bn-field" htmlFor="bn-name">
              Full name
              <input
                id="bn-name"
                className="bn-input"
                type="text"
                autoComplete="name"
                placeholder="Your full name"
                value={form.name}
                onChange={(e) => { set('name', e.target.value); if (error) setError('') }}
                disabled={loading}
                autoFocus
              />
            </label>

            <label className="bn-field" htmlFor="bn-mobile">
              Mobile number
              <div className="bn-mobile-row">
                <span className="bn-prefix">+91</span>
                <input
                  id="bn-mobile"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  placeholder="10-digit number"
                  value={form.mobile}
                  onChange={(e) => { set('mobile', normalizeMobile(e.target.value)); if (error) setError('') }}
                  disabled={loading}
                />
              </div>
            </label>

            <label className="bn-field" htmlFor="bn-email">
              Email <span style={{ fontWeight: 400, opacity: 0.6 }}>(optional)</span>
              <input
                id="bn-email"
                className="bn-input"
                type="email"
                autoComplete="email"
                placeholder="you@email.com"
                value={form.email}
                onChange={(e) => { set('email', e.target.value); if (error) setError('') }}
                disabled={loading}
              />
            </label>

            <label className="bn-field" htmlFor="bn-address">
              Address
              <textarea
                id="bn-address"
                className="bn-textarea"
                rows={2}
                autoComplete="street-address"
                placeholder="House / flat, street, landmark"
                value={form.address}
                onChange={(e) => { set('address', e.target.value); if (error) setError('') }}
                disabled={loading}
              />
            </label>

            <label className="bn-field" htmlFor="bn-pincode">
              Pincode
              <input
                id="bn-pincode"
                className="bn-input"
                type="tel"
                inputMode="numeric"
                autoComplete="postal-code"
                placeholder="6-digit pincode"
                value={form.pincode}
                onChange={(e) => { set('pincode', normalizePincode(e.target.value)); if (error) setError('') }}
                disabled={loading}
              />
              {pinStatus === 'looking' && <span className="bn-hint">Finding city &amp; state…</span>}
              {pinStatus === 'ok' && form.city && <span className="bn-hint bn-hint--ok">✓ {form.city}, {form.state}</span>}
              {pinStatus === 'fail' && <span className="bn-hint" style={{ color: 'var(--rt-red)' }}>Pincode not found — enter city &amp; state manually</span>}
            </label>

            <div className="bn-field-row">
              <label className="bn-field" htmlFor="bn-city">
                City
                <input
                  id="bn-city"
                  className="bn-input"
                  type="text"
                  autoComplete="address-level2"
                  placeholder="City"
                  value={form.city}
                  onChange={(e) => { set('city', e.target.value); if (error) setError('') }}
                  disabled={loading}
                  readOnly={pinStatus === 'ok'}
                />
              </label>
              <label className="bn-field" htmlFor="bn-state">
                State
                <input
                  id="bn-state"
                  className="bn-input"
                  type="text"
                  autoComplete="address-level1"
                  placeholder="State"
                  value={form.state}
                  onChange={(e) => { set('state', e.target.value); if (error) setError('') }}
                  disabled={loading}
                  readOnly={pinStatus === 'ok'}
                />
              </label>
            </div>

            {error ? <p className="bn-error">{error}</p> : null}

            <CheckoutPolicyLinks preface="By continuing, you agree to our" />

            <button type="submit" className="pd-btn pd-btn-solid bn-submit" disabled={loading}>
              Continue to Payment
            </button>
          </form>
        )}

        {/* ── Step: checking ── */}
        {step === 'checking' && (
          <div className="bn-done">
            <p className="bn-modal-sub">Checking your details…</p>
          </div>
        )}

        {/* ── Step: confirm ── */}
        {step === 'confirm' && (
          <form className="bn-plans" onSubmit={confirmOrder}>
            <div className="bn-meta">
              <p><span>Name</span>{form.name}</p>
              <p><span>Mobile</span>+91 {form.mobile}</p>
              {form.email.trim() ? <p><span>Email</span>{form.email.trim()}</p> : null}
              <p><span>Address</span>{form.address}, {form.city}, {form.state} — {form.pincode}</p>
              <p><span>Product</span>{productName}</p>
              <p><span>Price</span>{fmt(safeBase)}</p>
              {energyLabel ? (
                <p><span>Energisation</span>{energyLabel}{safeEnergy > 0 ? ` (+${fmt(safeEnergy)})` : ''}</p>
              ) : null}
              {certLabel ? (
                <p><span>Certification</span>{certLabel}{safeCert > 0 ? ` (+${fmt(safeCert)})` : ''}</p>
              ) : null}
              {safeQty > 1 ? <p><span>Qty</span>{safeQty}</p> : null}
              <p className="bn-meta-total"><span>Total</span>{fmt(grandTotal)}</p>
            </div>

            {error ? <p className="bn-error">{error}</p> : null}

            <button type="submit" className="pd-btn pd-btn-solid bn-submit" disabled={loading}>
              Pay {fmt(grandTotal)}
            </button>
            <button
              type="button"
              className="pd-btn pd-btn-outline bn-submit"
              disabled={loading}
              onClick={() => setStep('form')}
            >
              Edit details
            </button>
          </form>
        )}

        {/* ── Step: active ── */}
        {step === 'active' && (
          <div className="bn-done">
            <p className="bn-done-msg">
              Your number <strong>+91 {form.mobile}</strong> already has an active subscription.
            </p>
            <button type="button" className="pd-btn pd-btn-solid bn-submit" onClick={onClose}>
              Close
            </button>
          </div>
        )}

        {/* ── Step: redirecting ── */}
        {step === 'redirecting' && (
          <div className="bn-done">
            <p className="bn-modal-sub">Please wait, redirecting you to the payment gateway…</p>
          </div>
        )}
      </div>
    </div>
  )
}
