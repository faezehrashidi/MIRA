import style from "./AboutStory.module.css";
import story from "../../assets/Image/AboutStory/story.jpeg";

const AboutStory = () => {
  return (
    <>
      <section className={style.aboutStory}>
        <div className={style.aboutStoryImage}>
          <img src={story} alt="About Story" />
        </div>

        <div className={style.aboutStoryContent}>
          <span>OUR STORY</span>

          <h2>Our Journey, Our Passion</h2>

          <p>
            MIRA was created with a passion for timeless style, quality, and
            simplicity. We believe that fashion should reflect your personality
            and make every moment feel special.
          </p>

          <p>
            Our mission is to bring you carefully selected pieces that combine
            elegance, comfort, and everyday beauty.
          </p>

          <button>Discover More</button>
        </div>
      </section>
    </>
  );
};

export default AboutStory;
