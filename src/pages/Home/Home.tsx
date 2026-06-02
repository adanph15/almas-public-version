
import { CollectionsSection } from '../Hero/components/CollectionsSection';
import { SocialProof } from '../Hero/components/SocialProof';
import { WhyChooseUs } from '../Hero/components/WhyChooseUs';
import { Hero } from '../Hero/Hero';
import "../../index.css"

const Divider = () => (
  <div className="w-full flex justify-center py-16">
    <div className="h-[2px] w-40 bg-white/10 rounded-full" />
  </div>
);

const Home = () => {
  return (
    <div className="w-full flex flex-col gap-15  pb-20">
      <Hero />
      <CollectionsSection />
      <Divider />
      <WhyChooseUs />
      <SocialProof />
    </div>
  );
};

export default Home;