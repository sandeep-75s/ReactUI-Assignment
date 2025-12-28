

import v1 from "../assests/Vector.png"
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import { EffectCoverflow, Pagination } from "swiper/modules";
import img1 from "../assests/Group650.png"
import img2 from "../assests/Group649.png"
import img3 from "../assests/img1.png"
const Slider = () => {
    const slides = [
        {
            id: 1,
            img: img1,
            icon: "/your-images/icon1.png",
            name: "John Doe"
        },
        {
            id: 2,
            img: img2,
            icon: "/your-images/icon2.png",
            name: "Sarah Smith"
        },
        {
            id: 3,
            img: img3,
            icon: "/your-images/icon3.png",
            name: "Michael Lee"
        }
    ];

    return (
        <div style={{ width: "100%", padding: "40px 0" }}>
            <div className="w-full h-[150px] flex justify-center items-center    ">
                <div className="w-[50%] text-5xl justify-around items-center flex h-[80%]  ">
                    <div className="text-center justify-center items-center gap-4 flex">
                        <img src={v1} className="max-sm:w-[80px]" alt="v1" />
                        <div className="md:text-3xl text-lg">
                            <h1>OUR</h1>
                            <h1>GALLERY</h1>
                        </div>
                        <img src={v1} className="max-sm:w-[80px]" alt="v1" />
                    </div>
                </div>
            </div>
            <Swiper
                effect={"coverflow"}
                grabCursor={true}
                centeredSlides={true}
                slidesPerView={"auto"}
                coverflowEffect={{
                    rotate: 0,
                    stretch: 0,
                    depth: 150,
                    modifier: 2.5,
                    slideShadows: false,
                }}
                pagination={true}
                modules={[EffectCoverflow, Pagination]}
                className="mySwiper"
            >
                {slides.map((s) => (
                    <SwiperSlide
                        key={s.id}
                        className="max-sm:w[200px] max-sm:h[200px] "
                        style={{
                            background: "#fff",
                            width: "500px",
                            height: "420px",
                            borderRadius: "20px",
                            overflow: "hidden",
                            boxShadow: "0px 10px 35px rgba(0,0,0,0.25)",
                        }}
                    >
                        <img
                            src={s.img}
                            className="max-sm:w[80%] sm:w[80%] max-sm:h[200px] "
                            alt=""
                            style={{
                                width: "100%",
                                height: "300px",
                                objectFit: "cover",
                            }}
                        />

                        <div style={{ padding: "15px", textAlign: "center" }}>
                            <img
                                src={s.icon}
                                alt=""
                                style={{
                                    width: "60px",
                                    height: "60px",
                                    borderRadius: "50%",
                                    marginBottom: "10px",
                                    border: "2px solid #ddd",
                                    objectFit: "cover"
                                }}
                            />
                            <h3 style={{ margin: 0 }}>{s.name}</h3>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default Slider;

