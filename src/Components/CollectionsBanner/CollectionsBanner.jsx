import style from "./CollectionsBanner.module.css";
import { Link } from "react-router-dom";
import CollectionBanner from "../../assets/Image/CollectionsBanner/CollectionsBanner.jpeg";

const CollectionsBanner = () => {
  return (
    <section className={style.collectionsBanner}>
      <img src={CollectionBanner} alt="Fashion boutique interior" />

      <div className={style.bannerContent}>
        <span>MIRA COLLECTIONS</span>

        <h1>Discover Our Collections</h1>

        <p>
          Explore timeless styles and discover pieces that express your unique
          personality.
        </p>

        <Link to="/shop" className={style.bannerBtn}>
          Explore Now →
        </Link>
      </div>
    </section>
  );
};

export default CollectionsBanner;
