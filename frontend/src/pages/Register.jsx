import { useState } from "react";
import API from "../utils/axios";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    address: "",
    mobileNumber: "",
    email: "",
    password: "",
    role: "employee",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/auth/register", form);
      alert("Registered Successfully");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.msg || "Error");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen">
      <form
        onSubmit={handleSubmit}
        className="p-6 bg-white shadow rounded w-80 space-y-3"
      >
        <h2 className="text-xl font-bold">Register</h2>

        <input
          name="name"
          placeholder="Name"
          onChange={handleChange}
          className="input"
        />
        <input
          name="address"
          placeholder="Address"
          onChange={handleChange}
          className="input"
        />
        <input
          name="mobileNumber"
          placeholder="Mobile"
          onChange={handleChange}
          className="input"
        />
        <input
          name="email"
          placeholder="Email"
          onChange={handleChange}
          className="input"
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
          className="input"
        />

        <select name="role" onChange={handleChange} className="input">
          <option value="employee">Employee</option>
          <option value="admin">Admin</option>
        </select>

        <button className="bg-blue-500 text-white w-full p-2 rounded">
          Register
        </button>
      </form>
    </div>
  );
};

export default Register;
