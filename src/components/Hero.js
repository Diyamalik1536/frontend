import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className = "hero-div">Campus Lost & Found Portal🚩</div>
        <h1>Lost Something?</h1>
        <h1>We'll Help You Find It</h1>

        <p>
          Don't let a missing item ruin your day.
          Report it today and let our campus community help you
          reunite with what matters most.
        </p>

        <div className="hero-buttons">
          <button className="lost-btn">
            Lost Something
          </button>

          <button className="found-btn">
            Found Something
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;