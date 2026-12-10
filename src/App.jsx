
import { useState } from 'react'
import './App.css'
import EarthquakeList from './components/EarthquakeList'
//قسمت const sampleearthquakes برای قرار دادن فهرست زلزله ها "
const sampleEarthquakes = [
  {
    id: 1,
    magnitude: 4.2,
    location: 'استان کرمان، حوالی بم',
    time: '2026-12-10T09:30:00'
  },
  {
    id: 2,
    magnitude: 3.5,
    location: 'استان تهران، دماوند',
    time: '2026-12-09T15:20:00'
  },
  {
    id: 3,
    magnitude: 5.1,
    location: 'استان هرمزگان، بندرعباس',
    time: '2026-12-08T11:45:00'
  }
]

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  const handleNavigation = (section) => {
    setActiveSection(section)
    setIsMenuOpen(false)
  }

  return (
    <div className="app-container">

      {/* Header */}
      <header className="site-header">
        <div className="header-content">

          <a
            href="#home"
            className="brand"
            onClick={() => handleNavigation('home')}
          >
            <div className="brand-icon">
              <span>ز</span>
            </div>

            <div className="brand-info">
              <h1>زلزله‌نمای ایران</h1>
              <span>سامانه پایش و بررسی زلزله‌ها</span>
            </div>
          </a>

          {/* Mobile Menu Button */}
          <button
            className="menu-toggle"
            type="button"
            aria-label={isMenuOpen ? 'بستن منو' : 'باز کردن منو'}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          {/* Navigation */}
          <nav className={`main-nav ${isMenuOpen ? 'menu-open' : ''}`}>

            <a
              href="#home"
              className={`nav-link ${activeSection === 'home' ? 'active' : ''}`}
              onClick={() => handleNavigation('home')}
            >
              صفحه اصلی
            </a>

            <a
              href="#map"
              className={`nav-link ${activeSection === 'map' ? 'active' : ''}`}
              onClick={() => handleNavigation('map')}
            >
              نقشه زلزله‌ها
            </a>

            <a
              href="#earthquakes"
              className={`nav-link ${activeSection === 'earthquakes' ? 'active' : ''}`}
              onClick={() => handleNavigation('earthquakes')}
            >
              فهرست زلزله‌ها
            </a>

            <a
              href="#about"
              className={`nav-link ${activeSection === 'about' ? 'active' : ''}`}
              onClick={() => handleNavigation('about')}
            >
              درباره پروژه
            </a>

          </nav>
        </div>
      </header>

      {/* Main */}
      <main className="main-content" id="home">

        {/* Introduction */}
        <section className="intro-section">
          <div className="intro-text">
            <span className="intro-label">سامانه پایش لرزه‌ای ایران</span>

            <h2>
              زلزله‌های ایران را
              <span> دقیق‌تر بررسی کنید</span>
            </h2>

            <p>
              مشاهده و بررسی زلزله‌های ثبت‌شده در ایران،
              همراه با اطلاعات مکانی، زمانی و آماری.
            </p>
          </div>
        </section>

        {/* Dashboard */}
        <section className="dashboard-section">

          <div className="section-heading">
            <h2>نمای کلی زلزله‌ها</h2>
            <span>اطلاعات ثبت‌شده</span>
          </div>

          <div className="dashboard-grid">

            <div className="map-placeholder" id="map">
              <div className="placeholder-content">
                <span className="placeholder-icon">⌖</span>
                <h3>نقشه زلزله‌های ایران</h3>
                <p>
                  نقشه و موقعیت زلزله‌ها در این بخش نمایش داده می‌شود.
                </p>
              </div>
            </div>

            <div id="earthquakes">
  <EarthquakeList earthquakes={sampleEarthquakes} />
</div>

          </div>
        </section>

        {/* About */}
        <section className="about-section" id="about">
          <h2>درباره زلزله‌نمای ایران</h2>
          <p>
            این سامانه با هدف نمایش و بررسی اطلاعات زلزله‌های ثبت‌شده
            در ایران و فراهم کردن دسترسی ساده‌تر به داده‌های لرزه‌ای
            طراحی شده است.
          </p>
        </section>

      </main>

      {/* Footer */}
      <footer className="site-footer">
        <p>زلزله‌نمای ایران | پروژه دانشجویی مهندسی کامپیوتر</p>
      </footer>

    </div>
  )
}

export default App
