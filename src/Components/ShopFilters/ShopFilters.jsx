import style from "./ShopFilters.module.css";
const ShopFilters = ({
  selectedCategories,
  setSelectedCategories,
  sortBy,
  setSortBy,
  priceRange,
  setPriceRange,
}) => {
  const categories = ["Clothing", "Bags", "Accessories"];
  const handleCategoryChange = (category) => {
    if (selectedCategories.includes(category)) {
      setSelectedCategories(
        selectedCategories.filter((item) => item !== category),
      );
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }
  };
  const handleReset = () => {
    setSelectedCategories([]);
    setSortBy("featured");
    setPriceRange([0, 150]);
  };
  return (
    <section className={style.shopFilters}>
      <h2>Filters</h2>
      <div className={style.filterGroup}>
        <h3>Price Range</h3>

        <div className={style.priceInputs}>
          <span>${priceRange[0]}</span>
          <span>${priceRange[1]}</span>
        </div>

        <div className={style.rangeInputs}>
          <input
            type="range"
            min="0"
            max="150"
            value={priceRange[0]}
            onChange={(e) =>
              setPriceRange([Number(e.target.value), priceRange[1]])
            }
          />
          <input
            type="range"
            min="0"
            max="150"
            value={priceRange[1]}
            onChange={(e) =>
              setPriceRange([priceRange[0], Number(e.target.value)])
            }
          />
        </div>
      </div>
      <div className={style.filterGroup}>
        <h3>Category</h3>
        <div className={style.categoryOptions}>
          {categories.map((category) => (
            <label key={category}>
              <input
                type="checkbox"
                checked={selectedCategories.includes(category)}
                onChange={() => handleCategoryChange(category)}
              />
              {category}
            </label>
          ))}
        </div>
      </div>
      <div className={style.filterGroup}>
        <h3>Sort By</h3>

        <select
          className={style.sortSelect}
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
        </select>
      </div>
      <button type="button" className={style.resetButton} onClick={handleReset}>
        Reset All
      </button>
    </section>
  );
};

export default ShopFilters;
