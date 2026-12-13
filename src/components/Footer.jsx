import React, { useState } from 'react'

const Footer = () => {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSent(true)
    setEmail('')
  }

  return (
    <footer id="pricing" className="footer">
      <div className="container footer-grid">
        <div>
          <div className="logo-box">
            <svg width="35" height="24" viewBox="0 0 35 24" fill="none">
              <path d="M18.9 10.5L13.6 1.5L8.3 10.5H18.9Z" fill="#4CAF4F" />
              <path d="M26.7 22.5L21.4 13.5L16.1 22.5H26.7Z" fill="#263238" />
              <path d="M10.9 22.5L5.6 13.5L0.3 22.5H10.9Z" fill="#4CAF4F" />
              <path d="M18.9 12L13.6 21L8.3 12H18.9Z" fill="#81C784" />
              <path d="M26.7 1.5L21.4 10.5L16.1 1.5H26.7Z" fill="#4CAF4F" />
            </svg>
            <span className="logo-title">Nexcent</span>
          </div>

          <div className="footer-copy">
            <div>Copyright © 2026 Nexcent ltd.</div>
            <div>All rights reserved</div>
          </div>

          <div className="socials">
            <a href="#ig" onClick={(e) => e.preventDefault()} className="social-circle">IG</a>
            <a href="#dr" onClick={(e) => e.preventDefault()} className="social-circle">DR</a>
            <a href="#tw" onClick={(e) => e.preventDefault()} className="social-circle">TW</a>
            <a href="#yt" onClick={(e) => e.preventDefault()} className="social-circle">YT</a>
          </div>
        </div>

        <div>
          <h4 className="footer-heading">Company</h4>
          <ul className="footer-list">
            <li><a href="#about">About us</a></li>
            <li><a href="#blog">Blog</a></li>
            <li><a href="#contact">Contact us</a></li>
            <li><a href="#pricing">Pricing</a></li>
            <li><a href="#testimonials">Testimonials</a></li>
          </ul>
        </div>

        <div>
          <h4 className="footer-heading">Support</h4>
          <ul className="footer-list">
            <li><a href="#help">Help center</a></li>
            <li><a href="#terms">Terms of service</a></li>
            <li><a href="#legal">Legal</a></li>
            <li><a href="#privacy">Privacy policy</a></li>
            <li><a href="#status">Status</a></li>
          </ul>
        </div>

        <div>
          <h4 className="footer-heading">Stay up to date</h4>
          <form onSubmit={handleSubmit} className="subscribe-box">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="subscribe-input"
            />
            <button type="submit" className="subscribe-btn">➤</button>
          </form>
          {sent && <p className="subscribe-done">Subscribed!</p>}
        </div>
      </div>
    </footer>
  )
}

export default Footer