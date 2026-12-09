import FetchAll from "../../Hooks/FetchAll";
import style from "./Featured.module.css";
import { Swiper, SwiperSlide } from "swiper/react";
const Featured = () => {
  const featured = FetchAll("https://mira-hv3v.onrender.com/Featured");
  console.log(featured);
  return (
    <>
      <section className={style.featured}>
        <div className={style.headfeatured}>
          <h2>FEATURED PRODUCTS</h2>
          <span>Discover our handpicked favorites</span>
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
          className={style.featuredSwiper}
        >
          {featured?.map((elem) => {
            return (
              <SwiperSlide>
                <div className={style.product}>
                  <img src={elem.img} alt={elem.alt} />
                  <h3>{elem.title}</h3>
                  <span>{elem.price}</span>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </section>
    </>
  );
};

export default Featured;
