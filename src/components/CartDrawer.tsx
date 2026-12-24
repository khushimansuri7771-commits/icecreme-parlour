import React, { useState } from 'react';
import { X, Plus, Minus, ShoppingBag, Trash2, CheckCircle2 } from 'lucide-react';
import { PRODUCTS, type ProductItem } from '../data/snowBitesData';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartQuantities: Record<string, number>;
  onAddToCart: (item: ProductItem) => void;
  onRemoveFromCart: (itemId: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartQuantities,
  onAddToCart,
  onRemoveFromCart,
  onClearCart,
}) => {
  const [orderPlaced, setOrderPlaced] = useState(false);

  if (!isOpen) return null;

  const cartItems = PRODUCTS.filter((p) => (cartQuantities[p.id] || 0) > 0);
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * (cartQuantities[item.id] || 0),
    0
  );

  const handleCheckout = () => {
    setOrderPlaced(true);
    onClearCart();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Your Snow Bites Cart"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 90,
        backgroundColor: 'rgba(74, 44, 42, 0.5)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        justifyContent: 'flex-end',
      }}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '420px',
          height: '100%',
          backgroundColor: '#FFF9F5',
          borderLeft: '3px solid #FFD6E0',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '-12px 0 40px rgba(74, 44, 42, 0.2)',
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '1.25rem 1.5rem',
            borderBottom: '1.5px solid #FFD6E0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: '#FFFFFF',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <ShoppingBag size={22} color="#E83F6F" />
            <h2
              className="font-display"
              style={{ margin: 0, fontSize: '1.3rem', color: '#4A2C2A' }}
            >
              Your Scoop Cart
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              border: '1.5px solid #FFD6E0',
              backgroundColor: '#FFF9F5',
              color: '#4A2C2A',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div style={{ flexGrow: 1, overflowY: 'auto', padding: '1.25rem 1.5rem' }}>
          {orderPlaced ? (
            <div
              className="animate-pop-in"
              style={{
                textAlign: 'center',
                padding: '2.5rem 1rem',
                backgroundColor: '#FFFFFF',
                borderRadius: '22px',
                border: '2px solid #FFD6E0',
              }}
            >
              <CheckCircle2
                size={46}
                color="#E83F6F"
                style={{ margin: '0 auto 0.85rem' }}
              />
              <h3
                className="font-display"
                style={{ margin: '0 0 0.5rem', color: '#4A2C2A' }}
              >
                Demo Order Confirmed!
              </h3>
              <p style={{ color: '#6E4542', fontSize: '0.92rem', margin: '0 0 1.25rem' }}>
                This is a client preview cart. Your selected treats are ready to
                connect to a live checkout or WhatsApp order flow.
              </p>
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  setOrderPlaced(false);
                  onClose();
                }}
              >
                Continue Exploring
              </button>
            </div>
          ) : cartItems.length === 0 ? (
            <div
              style={{
                textAlign: 'center',
                padding: '3rem 1rem',
                color: '#6E4542',
              }}
            >
              <ShoppingBag
                size={44}
                color="#FFD6E0"
                style={{ margin: '0 auto 0.85rem' }}
              />
              <h3
                className="font-display"
                style={{ margin: '0 0 0.4rem', color: '#4A2C2A' }}
              >
                Your cart is empty
              </h3>
              <p style={{ margin: '0 0 1.5rem', fontSize: '0.92rem' }}>
                Add your favourite scoops, sundaes, or milkshakes from our menu!
              </p>
              <a
                href="#menu"
                onClick={onClose}
                className="btn-primary"
              >
                Explore Our Menu
              </a>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {cartItems.map((item) => {
                const qty = cartQuantities[item.id] || 0;
                return (
                  <div
                    key={item.id}
                    style={{
                      display: 'flex',
                      gap: '0.85rem',
                      backgroundColor: '#FFFFFF',
                      borderRadius: '18px',
                      padding: '0.75rem',
                      border: '1.5px solid #FFD6E0',
                      alignItems: 'center',
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{
                        width: '68px',
                        height: '68px',
                        borderRadius: '12px',
                        objectFit: 'cover',
                        flexShrink: 0,
                      }}
                    />
                    <div style={{ flexGrow: 1, minWidth: 0 }}>
                      <div
                        className="font-display"
                        style={{
                          fontWeight: 700,
                          fontSize: '0.98rem',
                          color: '#4A2C2A',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {item.name}
                      </div>
                      <div style={{ fontSize: '0.84rem', color: '#E83F6F', fontWeight: 700 }}>
                        ₹{item.price * qty}{' '}
                        <span style={{ color: '#6E4542', fontWeight: 500 }}>
                          (₹{item.price} each)
                        </span>
                      </div>

                      <div
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                          marginTop: '0.45rem',
                          backgroundColor: '#FFF0F4',
                          borderRadius: '999px',
                          padding: '0.2rem 0.45rem',
                        }}
                      >
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${item.name}`}
                          onClick={() => onRemoveFromCart(item.id)}
                          style={{
                            width: '24px',
                            height: '24px',
                            borderRadius: '50%',
                            border: 'none',
                            backgroundColor: '#FFFFFF',
                            color: '#4A2C2A',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <Minus size={13} />
                        </button>
                        <span style={{ fontWeight: 700, fontSize: '0.86rem' }}>{qty}</span>
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${item.name}`}
                          onClick={() => onAddToCart(item)}
                          style={{
                            width: '24px',
                            height: '24px',
                            borderRadius: '50%',
                            border: 'none',
                            backgroundColor: '#E83F6F',
                            color: '#FFFFFF',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && !orderPlaced && (
          <div
            style={{
              padding: '1.25rem 1.5rem',
              borderTop: '1.5px solid #FFD6E0',
              backgroundColor: '#FFFFFF',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '0.35rem',
              }}
            >
              <span style={{ fontWeight: 600, color: '#6E4542' }}>Demo Subtotal</span>
              <span
                className="font-display"
                style={{ fontSize: '1.4rem', fontWeight: 700, color: '#4A2C2A' }}
              >
                ₹{subtotal}
              </span>
            </div>
            <p style={{ margin: '0 0 1rem', fontSize: '0.78rem', color: '#6E4542' }}>
              * Temporary demo INR pricing for preview purposes.
            </p>

            <div style={{ display: 'flex', gap: '0.65rem' }}>
              <button
                type="button"
                onClick={onClearCart}
                aria-label="Clear cart"
                style={{
                  padding: '0.8rem',
                  borderRadius: '999px',
                  border: '1.5px solid #FFD6E0',
                  backgroundColor: '#FFF9F5',
                  color: '#4A2C2A',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Trash2 size={18} />
              </button>
              <button
                type="button"
                onClick={handleCheckout}
                className="btn-primary"
                style={{ flexGrow: 1 }}
              >
                Place Demo Order
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
