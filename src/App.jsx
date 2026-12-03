
import './App.css'

function App() {
  return (
    <div className="app-container">

      {/* Header */}
      <header className="site-header">
        <div className="header-content">

          <a href="/" className="brand">
            <div className="brand-icon">
              <span>ز</span>
            </div>

            <div className="brand-info">
              <h1>زلزله‌نمای ایران</h1>
              <span>سامانه پایش و بررسی زلزله‌ها</span>
            </div>
          </a>

          <nav className="main-nav">
            <a href="#home" className="nav-link active">صفحه اصلی</a>
            <a href="#map" className="nav-link">نقشه زلزله‌ها</a>
            <a href="#earthquakes" className="nav-link">فهرست زلزله‌ها</a>
            <a href="#about" className="nav-link">درباره پروژه</a>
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

        {/* Dashboard Placeholder */}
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
                <p>نقشه و موقعیت زلزله‌ها در این بخش نمایش داده می‌شود.</p>
              </div>
            </div>

            <div className="list-placeholder" id="earthquakes">
              <div className="placeholder-content">
                <span className="placeholder-icon">≡</span>
                <h3>فهرست زلزله‌های اخیر</h3>
                <p>اطلاعات زلزله‌های ثبت‌شده در این بخش قرار می‌گیرد.</p>
              </div>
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
