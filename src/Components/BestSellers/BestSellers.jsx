import FetchAll from "../../Hooks/FetchAll";
import style from "./BestSellers.module.css";
const BestSellers = () => {
  const bestSellers = FetchAll("https://mira-hv3v.onrender.com/BestSellers");
  return (
    <>
      <section className={style.bestSellers}>
        <div className={style.headingText}>
          <h2>BEST SELLERS</h2>
          <span>Our most loved pieces, chosen by you.</span>
        </div>
        <div className={style.products}>
          {bestSellers?.map((elem) => {
            return (
              <div className={style.product} key={elem.id}>
                <img
                  src={`${import.meta.env.BASE_URL}${elem.img.replace(/^\//, "")}`}
                  alt={elem.alt}
                />
                <h3>{elem.title}</h3>
                <span>{elem.price}</span>
                <p>{elem.category}</p>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
};

export default BestSellers;
