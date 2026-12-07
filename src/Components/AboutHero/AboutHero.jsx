import style from "./AboutHero.module.css";
import Aboutbanner from "../../assets/Image/AboutHero/aboutHero.png";
const AboutHero = () => {
  return (
    <>
      <section className={style.aboutHero}>
        <div className={style.aboutHeroImage}>
          <img src={Aboutbanner} alt="About Our Brand" />
        </div>

        <div className={style.aboutHeroContent}>
          <span>ABOUT US</span>

          <h1>About Us</h1>

          <p>Discover our story, our values, and what makes us different.</p>

          <button>Our Story</button>
        </div>
      </section>
    </>
  );
};

export default AboutHero;
