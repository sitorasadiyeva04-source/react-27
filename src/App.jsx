import React, { useState } from 'react'
import './index.css'
import './App.css'
import Header from './components/Header'
import Main from './components/Main'
import Footer from './components/Footer'

const App = () => {
  const [modalTitle, setModalTitle] = useState(null)
  const [done, setDone] = useState(false)

  const handleOpen = (title) => {
    setDone(false)
    setModalTitle(title)
  }

  const handleClose = () => {
    setModalTitle(null)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setDone(true)
  }

  return (
    <div className="wrapper">
      <Header onOpenModal={handleOpen} />
      <div className="content">
        <Main onOpenModal={handleOpen} />
      </div>
      <Footer />

      {modalTitle && (
        <div className="modal-bg" onClick={handleClose}>
          <div className="modal-window" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={handleClose}>✕</button>
            <h3 style={{ margin: '0 0 10px', fontSize: '20px' }}>{modalTitle}</h3>

            {modalTitle === 'Learn More' ? (
              <div>
                <p style={{ fontSize: '14px', color: '#717171', marginBottom: '16px' }}>
                  Over the past three years at Pixelgrade, our team redesigned
                  membership workflows, automated renewals, and helped local clubs
                  scale into national associations.
                </p>
                <button className="green-btn" style={{ width: '100%' }} onClick={handleClose}>
                  Close
                </button>
              </div>
            ) : done ? (
              <div>
                <p style={{ fontSize: '14px', color: '#4CAF4F', marginBottom: '16px' }}>
                  Success! Check your email.
                </p>
                <button className="green-btn" style={{ width: '100%' }} onClick={handleClose}>
                  Done
                </button>
              </div>
            ) : (
              <form className="modal-form" onSubmit={handleSubmit}>
                <input type="text" required placeholder="Full Name" className="modal-input" />
                <input type="email" required placeholder="Work Email" className="modal-input" />
                <button type="submit" className="green-btn" style={{ width: '100%' }}>
                  Create Account
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default App