import style from "./PromoBanner.module.css";
import probanner from "../../assets/Image/PromoBanner/PromoBanner.png";
import { Link } from "react-router-dom";
const PromoBanner = () => {
  return (
    <>
      <section className={style.promoBanner}>
        <img src={probanner} alt="" />
        <div className={style.text}>
          <h2>TIMELESS ELEGANCE</h2>
          <span>Classic pieces, made for every season.</span>
          <Link to="#">Discover the collection</Link>
        </div>
      </section>
    </>
  );
};

export default PromoBanner;
