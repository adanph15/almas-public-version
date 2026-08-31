
import { CollectionsSection } from './components/CollectionsSection';
import { SocialProof } from './components/SocialProof';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Hero } from './components/Hero';
import Faqs from './components/Faqs';
import "../../index.css"
import ContactSection from './components/ContactSection';

type DividerProps = {
  isVisible?: boolean;
};

const Divider = ({ isVisible = true }: DividerProps) => {

  return (
    <div className="flex w-full justify-center py-16">
      {isVisible && (
        <div className="h-px w-40 rounded-full bg-linear-to-r from-transparent via-[#E9C886]/25 to-transparent" />
      )}
    </div>
  );
};


const Home = () => {
  
  return (
    <div className="w-full flex flex-col gap-15 pb-20">
      <Hero />
      <CollectionsSection />
      <Divider isVisible={false} />
      <WhyChooseUs />
      <Divider isVisible={false} />
      <SocialProof />
      <Divider isVisible={false} />
      <Faqs />
      <Divider />
      <ContactSection />
    </div>
  );
};

export default Home;