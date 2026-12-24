import PropertiesHero from '../sections/PropertiesHero';
import PropertiesGrid from '../sections/PropertiesGrid';
import AboutLandBanks from '../sections/AboutLandBanks';

const Properties = () => {
  return (
    <div className="pt-24 bg-white overflow-hidden min-h-screen">
      <PropertiesHero />
      <PropertiesGrid />
      <AboutLandBanks />
    </div>
  );
};

export default Properties;
