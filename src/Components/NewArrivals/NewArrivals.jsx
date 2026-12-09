import FetchAll from "../../Hooks/FetchAll";
import { Swiper, SwiperSlide } from "swiper/react";
import style from "./NewArrivals.module.css";
const NewArrivals = () => {
  const newArrivals = FetchAll("https://mira-hv3v.onrender.com/NewArrivals");
  return (
    <>
      <section className={style.NewArrivals}>
        <div className={style.headingText}>
          <h2>NEW ARRIVALS</h2>
          <p>Discover the latest pieces added to our collection.</p>
        </div>
        <Swiper
          slidesPerView={3}
          spaceBetween={20}
          loop={true}
          breakpoints={{
            400: {
              slidesPerView: 2.1,
            },
            600: {
              slidesPerView: 2.5,
            },
            768: {
              slidesPerView: 3,
            },
            1024: {
              slidesPerView: 4,
            },
            1280: {
              slidesPerView: 5,
            },
          }}
          className={style.newArrivalsSwiper}
        >
          {newArrivals?.map((elem) => {
            return (
              <SwiperSlide key={elem.id}>
                <div className={style.product}>
                  <img src={elem.img} alt={elem.alt} />
                  <h3>{elem.title}</h3>
                  <span>{elem.price}</span>
                  <p>{elem.category}</p>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </section>
    </>
  );
};

export default NewArrivals;
