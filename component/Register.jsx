import React from "react";
import { useFormContext } from "../contextAPI/FormContext";

export default function Register() {
  const { formData, handleChange, errors, setErrors } = useFormContext();
  const handleSubmit = (e) => {
    e.preventDefault();

    //Validation
    const validationErrors = {};
    if (!formData.username.trim()) {
      validationErrors.username = "This field is required";
    }
    if (!formData.email.trim()) {
      validationErrors.email = "This field is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      validationErrors.email = "Email is invalid";
    }
    if (!formData.password.trim()) {
      validationErrors.password = "This field is required";
    } else if (formData.password.length < 6) {
      validationErrors.password = "Password must be at least 6 characters";
    }
    if (!formData.confirmPassword.trim()) {
      validationErrors.confirmPassword = "This field is required";
    } else if (formData.confirmPassword !== formData.password) {
      validationErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(validationErrors);
  };

  return (
    <div>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-3 w-[400px]  mt-6"
        noValidate
      >
        <input
          className="border-b focus:outline-none py-2 px-2"
          onChange={handleChange}
          type="text"
          name="username"
          placeholder="Username"
          required
        />
        {errors.username && (
          <p className="text-xs text-red-500 -mt-1 mb-1">{errors.username}</p>
        )}
        <input
          className="border-b focus:outline-none  py-2 px-2"
          onChange={handleChange}
          type="email"
          name="email"
          placeholder="Email"
          required
        />
        {errors.email && (
          <p className="text-xs text-red-500 -mt-1 mb-1">{errors.email}</p>
        )}
        <input
          className="border-b focus:outline-none  py-2 px-2"
          onChange={handleChange}
          type="password"
          name="password"
          id="password"
          placeholder="Password"
          required
        />
        {errors.password && (
          <p className="text-xs text-red-500 -mt-1 mb-1">{errors.password}</p>
        )}
        <input
          className="border-b focus:outline-none  py-2 px-2"
          onChange={handleChange}
          type="password"
          name="confirmPassword"
          id="confirmPassword"
          placeholder="Confirm Password"
          required
        />
        {errors.confirmPassword && (
          <p className="text-xs text-red-500 -mt-1 mb-1">
            {errors.confirmPassword}
          </p>
        )}
        <button className="bg-gray-400 py-2 rounded-2xl hover:bg-gray-500 font-semibold text-[20px] mt-4">
          Register
        </button>
      </form>
    </div>
  );
}
