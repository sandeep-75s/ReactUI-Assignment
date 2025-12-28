import React from "react";
import { useNavigate } from "react-router-dom";


const Navbar = () => {
    const navigate = useNavigate();

    return (
        <div className="h-full flex justify-between items-center px-6 m-4 py-1">
            <div className="w-32 sm:w-40 md:w-32 lg:w-32 xl:w-36 2xl:w-40 object-contain select-none">
                {/* <img src={logo} alt="Logo" /> */}
                <h1 className="text-2xl">LOGO</h1>
            </div>
            <div>
                <button
                    onClick={() => navigate("/edit")}
                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                >
                    Form
                </button>
            </div>
        </div>
    );
};

export default Navbar;
