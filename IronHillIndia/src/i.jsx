import "./i.css";

function App() {
  return (
    <main className="app">
      {/* Updated: responsive header navigation with a centered logo */}
      <header className="site-header">
        <nav className="nav-list" aria-label="Main navigation">
          <a
            className="nav-link"
            href="/craftbear"
          >
            CRAFT BEER
          </a>
          <a
            className="nav-link"
            href="/brew-houses"
          >
            BREW HOUSES
          </a>
          <img
            className="nav-logo"
            src="https://ironhillindia.com/images/iron-hill-100.png"
            alt="Logo"
          />
          <a
            className="nav-link"
            href="/aboutus"
          >
            ABOUT US
          </a>
          <a
            className="nav-link"
            href="/frenchise-enquiry"
          >
            FRENCHISE
          </a>
        </nav>
      </header>

      {/* Updated: fluid hero spacing and image sizing for every screen */}
      <section className="hero-section">
        <img
          className="hero-logo"
          src="https://ironhillindia.com/images/ironhill-india-logo-large.svg"
          alt="banner image"
        />
        <h2 className="hero-title">
          ONE FOR ALL, ALL FOR ONE.
        </h2>
      </section>

      {/* Updated: brew-house cards now wrap into responsive columns */}
      <section className="brew-section">
        <h1 className="section-title">BREW HOUSES</h1>
        <div className="brew-grid">
          <a className="brew-card" href="https://ironhillindia.com/kanakapura-road.html">
            <img
              src="https://ironhillindia.com/images/live/2025/05/GTHU.png"
              alt="kanakpura road image"
            />
            <span>KANAKAPURA ROAD</span>
          </a>
          <a className="brew-card" href="https://ironhillindia.com/vizag.html">
            <img
              src="https://ironhillindia.com/images/live/2025/05/LKJH.png"
              alt="vizag image"
            />
            <span>VIZAG</span>
          </a>
          <a className="brew-card" href="https://ironhillindia.com/vijayawada.html">
            <img
              src="https://ironhillindia.com/images/live/2025/05/POIU.png"
              alt="vijaywada image"
            />
            <span>VIJAYAWADA</span>
          </a>
          <a className="brew-card" href="https://ironhillindia.com/kanakapura-road.html">
            <img
              src="https://ironhillindia.com/images/live/2025/05/GTHU.png"
              alt="kanakpura road image"
            />
            <span>BENGALURU</span>
          </a>
          <a className="brew-card" href="https://ironhillindia.com/bengaluru.html">
            <img
              src="https://ironhillindia.com/images/live/2025/05/SDSD.png"
              alt="mysuru image"
            />
            <span>MYSURU</span>
          </a>
        </div>
        <a className="view-all" href="https://ironhillindia.com/brew-house.html">
          VIEW ALL
        </a>
      </section>

      {/* Updated: stats become a readable grid instead of overflowing */}
      <section className="stats-section">
        <div className="stats-grid">
          <div className="stat">
            <h2>200</h2>
            <h3>BREWS</h3>
          </div>
          <div className="stat">
            <h2>400</h2>
            <h3>BREWS</h3>
          </div>
          <img
            className="stats-logo"
            src="https://ironhillindia.com/images/iron-hill-100.png"
            alt="logo"
          />
          <div className="stat">
            <h2>8,00,000</h2>
            <h3>CUSTOMERS SERVED</h3>
          </div>
        </div>
      </section>

      {/* Updated: culture content stacks on mobile and sits beside the image on larger screens */}
      <section className="culture-section">
        <img
          className="culture-image"
          src="https://img.magnific.com/free-photo/closeup-shot-beautiful-butterfly-with-interesting-textures-orange-petaled-flower_181624-7640.jpg?semt=ais_hybrid&w=740&q=80"
          alt="Butterfly on an orange flower"
        />
        <div className="culture-copy">
          <h1>THE IRONHILL CULTURE</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident,
            eos consectetur. Harum aliquid nulla officia vero aperiam tempore,
            deserunt provident, explicabo iste, debitis ea?
          </p>
        </div>
      </section>
    </main>
  );
}

export default App;
