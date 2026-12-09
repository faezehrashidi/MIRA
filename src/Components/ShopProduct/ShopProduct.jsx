import FetchAll from "../../Hooks/FetchAll";
import style from "./ShopProduct.module.css";
const ShopProduct = ({ selectedCategories, sortBy, priceRange }) => {
  const shopProduct = FetchAll("https://mira-hv3v.onrender.com/ShopProduct");

  const filteredProducts = shopProduct?.filter((elem) => {
    const productPrice = Number(elem.price.replace("$", ""));

    const categoryMatch =
      selectedCategories.length === 0 ||
      selectedCategories.includes(elem.category);

    const priceMatch =
      productPrice >= priceRange[0] && productPrice <= priceRange[1];

    return categoryMatch && priceMatch;
  });
  const sortedProducts = [...(filteredProducts || [])];
  if (sortBy === "price-low") {
    sortedProducts.sort(
      (a, b) =>
        Number(a.price.replace("$", "")) - Number(b.price.replace("$", "")),
    );
  } else if (sortBy === "price-high") {
    sortedProducts.sort(
      (a, b) =>
        Number(b.price.replace("$", "")) - Number(a.price.replace("$", "")),
    );
  }
  return (
    <section className={style.shopProduct}>
      <h1>Shop ALL</h1>

      <div className={style.cards}>
        {sortedProducts.map((elem) => (
          <div className={style.card} key={elem.id}>
            <img
              src={`${import.meta.env.BASE_URL}${elem.img.replace(/^\//, "")}`}
              alt={elem.alt}
            />
            <h3>{elem.title}</h3>
            <span>{elem.price}</span>
            <p>{elem.category}</p>
          </div>
        ))}

        {sortedProducts.length === 0 && <p>No products found.</p>}
      </div>
    </section>
  );
};

export default ShopProduct;
