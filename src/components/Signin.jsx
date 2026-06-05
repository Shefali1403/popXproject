import React, { useState } from "react";

const Signin = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  const validateField = (name, value) => {
    let error = "";

    if (name === "email") {
      if (!value.trim()) {
        error = "Email Address is required";
      } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
        error = "Please enter a valid email address";
      }
    }

    if (name === "password") {
      if (!value.trim()) {
        error = "Password is required";
      } else if (value.length < 6) {
        error = "Password must be at least 6 characters long";
      }
    }

    setErrors((prev) => ({
      ...prev,
      [name]: error,
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    validateField(name, value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    validateField("email", formData.email);
    validateField("password", formData.password);

    const emailValid = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(
      formData.email,
    );

    const passwordValid = formData.password.length >= 6;

    if (emailValid && passwordValid) {
      console.log("Login Success", formData);

      setFormData({
        email: "",
        password: "",
      });

      setErrors({
        email: "",
        password: "",
      });
    }
  };

  const isFormValid =
    formData.email && formData.password && !errors.email && !errors.password;

  return (
    <div className="flex justify-center items-center h-screen bg-gray-200 overflow-hidden px-4">
      <div className="bg-white w-full max-w-sm h-[100vh] rounded-lg shadow-lg p-6">
        <h2 className="text-4xl font-bold text-gray-900 leading-tight">
          Signin to your PopX
          <br />
          account
        </h2>

        <p className="text-gray-500 mt-4 mb-8">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <label className="block text-sm text-purple-600 mb-1">
              Email Address <span className="text-red-500">*</span>
            </label>

            <input
              type="email"
              name="email"
              placeholder="Enter email address"
              value={formData.email}
              onChange={handleChange}
              className={`w-full border rounded-md p-3 focus:outline-none ${
                errors.email
                  ? "border-red-500"
                  : "border-gray-300 focus:border-purple-600"
              }`}
            />

            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          <div>
            <label className="block text-sm text-purple-600 mb-1">
              Password <span className="text-red-500">*</span>
            </label>

            <input
              type="password"
              name="password"
              placeholder="Enter password"
              value={formData.password}
              onChange={handleChange}
              className={`w-full border rounded-md p-3 focus:outline-none ${
                errors.password
                  ? "border-red-500"
                  : "border-gray-300 focus:border-purple-600"
              }`}
            />

            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={!isFormValid}
            className={`mt-6 py-3 rounded-md font-medium text-white transition ${
              isFormValid
                ? "bg-purple-600 hover:bg-purple-700"
                : "bg-purple-300 cursor-not-allowed"
            }`}
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Signin;
