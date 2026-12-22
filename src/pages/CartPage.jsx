import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  energyAddOnForChoice,
  energyOptionLabelForChoice,
  useCart,
} from '../context/CartContext'
import { getProductThumb } from '../data/productThumb'
import { OPEN_BOX_DELIVERY_TEXT, showsOpenBoxDelivery } from '../data/openBoxDelivery'
import { CURATED_PUJA_BY_SLUG } from '../data/curatedPujas'
import BuyNowModal from '../components/BuyNowModal'
import OnDemandModal from '../components/OnDemandModal'
import CheckoutPolicyLinks from '../components/CheckoutPolicyLinks'
import ShareProduct from '../components/ShareProduct'
import { onBrandLogoFallback } from '../data/brand'

function canOfferEnergization(item) {
  if (CURATED_PUJA_BY_SLUG[item.slug]) return false
  if (item.allowsEnergization === false) return false
  if (item.allowsEnergization === true) return true
  return !CURATED_PUJA_BY_SLUG[item.slug]
}

function hasEnergyChoice(item) {
  return item.energyChoice === 'energized'
    || item.energyChoice === 'blessed'
    || item.energyChoice === 'none'
}

function displayOptions(item) {
  return (item.options || []).filter((opt) => !/^Energisation:/i.test(String(opt)))
}

export default function CartPage() {
  const {
    items,
    updateQuantity,
    updateEnergization,
    removeItem,
    clearCart,
    count,
    subtotal,
  } = useCart()

  const [payOpen, setPayOpen] = useState(false)
  const [onDemandOpen, setOnDemandOpen] = useState(false)

  const orderLabel = items.length === 1
    ? items[0].name
    : `Cart order (${items.length} items)`

  const startCheckout = () => {
    if (!(subtotal > 0)) return
    if (subtotal > 5000) {
      setOnDemandOpen(true)
      return
    }
    setPayOpen(true)
  }

  const closePayModal = () => {
    setPayOpen(false)
  }

  if (!items.length && !payOpen) {
    return (
      <section className="pd-cart-page">
        <h1>Your Cart</h1>
        <p className="pd-cart-empty">Your cart is empty.</p>
        <div className="pd-cart-empty-actions">
          <Link to="/rudraksha" className="pd-btn pd-btn-solid">Shop Rudraksha</Link>
          <Link to="/p/natural-jyotish-gemstones" className="pd-btn pd-btn-outline">Shop Gemstones</Link>
        </div>
      </section>
    )
  }

  return (
    <section className="pd-cart-page">
      <div className="pd-cart-head">
        <h1>Your Cart ({count})</h1>
        <button type="button" className="pd-link-btn" onClick={clearCart}>Clear cart</button>
      </div>

      <div className="pd-cart-list">
        {items.map((item, index) => {
          const lineTotal = Number(item.unitPrice) * Number(item.quantity || 1)
          const showOpenBox = showsOpenBoxDelivery(item.unitPrice, {
            slug: item.slug,
            mainprodtype: item.mainprodtype,
            openBoxEligible: item.openBoxEligible,
          })
          const isLast = index === items.length - 1
          const base = item.baseUnitPrice > 0 ? item.baseUnitPrice : item.unitPrice
          const blessedAdd = energyAddOnForChoice(base, 'blessed')
          const offerEnergy = canOfferEnergization(item)
          const energySet = hasEnergyChoice(item)
          const opts = displayOptions(item)

          return (
            <article className={`pd-cart-row${isLast ? ' pd-cart-row--checkout' : ''}`} key={item.lineKey}>
              <div className="pd-cart-row-main">
                <Link to={`/${item.slug}`} className="pd-cart-thumb">
                  <img
                    src={getProductThumb(item.slug, item.image)}
                    alt={item.name}
                    onError={onBrandLogoFallback}
                  />
                </Link>
                <div className="pd-cart-info">
                  <Link to={`/${item.slug}`} className="pd-cart-name">{item.name}</Link>

                  {opts.length > 0 ? (
                    <ul className="pd-cart-options">
                      {opts.map((opt) => <li key={opt}>{opt}</li>)}
                    </ul>
                  ) : null}

                  {offerEnergy && energySet ? (
                    <div className="pd-cart-attr">
                      <label className="pd-cart-attr-label" htmlFor={`energy-${item.lineKey}`}>
                        Energisation
                      </label>
                      <select
                        id={`energy-${item.lineKey}`}
                        className="pd-cart-attr-select"
                        value={item.energyChoice || 'energized'}
                        onChange={(e) => updateEnergization(item.lineKey, e.target.value)}
                      >
                        <option value="energized">
                          {energyOptionLabelForChoice(base, 'energized')}
                        </option>
                        <option value="blessed">
                          Blessed (+₹{blessedAdd.toLocaleString('en-IN')})
                        </option>
                      </select>
                    </div>
                  ) : null}

                  {showOpenBox ? (
                    <p className="pd-open-box-note pd-open-box-note--cart">{OPEN_BOX_DELIVERY_TEXT}</p>
                  ) : null}

                  <div className="pd-qty-wrap pd-cart-qty">
                    <p className="pd-selection-heading">Quantity</p>
                    <div className="pd-qty">
                      <button
                        type="button"
                        className="pd-qty-btn"
                        aria-label="Decrease quantity"
                        onClick={() => updateQuantity(item.lineKey, Math.max(1, (Number(item.quantity) || 1) - 1))}
                      >
                        <i className="fa-solid fa-minus" />
                      </button>
                      <input
                        type="text"
                        readOnly
                        value={Number(item.quantity) || 1}
                        aria-label="Quantity"
                      />
                      <button
                        type="button"
                        className="pd-qty-btn"
                        aria-label="Increase quantity"
                        onClick={() => updateQuantity(item.lineKey, (Number(item.quantity) || 1) + 1)}
                      >
                        <i className="fa-solid fa-plus" />
                      </button>
                    </div>
                  </div>
                </div>
                <div className="pd-cart-side">
                  {lineTotal > 0 ? (
                    <p className="pd-cart-price">₹{lineTotal.toLocaleString('en-IN')}</p>
                  ) : null}
                  <div className="pd-cart-side-actions">
                    <ShareProduct slug={item.slug} title={item.name} />
                    <button
                      type="button"
                      className="pd-link-btn"
                      onClick={() => removeItem(item.lineKey)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>

              {offerEnergy && !energySet ? (
                <aside className="pd-cart-suggest" aria-label="Suggested add-on">
                  <p className="pd-cart-suggest-eyebrow">Suggested for you</p>
                  <p className="pd-cart-suggest-title">Add energisation to this item</p>
                  <p className="pd-cart-suggest-copy">
                    Recommended before shipping — pick free Energized, or Blessed for deeper Vedic charging.
                  </p>
                  <div className="pd-cart-suggest-actions">
                    <button
                      type="button"
                      className="pd-cart-suggest-btn"
                      onClick={() => updateEnergization(item.lineKey, 'energized')}
                    >
                      Add Energized <span>Free</span>
                    </button>
                    <button
                      type="button"
                      className="pd-cart-suggest-btn pd-cart-suggest-btn--accent"
                      onClick={() => updateEnergization(item.lineKey, 'blessed')}
                    >
                      Add Blessed <span>+₹{blessedAdd.toLocaleString('en-IN')}</span>
                    </button>
                  </div>
                </aside>
              ) : null}

              {isLast ? (
                <div className="pd-cart-summary">
                  {subtotal > 0 ? (
                    <p className="pd-cart-subtotal">
                      Subtotal: ₹{subtotal.toLocaleString('en-IN')}
                    </p>
                  ) : null}
                  <button
                    type="button"
                    className={`pd-btn pd-btn-solid${!(subtotal > 0) ? ' is-disabled' : ''}`}
                    disabled={!(subtotal > 0)}
                    onClick={startCheckout}
                  >
                    Proceed to Checkout
                  </button>
                  <CheckoutPolicyLinks className="pd-cart-policy" />
                  <Link to="/" className="pd-link-btn">Continue Shopping</Link>
                </div>
              ) : null}
            </article>
          )
        })}
      </div>

      <OnDemandModal
        open={onDemandOpen}
        productName={orderLabel}
        onClose={() => setOnDemandOpen(false)}
      />

      <BuyNowModal
        open={payOpen}
        productName={orderLabel}
        productBasePrice={subtotal}
        energyLabel={null}
        energyPrice={0}
        certLabel={null}
        certPrice={0}
        qty={1}
        initialMobile=""
        onClose={closePayModal}
        onComplete={() => {
          clearCart()
          closePayModal()
        }}
      />
    </section>
  )
}
