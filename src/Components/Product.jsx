
import img1 from "../assests/P2.png"
import img2 from "../assests/P1.png"
import img3 from "../assests/P3.png"
import v1 from "../assests/Vector.png"


import React, { useState } from "react";
import { FaHeart, FaSearch, FaPaperPlane } from "react-icons/fa";

const products = [
    { id: 1, name: "Blue Plate", image: img1 },
    { id: 2, name: "White Plate", image: img2 },
    { id: 3, name: "Orange Plate", image: img3 },
];

export default function Product() {
    const [index, setIndex] = useState(1);

    const prev = () =>
        setIndex((i) => (i === 0 ? products.length - 1 : i - 1));
    const next = () =>
        setIndex((i) => (i === products.length - 1 ? 0 : i + 1));

    return (
        <div className="w-full flex flex-col items-center py-10">
            <div className="text-center mb-10">
                <h2 className="md:text-3xl font-bellefair sm:text-lg max-sm:text-md font-serif gap-5 flex tracking-widest">
                    <img src={v1} className="sm:w-[100px]  max-sm:w-[80px]" alt="" />
                    OUR PRODUCT
                    <img src={v1} className="sm:w-[100px] max-sm:w-[80px]" alt="" />
                </h2>
                <p className="mt-1 text-sm text-gray-600">VIEW ALL</p>
            </div>

            <div className="relative md:w[400px] sm:w-[400px] max-sm:w-[200px] w-[600px] h-[500px] flex items-center justify-center">
                <button
                    className="absolute lg:-left-40 md:-left-28 sm:-left-16 max-sm:-left-16 -left-40 text-purple-600 text-black text-5xl z-20"
                    onClick={prev}
                >
                    ‹
                </button>

                <div className="relative w-full h-full flex items-center justify-center">
                    {products.map((item, i) => {
                        const isActive = i === index;
                        const leftIndex = (index - 1 + products.length) % products.length;
                        const rightIndex = (index + 1) % products.length;

                        return (
                            <div
                                key={item.id}
                                className={`
                  absolute rounded-xl overflow-hidden transition-all duration-500 shadow-xl
                  ${isActive ? "w-[90%] h-[85%] z-20 scale-100" : ""}
                  ${i === leftIndex ? "w-[80%] h-[70%] -left-32 lg:-left-32 md:-left-28 sm:-left-20 max-sm:-left-12 opacity-80 z-10 scale-90" : ""}
                  ${i === rightIndex ? "w-[80%] h-[75%] -right-32 lg:-right-32 md:-right-28 sm:-right-20 max-sm:-right-12 opacity-80 z-10 scale-90" : ""}
                  ${!isActive && i !== leftIndex && i !== rightIndex ? "opacity-0" : ""}
                `}
                            >
                                <div
                                    className="w-full h-full bg-cover bg-center "
                                    style={{
                                        backgroundImage: `url(${item.image})`,
                                    }}
                                ></div>

                                {isActive && (
                                    <div className="absolute bottom-0 left-0 w-full p-4 z-30
                    bg-gradient-to-t from-black via-black/60 to-transparent">
                                        <h3 className="text-white text-lg font-semibold tracking-wide">
                                            {item.name}
                                        </h3>

                                        <div className="flex items-center space-x-4 mt-3">
                                            <FaHeart className="text-red-500 text-xl cursor-pointer" />
                                            <FaSearch className="text-cyan-400 text-xl cursor-pointer" />
                                            <FaPaperPlane className="text-purple-500 text-xl cursor-pointer" />
                                        </div>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
                <div className="absolute bottom-[-35px] w-64 h-10 bg-black/20 blur-xl rounded-full"></div>
                <button
                    className="absolute -right-40 lg:-right-40 md:-right-28 sm:-right-16 max-sm:-right-16 text-purple-600 text-black text-5xl z-20"
                    onClick={next}
                >
                    ›
                </button>
            </div>
        </div>
    );
}


