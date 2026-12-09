import style from "./FeaturedCollections.module.css";
import FetchAll from "../../Hooks/FetchAll";
import { Link } from "react-router-dom";
const FeaturedCollections = () => {
  const featuredCollections = FetchAll(
    "https://mira-hv3v.onrender.com/FeaturedCollections",
  );
  return (
    <section className={style.featuredCollections}>
      <div className={style.sectionHeader}>
        <span>CURATED FOR YOU</span>
        <h2>Explore Our Collections</h2>
        <p>
          Discover carefully selected pieces that bring style, elegance and
          personality to your everyday look.
        </p>
      </div>

      <div className={style.collectionsGrid}>
        {featuredCollections &&
          featuredCollections.map((item) => (
            <div className={style.collectionCard} key={item.id}>
              <Link to={item.link} className={style.collectionLink}>
                <div className={style.collectionImage}>
                  <img
                    src={`${import.meta.env.BASE_URL}${item.image.replace(/^\//, "")}`}
                    alt={item.alt}
                  />
                </div>
                <div className={style.collectionInfo}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span>Explore Now →</span>
                </div>
              </Link>
            </div>
          ))}
      </div>
    </section>
  );
};

export default FeaturedCollections;
