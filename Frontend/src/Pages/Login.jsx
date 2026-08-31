import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

const Login = () => {
  let [LoginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  let Navigate = useNavigate();

  async function LoginApi() {
    let response = await axios.post(
      "http://localhost:4000/Loing/Login",
      LoginData,
    );

    console.log("This response", response);
  }

  return (
    <div className="bg-white h-screen w-full flex justify-center items-center">
      <div className="bg-gray-100 h-120 w-120 rounded-lg flex justify-center items-center flex-col gap-10 border">
         <div className="bg-blue-900 h-30 w-30 rounded-full"></div> 
        <input
          onChange={function (e) {
            setLoginData({
              ...LoginData,
              email: e.target.value,
            });
          }}
          className="bg-white h-10 w-80 p-3 rounded-md border"
          placeholder="Enter your email"
          type="text"
        />

        <input
          onChange={function (e) {
            setLoginData({
              ...LoginData,
              password: e.target.value,
            });
          }}
          className="bg-white h-10 w-80 p-3 rounded-md border"
          placeholder="Enter your Password"
          type="text"
        />

        <button
          onClick={LoginApi}
          className="bg-blue-500 h-10 w-80 rounded-md border"
        >
          Login
        </button>

        <Link to="/registrrion" className="text-blue-600 font-bold">
          Sign Up
        </Link>
      </div>
    </div>
  );
};

export default Login;
