
import Rectangle3 from "../assests/Rectangle3.png";

const ChooseUS = ({ title, description }) => {
    return (
        <div className="h-[600px] w-full flex justify-center items-center bg-gray-200 p-4 bg-cover  bg-no-repeat bg-center" style={{ backgroundImage: `url(${Rectangle3})` }}>
            <div className=" h-[40%] flex flex-col justify-center gap-2 w-[50%]  p-4">
                <h1 className="md:text-6xl text-xl font-bold font-bellefair">{title}</h1>
                <p>{description}</p>
            </div>
        </div>
    );
};

export default ChooseUS;
