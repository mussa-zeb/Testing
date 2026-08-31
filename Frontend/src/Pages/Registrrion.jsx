import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

const Registrrion = () => {
  let [registrrionData, setregistrrionData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  let Navigate = useNavigate();

  async function registrrionApiPoat() {
    let response = await axios.post(
      "http://localhost:4000/Loing/registrrion",
      registrrionData,
    );

    console.log("This response", response);
  }

  return (
    <div className="bg-white h-screen w-full flex justify-center items-center">
      <div className="bg-gray-100 h-150 w-120 rounded-lg flex justify-center items-center flex-col gap-10 border">
         <div className="bg-blue-900 h-30 w-30 rounded-full"></div> 
        <input
          onChange={function (e) {
            setregistrrionData({
              ...registrrionData,
              name: e.target.value,
            });
          }}
          className="bg-white h-10 w-80 p-3 rounded-md border"
          placeholder="Enter your name"
          type="text"
        />

        <input
          onChange={function (e) {
            setregistrrionData({
              ...registrrionData,
              email: e.target.value,
            });
          }}
          className="bg-white h-10 w-80 p-3 rounded-md border"
          placeholder="Enter your email"
          type="text"
        />

        <input
          onChange={function (e) {
            setregistrrionData({
              ...registrrionData,
              password: e.target.value,
            });
          }}
          className="bg-white h-10 w-80 p-3 rounded-md border"
          placeholder="Enter your Password"
          type="text"
        />

        <input
          onChange={function (e) {
            setregistrrionData({
              ...registrrionData,
              confirmPassword: e.target.value,
            });
          }}
          className="bg-white h-10 w-80 p-3 rounded-md border"
          placeholder="Enter your confirmPassword"
          type="text"
        />

        <button
          onClick={registrrionApiPoat}
          className="bg-blue-500 h-10 w-80 rounded-md border"
        >
          Sign Up
        </button>

        <Link to="/" className="text-blue-600 font-bold">
          Login
        </Link>
      </div>
    </div>
  );
};

export default Registrrion;
