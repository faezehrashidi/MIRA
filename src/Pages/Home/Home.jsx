import Accordion from "../../Components/Accordion/Accordion";
import Banner from "../../Components/Banner/Banner";
import BestSellers from "../../Components/BestSellers/BestSellers";
import Categories from "../../Components/Categories/Categories";
import Customer from "../../Components/Customer/Customer";
import Featured from "../../Components/Featured/Featured";
import NewArrivals from "../../Components/NewArrivals/NewArrivals";
import PromoBanner from "../../Components/PromoBanner/PromoBanner";

const Home = () => {
  return (
    <>
      <Banner />
      <Categories />
      <Featured />
      <NewArrivals />
      <PromoBanner />
      <BestSellers />
      <Customer />
      <Accordion />
    </>
  );
};

export default Home;
