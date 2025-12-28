import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { LandingContext } from "./LandingContext";

const EditFormPage = () => {
  const { landingData, setLandingData } = useContext(LandingContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ ...landingData });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLandingData(formData);
    navigate("/");
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl p-8 w-full max-w-2xl shadow-xl flex flex-col gap-5"
      >
        <h2 className="text-2xl font-bold text-center">Edit Landing Page</h2>

        <div>
          <label className="font-semibold">Business Name</label>
          <input
            type="text"
            name="businessName"
            value={formData.businessName}
            onChange={handleChange}
            className="w-full border-2 border-gray-300 rounded px-3 py-2 mt-1 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="font-semibold">Message</label>
          <input
            type="text"
            name="message"
            value={formData.message}
            onChange={handleChange}
            className="w-full border-2 border-gray-300 rounded px-3 py-2 mt-1 focus:outline-none focus:border-blue-500"
          />
        </div>


        <div>
          <label className="font-semibold">About Section Description</label>
          <textarea
            name="aboutDescription"
            value={formData.aboutDescription}
            onChange={handleChange}
            rows={4}
            className="w-full border-2 border-gray-300 rounded px-3 py-2 mt-1 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="font-semibold">Why Choose Us Description</label>
          <textarea
            name="chooseDescription"
            value={formData.chooseDescription}
            onChange={handleChange}
            rows={4}
            className="w-full border-2 border-gray-300 rounded px-3 py-2 mt-1 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex justify-between mt-4">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="bg-gray-300 hover:bg-gray-400 text-black font-bold py-2 px-6 rounded"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditFormPage;
