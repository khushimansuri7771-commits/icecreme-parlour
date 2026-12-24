import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';
import { DEMO_CONTACT } from '../data/snowBitesData';

export const ContactSection: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSubmitted(true);
    setName('');
    setPhone('');
    setMessage('');
  };

  return (
    <section
      id="contact"
      style={{
        backgroundColor: '#FFF9F5',
        paddingTop: '5rem',
        paddingBottom: '5.5rem',
      }}
    >
      <div className="section-container">
        <div
          className="reveal"
          style={{
            textAlign: 'center',
            maxWidth: '640px',
            margin: '0 auto 3rem',
          }}
        >
          <span
            style={{
              display: 'inline-block',
              backgroundColor: '#FFD6E0',
              color: '#4A2C2A',
              padding: '0.35rem 0.95rem',
              borderRadius: '999px',
              fontWeight: 700,
              fontSize: '0.82rem',
              marginBottom: '0.85rem',
            }}
          >
            VISIT OR REACH OUT
          </span>
          <h2
            className="font-display"
            style={{
              fontSize: 'clamp(2rem, 3.8vw, 2.85rem)',
              color: '#4A2C2A',
              margin: '0 0 0.75rem',
            }}
          >
            Find Snow Bites in Ujjain
          </h2>
          <p style={{ color: '#6E4542', margin: 0, fontSize: '1.02rem' }}>
            All contact details below are temporary demo placeholders ready to
            be updated with your exact store address.
          </p>
        </div>

        <div
          className="contact-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '2rem',
            alignItems: 'stretch',
          }}
        >
          {/* Left Info + Map Placeholder */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem',
            }}
          >
            <div
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '26px',
                padding: '1.75rem',
                border: '2px solid #FFD6E0',
                boxShadow: 'var(--shadow-card)',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                gap: '1.25rem',
              }}
            >
              <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
                <div
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '14px',
                    backgroundColor: '#FFF0F4',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <MapPin size={20} color="#E83F6F" />
                </div>
                <div>
                  <div style={{ fontWeight: 700, color: '#4A2C2A', fontSize: '0.92rem' }}>
                    Location
                  </div>
                  <div style={{ color: '#6E4542', fontSize: '0.9rem' }}>
                    {DEMO_CONTACT.address}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
                <div
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '14px',
                    backgroundColor: '#FFF0F4',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Phone size={20} color="#E83F6F" />
                </div>
                <div>
                  <div style={{ fontWeight: 700, color: '#4A2C2A', fontSize: '0.92rem' }}>
                    Phone
                  </div>
                  <div style={{ color: '#6E4542', fontSize: '0.9rem' }}>
                    {DEMO_CONTACT.phone}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
                <div
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '14px',
                    backgroundColor: '#FFF0F4',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Mail size={20} color="#E83F6F" />
                </div>
                <div>
                  <div style={{ fontWeight: 700, color: '#4A2C2A', fontSize: '0.92rem' }}>
                    Email
                  </div>
                  <a
                    href={`mailto:${DEMO_CONTACT.email}`}
                    style={{
                      color: '#E83F6F',
                      fontSize: '0.9rem',
                      textDecoration: 'none',
                      fontWeight: 600,
                      wordBreak: 'break-all',
                    }}
                  >
                    {DEMO_CONTACT.emailDisplay}
                  </a>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
                <div
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '14px',
                    backgroundColor: '#FFF0F4',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Clock size={20} color="#E83F6F" />
                </div>
                <div>
                  <div style={{ fontWeight: 700, color: '#4A2C2A', fontSize: '0.92rem' }}>
                    Opening Hours
                  </div>
                  <div style={{ color: '#6E4542', fontSize: '0.9rem' }}>
                    {DEMO_CONTACT.hours}
                  </div>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div
              aria-label="Map placeholder for Snow Bites in Ujjain, Madhya Pradesh"
              style={{
                flexGrow: 1,
                minHeight: '240px',
                borderRadius: '26px',
                border: '2.5px dashed #E83F6F',
                background:
                  'radial-gradient(circle at 50% 45%, #FFF0F4 0%, #FFE89E 130%)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                padding: '2rem',
                position: 'relative',
              }}
            >
              <div
                className="animate-pulse-soft"
                style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '50%',
                  backgroundColor: '#E83F6F',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '0.9rem',
                  boxShadow: '0 10px 24px -6px rgba(232,63,111,0.45)',
                }}
              >
                <MapPin size={26} />
              </div>
              <h3
                className="font-display"
                style={{ margin: '0 0 0.35rem', color: '#4A2C2A', fontSize: '1.25rem' }}
              >
                Ujjain, Madhya Pradesh — Map Placeholder
              </h3>
              <p
                style={{
                  margin: 0,
                  maxWidth: '380px',
                  color: '#6E4542',
                  fontSize: '0.9rem',
                }}
              >
                Interactive Google Map embed goes here once the exact Snow Bites
                shop location in Ujjain is finalized.
              </p>
            </div>
          </div>

          {/* Right Demo Message Form */}
          <div
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '26px',
              padding: '2rem',
              border: '2px solid #FFD6E0',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <h3
              className="font-display"
              style={{ fontSize: '1.5rem', color: '#4A2C2A', margin: '0 0 0.5rem' }}
            >
              Send a Sweet Hello
            </h3>
            <p style={{ color: '#6E4542', fontSize: '0.92rem', margin: '0 0 1.5rem' }}>
              Planning a birthday party, family celebration, or bulk scoop box in
              Ujjain? Drop us a demo enquiry below.
            </p>

            {submitted ? (
              <div
                className="animate-pop-in"
                style={{
                  backgroundColor: '#FFF0F4',
                  borderRadius: '20px',
                  padding: '2rem 1.5rem',
                  textAlign: 'center',
                  border: '2px solid #FFD6E0',
                }}
              >
                <CheckCircle2
                  size={42}
                  color="#E83F6F"
                  style={{ margin: '0 auto 0.75rem' }}
                />
                <h4
                  className="font-display"
                  style={{ margin: '0 0 0.4rem', color: '#4A2C2A', fontSize: '1.25rem' }}
                >
                  Demo Message Received!
                </h4>
                <p style={{ margin: '0 0 1.25rem', color: '#6E4542', fontSize: '0.92rem' }}>
                  Thank you for trying the Snow Bites enquiry form. Connect a
                  backend or WhatsApp link here when launching live.
                </p>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setSubmitted(false)}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
              >
                <div>
                  <label
                    htmlFor="contact-name"
                    style={{
                      display: 'block',
                      fontWeight: 700,
                      fontSize: '0.86rem',
                      color: '#4A2C2A',
                      marginBottom: '0.35rem',
                    }}
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="e.g., Aarav Sharma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.8rem 1rem',
                      borderRadius: '14px',
                      border: '1.5px solid #FFD6E0',
                      backgroundColor: '#FFF9F5',
                      color: '#4A2C2A',
                      fontSize: '0.95rem',
                      outline: 'none',
                    }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    style={{
                      display: 'block',
                      fontWeight: 700,
                      fontSize: '0.86rem',
                      color: '#4A2C2A',
                      marginBottom: '0.35rem',
                    }}
                  >
                    Phone Number (Optional)
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    placeholder="+91 90000 00000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.8rem 1rem',
                      borderRadius: '14px',
                      border: '1.5px solid #FFD6E0',
                      backgroundColor: '#FFF9F5',
                      color: '#4A2C2A',
                      fontSize: '0.95rem',
                      outline: 'none',
                    }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-msg"
                    style={{
                      display: 'block',
                      fontWeight: 700,
                      fontSize: '0.86rem',
                      color: '#4A2C2A',
                      marginBottom: '0.35rem',
                    }}
                  >
                    Your Message
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={4}
                    required
                    placeholder="Tell us your favourite flavours or celebration plans..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.8rem 1rem',
                      borderRadius: '14px',
                      border: '1.5px solid #FFD6E0',
                      backgroundColor: '#FFF9F5',
                      color: '#4A2C2A',
                      fontSize: '0.95rem',
                      resize: 'vertical',
                      outline: 'none',
                    }}
                  />
                </div>

                <button type="submit" className="btn-primary" style={{ marginTop: '0.4rem' }}>
                  <Send size={17} />
                  <span>Send Demo Enquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 900px) {
          .contact-grid {
            grid-template-columns: 1.05fr 0.95fr !important;
          }
        }
      `}</style>
    </section>
  );
};
