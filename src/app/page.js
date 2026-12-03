import Hero from "@/components/home/Hero";
import Categories from "@/components/home/Categories";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import HowItWorks from "@/components/home/HowItWorks";
import CustomerReviews from "@/components/home/CustomerReviews";
import OwnerInvitation from "@/components/home/OwnerInvitation";
import FeaturedEquipment from "@/components/home/FeaturedEquipment";

const HomePage = () => {
  return (
    <>
      <Hero />
      <FeaturedEquipment />
      <Categories />
      <WhyChooseUs />
      <HowItWorks />
      <CustomerReviews />
      <OwnerInvitation />
    </>
  );
};

export default HomePage;