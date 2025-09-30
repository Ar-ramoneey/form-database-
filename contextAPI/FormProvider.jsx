import { FormContext } from "./FormContext";
import { useState } from "react";

export const FormProvider = ({ children }) => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [activeTab, setActiveTab] = useState("login");
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  const value = {
    formData,
    handleChange,
    activeTab,
    setActiveTab,
    username,
    setUsername,
    password,
    setPassword,
    errors,
    setErrors,
  };
  return <FormContext.Provider value={value}>{children}</FormContext.Provider>;
};
