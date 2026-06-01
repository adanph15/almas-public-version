
import { CollectionsSection } from '../Hero/components/CollectionsSection';
import { SocialProof } from '../Hero/components/SocialProof';
import { WhyChooseUs } from '../Hero/components/WhyChooseUs';
import { Hero } from '../Hero/Hero';
import "../../index.css"


const Home = () => {
  return (
    <div className="w-full flex flex-col gap-15">
      <Hero />
      <CollectionsSection />
      <WhyChooseUs />
      <SocialProof />
    </div>
  );
};

export default Home;