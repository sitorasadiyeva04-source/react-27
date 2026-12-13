import React from 'react'

const Main = ({ onOpenModal }) => {
  return (
    <main>
      <section id="home" className="hero">
        <div className="container hero-grid">
          <div>
            <h1 className="hero-title">
              Lessons and insights <br />
              <span>from 8 years</span>
            </h1>
            <p className="hero-desc">
              Where to grow your business as a photographer: site or social media?
            </p>
            <button className="green-btn hero-btn" onClick={() => onOpenModal('Register')}>
              Register
            </button>
          </div>

          <div className="hero-img">
            <svg width="390" height="330" viewBox="0 0 390 330" fill="none">
              <ellipse cx="195" cy="308" rx="140" ry="11" fill="#E8ECEF" />
              <g transform="translate(150, 255)" fill="#E0E4E8">
                <circle cx="24" cy="24" r="15" />
                <circle cx="24" cy="24" r="6" fill="#F5F7FA" />
                <rect x="21" y="3" width="6" height="6" rx="1" />
                <rect x="21" y="39" width="6" height="6" rx="1" />
                <rect x="3" y="21" width="6" height="6" rx="1" />
                <rect x="39" y="21" width="6" height="6" rx="1" />
                <rect x="8" y="8" width="6" height="6" rx="1" transform="rotate(45 11 11)" />
                <rect x="34" y="34" width="6" height="6" rx="1" transform="rotate(45 37 37)" />
              </g>

              <path d="M130 242L152 212H172L162 252L130 242Z" fill="#37474F" />
              <ellipse cx="148" cy="249" rx="28" ry="11" fill="#263238" />

              <polygon points="70,88 222,12 222,178 70,254" fill="#263238" />
              <polygon points="77,93 215,24 215,171 77,240" fill="#FFFFFF" />
              <polygon points="77,93 215,24 215,38 77,107" fill="#4CAF4F" />

              <rect x="92" y="118" width="24" height="13" rx="2" transform="skewY(-26)" fill="#4CAF4F" />
              <text x="96" y="127" fill="#FFFFFF" fontSize="7" fontWeight="bold" transform="skewY(-26)">CSS</text>

              <rect x="92" y="138" width="24" height="13" rx="2" transform="skewY(-26)" fill="#388E3C" />
              <text x="94" y="147" fill="#FFFFFF" fontSize="7" fontWeight="bold" transform="skewY(-26)">HTML</text>

              <rect x="92" y="158" width="24" height="13" rx="2" transform="skewY(-26)" fill="#66BB6A" />
              <text x="96" y="167" fill="#FFFFFF" fontSize="7" fontWeight="bold" transform="skewY(-26)">C++</text>

              <rect x="135" y="102" width="18" height="12" rx="2" transform="skewY(-26)" stroke="#90A4AE" strokeWidth="1.5" />
              <rect x="165" y="118" width="18" height="12" rx="2" transform="skewY(-26)" fill="#C8E6C9" stroke="#4CAF4F" strokeWidth="1.5" />
              <rect x="135" y="136" width="18" height="12" rx="2" transform="skewY(-26)" fill="#C8E6C9" stroke="#4CAF4F" strokeWidth="1.5" />
              <line x1="145" y1="88" x2="145" y2="112" stroke="#90A4AE" strokeWidth="1.5" />
              <line x1="154" y1="82" x2="165" y2="95" stroke="#90A4AE" strokeWidth="1.5" />

              <polygon points="178,78 266,34 266,152 178,196" fill="#37474F" />
              <polygon points="178,78 266,34 266,46 178,90" fill="#4CAF4F" />
              <line x1="190" y1="100" x2="242" y2="74" stroke="#81C784" strokeWidth="3" />
              <line x1="190" y1="114" x2="228" y2="95" stroke="#B0BEC5" strokeWidth="2.5" />
              <line x1="190" y1="128" x2="250" y2="98" stroke="#B0BEC5" strokeWidth="2.5" />
              <line x1="190" y1="142" x2="222" y2="126" stroke="#4CAF4F" strokeWidth="2.5" />

              <polygon points="282,82 298,74 298,92 282,100" fill="#455A64" />
              <line x1="286" y1="84" x2="294" y2="90" stroke="#FFFFFF" strokeWidth="1.8" />
              <line x1="294" y1="81" x2="286" y2="93" stroke="#FFFFFF" strokeWidth="1.8" />

              <g transform="translate(272, 112)">
                <path d="M35 115L32 185H43L48 115H35Z" fill="#37474F" />
                <path d="M50 115L56 185H67L62 115H50Z" fill="#263238" />
                <path d="M26 185H43V191H24C24 187 26 185 26 185Z" fill="#263238" />
                <path d="M50 185H67V191H48C48 187 50 185 50 185Z" fill="#263238" />
                <path d="M32 52C32 46 38 43 48 43C58 43 64 46 64 52L66 115H31L32 52Z" fill="#4CAF4F" />
                <path d="M32 55L10 72L22 86" stroke="#DCEDC8" strokeWidth="8" strokeLinecap="round" />
                <polygon points="12,78 46,92 34,104 2,90" fill="#81C784" />
                <circle cx="48" cy="24" r="13" fill="#DCEDC8" />
                <path d="M35 22C35 12 43 8 52 10C60 11 63 18 60 25C57 19 45 17 35 22Z" fill="#263238" />
              </g>
            </svg>
          </div>
        </div>
      </section>

      <section id="features" className="clients">
        <div className="container">
          <h2 className="title-md">Our Clients</h2>
          <p className="subtitle-sm">
            We have been working with some Fortune 500+ clients
          </p>

          <div className="clients-logos">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <rect x="6" y="6" width="12" height="12" rx="3" stroke="#263238" strokeWidth="3" />
              <circle cx="28" cy="12" r="6" stroke="#263238" strokeWidth="3" />
              <circle cx="12" cy="28" r="6" stroke="#263238" strokeWidth="3" />
              <path d="M22 22H34V28C34 31.3 31.3 34 28 34C24.7 34 22 31.3 22 28V22Z" stroke="#263238" strokeWidth="3" />
            </svg>

            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <circle cx="20" cy="20" r="10" fill="#37474F" />
              <ellipse cx="20" cy="20" rx="17" ry="5" stroke="#37474F" strokeWidth="2.5" />
            </svg>

            <svg width="48" height="36" viewBox="0 0 48 36" fill="none">
              <path d="M8 10H38L34 26H4L8 10Z" fill="#263238" />
              <rect x="11" y="14" width="8" height="8" stroke="#FFFFFF" strokeWidth="2" />
              <path d="M24 14H31V22H24" stroke="#FFFFFF" strokeWidth="2" />
            </svg>

            <div className="logo-ipsum">
              LOGO!<br />IPSUM
            </div>

            <svg width="44" height="32" viewBox="0 0 44 32" fill="none">
              <rect x="4" y="6" width="36" height="20" rx="10" stroke="#263238" strokeWidth="2.5" />
              <rect x="9" y="10" width="26" height="12" rx="6" stroke="#263238" strokeWidth="2" />
              <rect x="14" y="14" width="16" height="4" rx="2" stroke="#263238" strokeWidth="2" />
            </svg>

            <svg width="48" height="32" viewBox="0 0 48 32" fill="none">
              <path d="M12 22C8.7 22 6 19.3 6 16C6 12.7 8.7 10 12 10C15 10 17 12 20 16C23 20 25 22 28 22C31.3 22 34 19.3 34 16" stroke="#263238" strokeWidth="3" strokeLinecap="round" />
              <path d="M16 16C19 12 21 10 24 10C27.3 10 30 12.7 30 16" stroke="#263238" strokeWidth="3" strokeLinecap="round" />
              <path d="M36 10C39.3 10 42 12.7 42 16C42 19.3 39.3 22 36 22" stroke="#263238" strokeWidth="3" strokeLinecap="round" />
            </svg>

            <svg width="48" height="36" viewBox="0 0 48 36" fill="none">
              <path d="M8 10H38L34 26H4L8 10Z" fill="#263238" />
              <rect x="11" y="14" width="8" height="8" stroke="#FFFFFF" strokeWidth="2" />
              <path d="M24 14H31V22H24" stroke="#FFFFFF" strokeWidth="2" />
            </svg>
          </div>
        </div>
      </section>

      <section id="community" className="community">
        <div className="container">
          <div className="community-top">
            <h2 className="title-md">
              Manage your entire community in a single system
            </h2>
          </div>

          <div className="cards-grid">
            <div className="card-item">
              <div className="card-icon">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <path d="M14 14C14 9.58 17.58 6 22 6H36C38.2 6 40 7.8 40 10V26C40 31.5 35.5 36 30 36H20C16.7 36 14 33.3 14 30V14Z" fill="#E8F5E9" />
                  <circle cx="24" cy="17" r="4" stroke="#2E7D32" strokeWidth="2" />
                  <path d="M16 29C16 25.1 19.6 22 24 22C28.4 22 32 25.1 32 29" stroke="#2E7D32" strokeWidth="2" strokeLinecap="round" />
                  <circle cx="14" cy="19" r="3" stroke="#2E7D32" strokeWidth="1.8" />
                  <path d="M9 28C9 25.5 11.2 23.5 14 23.5" stroke="#2E7D32" strokeWidth="1.8" strokeLinecap="round" />
                  <circle cx="34" cy="19" r="3" stroke="#2E7D32" strokeWidth="1.8" />
                  <path d="M39 28C39 25.5 36.8 23.5 34 23.5" stroke="#2E7D32" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </div>
              <h3 className="card-title">
                Membership <br /> Organisations
              </h3>
              <p className="card-text">
                Our membership management software provides full automation of membership renewals and payments
              </p>
            </div>

            <div className="card-item">
              <div className="card-icon">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <path d="M14 14C14 9.58 17.58 6 22 6H36C38.2 6 40 7.8 40 10V26C40 31.5 35.5 36 30 36H20C16.7 36 14 33.3 14 30V14Z" fill="#E8F5E9" />
                  <rect x="17" y="12" width="10" height="18" stroke="#2E7D32" strokeWidth="2" />
                  <rect x="27" y="18" width="7" height="12" stroke="#2E7D32" strokeWidth="2" />
                  <rect x="13" y="21" width="4" height="9" stroke="#2E7D32" strokeWidth="2" />
                  <line x1="20" y1="16" x2="24" y2="16" stroke="#2E7D32" strokeWidth="1.8" />
                  <line x1="20" y1="20" x2="24" y2="20" stroke="#2E7D32" strokeWidth="1.8" />
                  <line x1="20" y1="24" x2="24" y2="24" stroke="#2E7D32" strokeWidth="1.8" />
                </svg>
              </div>
              <h3 className="card-title">
                National <br /> Associations
              </h3>
              <p className="card-text">
                Our membership management software provides full automation of membership renewals and payments
              </p>
            </div>

            <div className="card-item">
              <div className="card-icon">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <path d="M14 14C14 9.58 17.58 6 22 6H36C38.2 6 40 7.8 40 10V26C40 31.5 35.5 36 30 36H20C16.7 36 14 33.3 14 30V14Z" fill="#E8F5E9" />
                  <circle cx="24" cy="14" r="3" stroke="#2E7D32" strokeWidth="1.8" />
                  <circle cx="17" cy="25" r="3" stroke="#2E7D32" strokeWidth="1.8" />
                  <circle cx="31" cy="25" r="3" stroke="#2E7D32" strokeWidth="1.8" />
                  <path d="M21 17L19 22M27 17L29 22M20 26H28" stroke="#2E7D32" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </div>
              <h3 className="card-title">
                Clubs And <br /> Groups
              </h3>
              <p className="card-text">
                Our membership management software provides full automation of membership renewals and payments
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="blog" className="pixelgrade">
        <div className="container pixelgrade-grid">
          <div className="pixelgrade-img">
            <svg width="350" height="295" viewBox="0 0 380 310" fill="none">
              <ellipse cx="190" cy="292" rx="145" ry="9" fill="#F0F2F5" />
              <rect x="135" y="38" width="110" height="195" rx="6" fill="#A5D6A7" stroke="#4CAF4F" strokeWidth="2.5" />
              <circle cx="190" cy="78" r="20" fill="#FFFFFF" />
              <circle cx="190" cy="73" r="6" fill="#4CAF4F" />
              <path d="M179 88C179 83.5 184 81 190 81C196 81 201 83.5 201 88" fill="#4CAF4F" />

              <rect x="148" y="112" width="84" height="16" rx="3" fill="#FFFFFF" />
              <circle cx="157" cy="120" r="2.5" fill="#263238" />
              <circle cx="165" cy="120" r="2.5" fill="#263238" />
              <circle cx="173" cy="120" r="2.5" fill="#263238" />

              <rect x="148" y="142" width="84" height="16" rx="3" fill="#FFFFFF" />
              <circle cx="157" cy="150" r="2.5" fill="#263238" />
              <circle cx="165" cy="150" r="2.5" fill="#263238" />
              <circle cx="173" cy="150" r="2.5" fill="#263238" />
              <circle cx="181" cy="150" r="2.5" fill="#263238" />
              <circle cx="189" cy="150" r="2.5" fill="#263238" />

              <rect x="162" y="176" width="56" height="20" rx="3" fill="#66BB6A" />

              <rect x="85" y="182" width="32" height="7" rx="3" fill="#4CAF4F" />
              <line x1="101" y1="189" x2="101" y2="288" stroke="#CFD8DC" strokeWidth="4" />
              <line x1="87" y1="288" x2="115" y2="288" stroke="#CFD8DC" strokeWidth="4" strokeLinecap="round" />

              <circle cx="101" cy="112" r="11" fill="#263238" />
              <path d="M89 132C89 127 94 124 101 124C108 124 113 127 113 132L115 176H88L89 132Z" fill="#4CAF4F" />
              <path d="M112 135L136 122" stroke="#FFCCBC" strokeWidth="6" strokeLinecap="round" />
              <path d="M92 176H122L134 220L106 268" stroke="#1B3B2B" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />

              <circle cx="276" cy="78" r="11" fill="#FFCCBC" />
              <path d="M265 76C265 66 274 62 282 65C289 67 290 74 287 80C284 74 273 72 265 76Z" fill="#263238" />
              <path d="M262 98C262 93 268 90 276 90C284 90 290 93 290 98L288 156H263L262 98Z" fill="#4CAF4F" />
              <path d="M263 105L242 124" stroke="#FFCCBC" strokeWidth="6" strokeLinecap="round" />
              <path d="M265 156L274 282H284L276 156H265Z" fill="#43A047" />
              <path d="M277 156L290 282H300L288 156H277Z" fill="#388E3C" />
              <ellipse cx="275" cy="286" rx="10" ry="4" fill="#263238" />
              <ellipse cx="294" cy="286" rx="10" ry="4" fill="#263238" />
            </svg>
          </div>

          <div>
            <h2 className="title-md">
              The unseen of spending three years at Pixelgrade
            </h2>
            <p className="pixelgrade-desc">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet
              justo ipsum. Sed accumsan quam vitae est varius fringilla. Pellentesque
              placerat vestibulum lorem sed porta. Nullam mattis tristique iaculis.
              Nullam pulvinar sit amet risus pretium auctor. Etiam quis massa pulvinar,
              aliquam quam vitae, tempus sem. Donec elementum pulvinar odio.
            </p>
            <button className="green-btn pixelgrade-btn" onClick={() => onOpenModal('Learn More')}>
              Learn More
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Main