// import React from "react";
import HomeImage from "../assests/Home1.png"
import image from "../assests/img2.png"
import bg from "../assests/Frame.png";
import Rectangle from "../assests/Rectangle.png";
import Rectangle2 from "../assests/Rectangle2.png";


import React, { useContext } from "react";
import AboutSection from "./AboutSection";
import ChooseUS from "./ChooseUS";
import Product from "./Product";
import Gallery from "./Gallery";
import FooterMessage from "./Footer";
import { LandingContext } from "./LandingContext";

const Home = () => {
    const { landingData } = useContext(LandingContext);

    return (

        <div className="flex flex-col gap-6">
            <div className=" h-auto w-full flex flex-col gap-6  ">
                <div>
                    <div className="flex justify-end">
                        <div className=" relative  rounded-l-3xl  h-full w-[75%] ">
                            <img src={HomeImage} alt="Home" className=" object-fit rounded-l-3xl w-full h-[400px]" />
                        </div>
                        <div className=" backdrop-blur-sm bg-black/30 p-6 rounded-xl absolute  top-60 max-sm:left-20 sm:left-32 md:left-48 lg:left-60 xl:left-80 2xl:90  h-[150px] w-[100px] z-index-10">
                            <div className="flex flex-col items-center gap-2 ">
                                <div className="flex flex-col items-center ">
                                    <h1 className="text-white text-2xl  ">650K</h1>
                                    <p className="text-white text-sm">Subscribe</p>
                                </div>
                                <div className="flex flex-col items-center">
                                    <h1 className="text-white text-2xl">5000</h1>
                                    <p className="text-white text-sm">Post</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="w-full md:w[80%] sm:w-[100%] h-[auto] max-sm:flex-wrap h-[200px] flex items-center justify-around ">
                    <div>
                        <img src={image} alt="image" className="h-[90px] w-[90px] object-cover rounded-[50%]" />
                    </div>
                    <div className="grid md:w-[40%]  grid-flow-col grid-rows-2 h-full">
                        <div className=" md:w-[100%] flex items-center  h-[100%]">
                            <h1 className="text-4xl w-full font-bellefair font-bold">{landingData.businessName}</h1>
                        </div>
                        <div className="grid justify-center grid-cols-2  w-full   h-[100%]">
                            <div className="w-full h-full k  bg-cover flex items-center font-bold" >
                                <p>Subscribe</p>
                            </div>
                            <p className="flex items-center font-bellefair ">{landingData.message}</p>
                        </div>

                    </div>
                    <div className="lg:w-full md:w-[80%] md:w[60%] sm:w[20%] max-sm:w[30%] max-w-sm sm:p-6 p-2 md:p-6 rounded-2xl 
                    bg-gradient-to-r from-pink-500 to-indigo-600 
                    text-white shadow-lg flex flex-col gap-4">
                        <div>
                            <h2 className="text-xl font-semibold">Reach us</h2>
                            <p className="text-sm opacity-80">Let's connect and talk.</p>
                        </div>
                        <div className="flex items-center justify-between max-sm:gap-1 max-sm:gap-6 max-sm:items-end sm:gap-2 gap-8 text-2xl">
                            <i className="fa-brands fa-whatsapp"></i>
                            <i className="fa-solid fa-phone"></i>
                            <i className="fa-solid fa-envelope"></i>
                            <i className="fa-solid fa-location-dot"></i>
                            <i className="fa-solid fa-store"></i>
                        </div>
                    </div>
                </div>
                <div className="h-[100px]  bg-cover bg-center"
                    style={{ backgroundImage: `url(${bg})` }}
                >
                </div>
                <div className="flex justify-end relative">
                    <div className=" relative  rounded-l-3xl  sm:w-[85%] md:w-[70%] h-[400px] w-[65%] ">
                        <img src={Rectangle} alt="Home" className=" rounded-l-3xl w-full h-full" />
                    </div>
                    <div className=" absolute top-48 left-48 max-sm:left-10 max-sm:w-[200px]  rounded-3xl  h-[300px] w-[35%] md:w-[50%]  sm:left-16">
                        <img src={Rectangle2} alt="Home" className=" rounded-3xl w-full h-full" />
                    </div>
                </div>

                <AboutSection
                    title={landingData.aboutTitle}
                    description={landingData.aboutDescription}
                />

                <ChooseUS
                    title={landingData.chooseTitle}
                    description={landingData.chooseDescription}
                />

                <Product />
                <Gallery />
                <FooterMessage />
            </div>
        // </div>
    );
};

export default Home;
