import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

/**
 * Sign-in / register gate before checkout.
 * Uses the existing mobile account flow (create on first visit, restore on return).
 */
export default function AuthRequiredModal({
  open,
  title = 'Sign in to continue',
  subtitle = 'Create an account or sign in with your mobile number before checkout.',
  accountReturnTo = '/cart',
  onClose,
  onSuccess,
}) {
  const { login, isLoggedIn } = useAuth()
  const [fullName, setFullName] = useState('')
  const [mobile, setMobile] = useState('')
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!open) return undefined
    setError('')
    setLoading(false)
    return undefined
  }, [open])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape' && !loading) onClose?.()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, loading, onClose])

  // Session already present — continue checkout without showing the form again.
  useEffect(() => {
    if (open && isLoggedIn) onSuccess?.()
  }, [open, isLoggedIn, onSuccess])

  if (!open || isLoggedIn) return null

  const onSubmit = (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    const result = login({ fullName, mobile, email })
    setLoading(false)
    if (!result.ok) {
      setError(result.error || 'Could not sign in')
      return
    }
    onSuccess?.(result)
  }

  return (
    <div
      className="bn-modal-overlay"
      role="presentation"
      onClick={() => !loading && onClose?.()}
    >
      <div
        className="bn-modal bn-modal--auth"
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-gate-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="bn-modal-close"
          aria-label="Close"
          disabled={loading}
          onClick={onClose}
        >
          <i className="fa-solid fa-xmark" />
        </button>

        <h2 id="auth-gate-title" className="bn-modal-title">{title}</h2>
        <p className="bn-modal-sub">{subtitle}</p>

        <form className="bn-modal-form" onSubmit={onSubmit}>
          <label className="bn-field" htmlFor="auth-gate-name">
            Full name
            <input
              id="auth-gate-name"
              className="bn-input"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Your name"
              autoComplete="name"
              disabled={loading}
            />
          </label>

          <label className="bn-field" htmlFor="auth-gate-mobile">
            Mobile number
            <div className="bn-mobile-row">
              <span className="bn-prefix">+91</span>
              <input
                id="auth-gate-mobile"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                placeholder="10-digit number"
                value={mobile}
                onChange={(e) => {
                  setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))
                  if (error) setError('')
                }}
                required
                disabled={loading}
                autoFocus
              />
            </div>
          </label>

          <label className="bn-field" htmlFor="auth-gate-email">
            Email <span className="bn-hint">(optional)</span>
            <input
              id="auth-gate-email"
              className="bn-input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              autoComplete="email"
              disabled={loading}
            />
          </label>

          {error ? <p className="bn-error">{error}</p> : null}

          <button
            type="submit"
            className="pd-btn pd-btn-solid bn-submit"
            disabled={loading}
          >
            {loading ? 'Signing in…' : 'Sign in / Create account'}
          </button>

          <p className="bn-hint">
            First time? We create your account automatically. Returning customers get their
            saved cart, wishlist, and address restored.
          </p>

          <p className="bn-hint">
            Prefer the full account page?{' '}
            <Link
              to="/account"
              state={{ next: accountReturnTo }}
              onClick={onClose}
            >
              Go to My Account
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}
