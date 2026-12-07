import style from "./ShopByCategory.module.css";
import accessories from "../../assets/Image/ShopByCategory/accessories.jpeg";
import bags from "../../assets/Image/ShopByCategory/bags.jpeg";
import clothing from "../../assets/Image/ShopByCategory/clothing.jpg";
import shoes from "../../assets/Image/ShopByCategory/shoes.jpeg";
import { Link } from "react-router-dom";
const ShopByCategory = () => {
  return (
    <>
      <section className={style.shopByCategory}>
        <h2>EXPLORE BY CATEGORY</h2>
        <div className={style.sort}>
          <div className={style.item}>
            <img src={clothing} alt="clothing" />
            <Link to="#">Clothing</Link>
          </div>
          <div className={style.item}>
            <img src={bags} alt="bags" />
            <Link to="#">Bags</Link>
          </div>
          <div className={style.item}>
            <img src={shoes} alt="shoes" />
            <Link to="#">Shoes</Link>
          </div>
          <div className={style.item}>
            <img src={accessories} alt="accessories" />
            <Link to="#">Accessories</Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default ShopByCategory;
