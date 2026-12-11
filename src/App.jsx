
import "./App.css";

const features = [
  {
    icon: "⌨",
    title: "HIGHLY COMPATIBLE",
    text: "Easy to use and works with all major computer brands and operating systems."
  },
  {
    icon: "ᛒ",
    title: "WIRELESS WITH BLUETOOTH",
    text: "Powerful wireless connection with Bluetooth technology."
  },
  {
    icon: "🔋",
    title: "HIGH CAPACITY BATTERY",
    text: "Long-lasting battery for uninterrupted productivity."
  },
  {
    icon: "💡",
    title: "RGB BACKLIT MODES",
    text: "Choose from a variety of backlight modes."
  }
];

function App() {
  return (
    <main className="page">
      <div className="container">

        <header className="header">
          <div className="logo">TYPE<span>MASTER</span></div>
          <a href="#order" className="header-button">PRE-ORDER NOW</a>
        </header>

        <section className="hero">
          <div className="hero-content">
            <h1>TYPEMASTER<br />KEYBOARD</h1>
            <p>
              Improve your productivity and gaming without
              breaking the bank. Upgrade to a high quality
              mechanical typing experience.
            </p>

            <div className="hero-actions">
              <a href="#order" className="orange-button">PRE-ORDER NOW</a>
              <span>RELEASE ON 5/27</span>
            </div>
          </div>

          <div className="hero-image">            
           <img src="/images/image-keyboard.jpg" alt="Keyboard close up" />
          </div>
        </section>

        <section className="gallery">
          <div className="gallery-left">            
            <img src="/images/image-phone-and-keyboard.jpg" alt="Keyboard" />
          </div>

          <div className="gallery-right">
            <img src="/images/image-glass-and-keyboard.jpg" alt="Mechanical keyboard" />
          </div>

          <div className="gallery-text">
            <h2>MECHANICAL<br />WIRELESS<br />KEYBOARD</h2>
            <p>
              The Typemaster keyboard boasts top-notch build
              and practical design. It offers reliable wireless
              connectivity and a comfortable typing experience.
            </p>
          </div>
        </section>

        <section className="features">
          {features.map((feature) => (
            <article className="feature" key={feature.title}>
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </section>



        <footer className="footer">
          <p>Typemaster 2026 © All Rights Reserved</p>
        </footer>

      </div>
    </main>
  );
}

export default App;
