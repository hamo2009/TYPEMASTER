import "../styles/Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-text">
        <h1>TYPEMASTER KEYBOARD</h1>

        <p>
          Improve your productivity and gaming without breaking
          the bank. Upgrade to a high quality mechanical typing
          experience.
        </p>

        <div className="hero-buttons">
          <button>PRE-ORDER NOW</button>
          <span>RELEASE ON 5/27</span>
        </div>
      </div>

      <div className="hero-image">
        <img src="/images/image-keyboard.jpg" alt="Keyboard" />
      </div>
    </section>
  );
}

export default Hero;