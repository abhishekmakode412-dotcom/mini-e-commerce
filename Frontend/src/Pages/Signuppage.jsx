
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../CSS/Signup.css";

const SignupPage = () => {

  const navigate = useNavigate();

  const [formdata, setformdata] = useState({
    name: "",
    email: "",
    password: "",
    phone: ""
  });

  // Input fields ki value update karne ke liye
  const handlechange = (e) => {
    setformdata({
      ...formdata,
      [e.target.name]: e.target.value
    });
  };

  // Form submit karne ke liye
  const handlesubmit = async (e) => {
    e.preventDefault();

    console.log("User Data:", formdata);

    try {
      const response = await axios.post(
        "http://localhost:4007/user/signup",
        formdata
      );

      console.log("Server Response:", response.data);

      alert("Signup Successful!");
      navigate("/");

    } catch (error) {
      console.log(
        "Signup Error:",
        error.response?.data || error.message
      );

      alert(error.response?.data?.message || "Signup Failed!");
    }
  };

  return (
    <div className="main_box">

      <div className="head_box">
        SIGNUP
      </div>

      <div className="detail_box">

        <form onSubmit={handlesubmit}>

          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            value={formdata.name}
            onChange={handlechange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={formdata.email}
            onChange={handlechange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={formdata.password}
            onChange={handlechange}
            minLength={6}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Enter Mobile Number"
            value={formdata.phone}
            onChange={handlechange}
            required
          />

          <button type="submit" className="btn">
            SIGNUP
          </button>

        </form>

      </div>
    </div>
  );
};

export default SignupPage;
