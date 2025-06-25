import React from "react";
import Hero from "../components/Hero";
import Feature from "../components/Feature";
import Screenshots from "../components/screenshots";

const Home = () => {
  return (
    <>
      <Hero />

      {/* Features Section */}
      <div className="flex flex-col items-center justify-center gap-10 bg-[#9F52DE] py-10 px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-white text-center">
          Features
        </h1>

        <div className="grid  grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-6xl">
          <Feature
            featureLink="src/assets/images/speed.svg"
            featureName="Fast"
          />
          <Feature
            featureLink="src/assets/images/secure.svg"
            featureName="Secure"
          />
          <Feature
            featureLink="src/assets/images/custom.svg"
            featureName="Customizable"
          />
        </div>
      </div>

      <Screenshots />
    </>
  );
};

export default Home;
