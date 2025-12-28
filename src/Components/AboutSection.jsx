
import Rectangle3 from "../assests/Rectangle3.png";
const AboutSection = ({ title, description }) => {
    return (
        <div className="grid md:grid-cols-3  p-4 justify-around mt-20 h-auto w-full " >
            <div className=" md:text-4xl text-2xl font-bellefair  flex flex-col justify-center text-center items-center">
                <h1>{title}</h1>
            </div>
            <div className=" md:text-xl  h-full flex flex-col justify-center p-4">
                <p>{description}</p>
            </div>
            <div className=" flex items-end justify-center ">
                <button className=" font-bellefair w-[150px] h-[50px]  rounded  border-[1px] border-black">
                    We are Hiring
                </button>
            </div>
        </div>
    );
};

export default AboutSection;
