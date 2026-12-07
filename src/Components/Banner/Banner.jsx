import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import banner1 from "../../assets/Image/Banner/1.jpeg";
import banner2 from "../../assets/Image/Banner/2.jpeg";
import banner3 from "../../assets/Image/Banner/3.jpeg";
import banner4 from "../../assets/Image/Banner/4.jpeg";
import style from "./Banner.module.css";
const Banner = () => {
  return (
    <section className={style.banner}>
      <Swiper
        modules={[Autoplay]}
        slidesPerView={1}
        loop={true}
        autoplay={{
          delay: 3500,
          disableOnInteraction: false,
        }}
        className={style.bannerSwiper}
      >
        <SwiperSlide>
          <img src={banner1} alt="Banner 1" />
        </SwiperSlide>

        <SwiperSlide>
          <img src={banner2} alt="Banner 2" />
        </SwiperSlide>

        <SwiperSlide>
          <img src={banner3} alt="Banner 3" />
        </SwiperSlide>

        <SwiperSlide>
          <img src={banner4} alt="Banner 4" />
        </SwiperSlide>
      </Swiper>
    </section>
  );
};

export default Banner;
