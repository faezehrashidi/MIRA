import style from "./Shop.module.css";
import { useState } from "react";
import ShopBanner from "../../Components/ShopBanner/ShopBanner";
import ShopByCategory from "../../Components/ShopByCategory/ShopByCategory";
import ShopFilters from "../../Components/ShopFilters/ShopFilters";
import ShopProduct from "../../Components/ShopProduct/ShopProduct";

const Shop = () => {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [sortBy, setSortBy] = useState("featured");
  const [priceRange, setPriceRange] = useState([0, 150]);

  return (
    <>
      <ShopBanner />
      <ShopByCategory />
      <div className={style.filter}>
        <ShopProduct
          selectedCategories={selectedCategories}
          sortBy={sortBy}
          priceRange={priceRange}
        />
        <ShopFilters
          selectedCategories={selectedCategories}
          setSelectedCategories={setSelectedCategories}
          sortBy={sortBy}
          setSortBy={setSortBy}
          priceRange={priceRange}
          setPriceRange={setPriceRange}
        />
      </div>
    </>
  );
};

export default Shop;
