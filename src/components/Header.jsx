import React from 'react'

const Header = ({ onOpenModal }) => {
  return (
    <header className="header">
      <div className="container header-row">
        <a href="#home" className="logo-box">
          <svg width="35" height="24" viewBox="0 0 35 24" fill="none">
            <path d="M18.9 10.5L13.6 1.5L8.3 10.5H18.9Z" fill="#4CAF4F" />
            <path d="M26.7 22.5L21.4 13.5L16.1 22.5H26.7Z" fill="#263238" />
            <path d="M10.9 22.5L5.6 13.5L0.3 22.5H10.9Z" fill="#4CAF4F" />
            <path d="M18.9 12L13.6 21L8.3 12H18.9Z" fill="#81C784" />
            <path d="M26.7 1.5L21.4 10.5L16.1 1.5H26.7Z" fill="#4CAF4F" />
          </svg>
          <span className="logo-title">Nexcent</span>
        </a>

        <div className="header-right">
          <nav className="nav-links">
            <a href="#home" className="nav-item">Home</a>
            <a href="#features" className="nav-item">Features</a>
            <a href="#community" className="nav-item">Community</a>
            <a href="#blog" className="nav-item">Blog</a>
            <a href="#pricing" className="nav-item">Pricing</a>
          </nav>

          <button className="green-btn" onClick={() => onOpenModal('Register Now')}>
            <span>Register Now</span>
            <span>→</span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header