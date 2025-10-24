import "./Hero.css";

function Hero() {
  return (
    <section className="hero contaier">
      <div className="hero-more">
        <h1 className="hero-h1">More than just shorter links</h1>
        <p className="hero-p">
          Build your brand’s recognition and get detailed insights on how your links are performing.
        </p>
        <button className="hero-btn">
          <a className="hero-btn-a" href="#">Get Started</a>
        </button>
      </div>
      <div>
        <img className="hero-img" src="/image/working_with_computer.svg" alt="working" />
      </div>
    </section>
  );
}

export default Hero;
