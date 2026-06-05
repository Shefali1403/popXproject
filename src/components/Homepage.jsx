import React from "react";
import { useNavigate } from "react-router-dom";

const Homepage = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-gray-200 h-screen overflow-hidden flex justify-center items-center px-4">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-sm h-[100vh] p-6 flex flex-col justify-between">
        <div className="flex-1 flex flex-col justify-center">
          <h2 className="text-3xl font-bold text-gray-900">Welcome to PopX</h2>

          <p className="text-gray-500 mt-4 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
            eiusmod tempor incididunt ut labore.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <button
            className="bg-purple-600 text-white py-3 rounded-md font-medium hover:cursor-pointer hover:bg-purple-800"
            onClick={() => navigate("/signup")}
          >
            Create Account
          </button>

          <button
            className="bg-purple-200 text-purple-900 py-3 rounded-md font-medium hover:cursor-pointer hover:bg-purple-300"
            onClick={() => navigate("/signin")}
          >
            Already Registered? Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default Homepage;
