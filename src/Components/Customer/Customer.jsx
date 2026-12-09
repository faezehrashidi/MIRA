import FetchAll from "../../Hooks/FetchAll";
import style from "./Customer.module.css";

const Customer = () => {
  const customerReviews = FetchAll(
    "https://mira-hv3v.onrender.com/CustomerReviews",
  );
  return (
    <>
      <section className={style.customer}>
        <div className={style.headingText}>
          <h2>WHAT THEY SAY</h2>
          <span>A little love from our customers.</span>
        </div>
        <div className={style.reviews}>
          {customerReviews?.map((elem) => {
            return (
              <div className={style.review} key={elem.id}>
                <div className={style.stars}>
                  {Array.from({ length: 5 }, (_, index) => (
                    <span key={index}>{index < elem.rating ? "★" : "☆"}</span>
                  ))}
                </div>
                <p className={style.comment}>{elem.comment}</p>
                <div className={style.reviewDivider}></div>
                <div className={style.reviewer}>
                  <h3>{elem.name}</h3>
                  {elem.verified && (
                    <span className={style.verified}>Verified Buyer</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
};
export default Customer;
