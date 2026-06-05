import React, { useState } from "react";

const Signup = () => {
  const [formData, setFormData] = useState({
    fullname: "",
    phoneno: "",
    email: "",
    password: "",
    companyname: "",
    agency: "",
  });

  const [errors, setErrors] = useState({});

  const validateField = (name, value) => {
    let error = "";

    switch (name) {
      case "fullname":
        if (!value.trim()) {
          error = "Full Name is required";
        }
        break;

      case "phoneno":
        if (!value.trim()) {
          error = "Phone Number is required";
        } else if (!/^\d{10}$/.test(value)) {
          error = "Phone Number must be 10 digits";
        }
        break;

      case "email":
        if (!value.trim()) {
          error = "Email Address is required";
        } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
          error = "Please enter a valid email address";
        }
        break;

      case "password":
        if (!value.trim()) {
          error = "Password is required";
        } else if (value.length < 6) {
          error = "Password must be at least 6 characters";
        }
        break;

      default:
        break;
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

    if (errors[name]) {
      validateField(name, value);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    validateField("fullname", formData.fullname);
    validateField("phoneno", formData.phoneno);
    validateField("email", formData.email);
    validateField("password", formData.password);

    const fullnameValid = formData.fullname.trim() !== "";
    const phoneValid = /^\d{10}$/.test(formData.phoneno);
    const emailValid = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(
      formData.email,
    );
    const passwordValid = formData.password.length >= 6;

    if (fullnameValid && phoneValid && emailValid && passwordValid) {
      console.log("Account Created", formData);

      setFormData({
        fullname: "",
        phoneno: "",
        email: "",
        password: "",
        companyname: "",
        agency: "",
      });

      setErrors({
        fullname: "",
        phoneno: "",
        email: "",
        password: "",
      });
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-200 overflow-hidden px-4">
      <div className="bg-white w-full max-w-sm h-[100vh] rounded-lg shadow-lg p-6 overflow-y-auto">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">
          Create your PopX <br />
          account
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 flex-1">
          <div>
            {errors.fullname && (
              <p className="text-red-500 text-sm mb-1">{errors.fullname}</p>
            )}

            <input
              type="text"
              name="fullname"
              placeholder="Full Name*"
              value={formData.fullname}
              onChange={handleChange}
              onBlur={(e) => validateField(e.target.name, e.target.value)}
              className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:border-purple-600"
            />
          </div>

          <div>
            {errors.phoneno && (
              <p className="text-red-500 text-sm mb-1">{errors.phoneno}</p>
            )}

            <input
              type="text"
              name="phoneno"
              placeholder="Phone Number*"
              value={formData.phoneno}
              onChange={handleChange}
              onBlur={(e) => validateField(e.target.name, e.target.value)}
              className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:border-purple-600"
            />
          </div>

          <div>
            {errors.email && (
              <p className="text-red-500 text-sm mb-1">{errors.email}</p>
            )}

            <input
              type="email"
              name="email"
              placeholder="Email Address*"
              value={formData.email}
              onChange={handleChange}
              onBlur={(e) => validateField(e.target.name, e.target.value)}
              className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:border-purple-600"
            />
          </div>

          <div>
            {errors.password && (
              <p className="text-red-500 text-sm mb-1">{errors.password}</p>
            )}

            <input
              type="password"
              name="password"
              placeholder="Password*"
              value={formData.password}
              onChange={handleChange}
              onBlur={(e) => validateField(e.target.name, e.target.value)}
              className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:border-purple-600"
            />
          </div>

          <div>
            <input
              type="text"
              name="companyname"
              placeholder="Company Name"
              value={formData.companyname}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:border-purple-600"
            />
          </div>

          <div>
            <p className="text-sm font-medium text-gray-700 mb-2">
              Are you an Agency? <span className="text-red-500">*</span>
            </p>

            <div className="flex gap-6">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="agency"
                  value="yes"
                  checked={formData.agency === "yes"}
                  onChange={handleChange}
                />
                Yes
              </label>

              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="agency"
                  value="no"
                  checked={formData.agency === "no"}
                  onChange={handleChange}
                />
                No
              </label>
            </div>
          </div>

          <button
            type="submit"
            className="mt-auto bg-purple-600 text-white py-3 rounded-md font-medium hover:bg-purple-700 transition"
          >
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
};

export default Signup;
