import '../Style/hero.css'
import TEXT from '../Texts/Text'

function Hero() {
  return (
    <section className="hero d-flex justify-content-end">
      <div className="hero-overlay me-5">
        <div className="hero-content">
          <h3 className='d-flex justify-content-end'>{TEXT.hero.title}</h3>
          <p>
            {TEXT.hero.whoAreWe}
          </p>

          <button className="btn btn-primary btn-lg">
            ابدأ
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;