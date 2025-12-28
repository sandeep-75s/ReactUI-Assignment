import React, { createContext, useState } from "react";

export const LandingContext = createContext();

export const LandingProvider = ({ children }) => {
  const [landingData, setLandingData] = useState({
    businessName: "Business Name",
    aboutTitle: "About Company",
    message:"message",
    aboutDescription: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.lorem",
    chooseTitle: "Why Choose Us?",
    chooseDescription: "We provide the best services in the industry."
  });

  return (
    <LandingContext.Provider value={{ landingData, setLandingData }}>
      {children}
    </LandingContext.Provider>
  );
};
