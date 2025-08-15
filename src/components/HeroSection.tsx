import { heroContent } from "../constant/hero";
import "./../Style/Hero.css";

function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-text">
        <h1 className="hero-title">
          {heroContent.title}{" "}
          <span className="highlight-yellow">{heroContent.highlightBuy}</span>{" "}
          Or{" "}
          <span className="highlight-green">{heroContent.highlightSell}</span>{" "}
          {heroContent.subtitle}
        </h1>

        <div className="search-container">
          <input
            type="text"
            placeholder={heroContent.searchPlaceholder}
            className="search-input"
          />
          <button className="search-button">
            {heroContent.viewCarsText}
          </button>
        </div>

        <p>
          Want to sell your car?{" "}
          <a href="#" className="sell-link">
            {heroContent.sellCarText}
          </a>
        </p>
      </div>
      <div className="hero-image-container">
        <img
          src={heroContent.heroImg.img}
          alt={heroContent.heroImg.alt}
          className="hero-image"
        />
      </div>
    </section>
  );
}

export default Hero;