/* eslint-disable no-unused-vars */
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const SIGNINGIN_API = "http://localhost:3000/api/sign-in";

const SigningIn = () => {
  const [data, setData] = useState({
    email: "",
    password: "",
  });
const navigate = useNavigate()

  const [error, setError] = useState({
    emailError: "",
    passwordError: "",
  });

  const handleChange = (event) => {
    const { id, value } = event.target;
    setData((prevData) => ({
      ...prevData,
      [id]: value,
    }));
  };
  const handleSigningButton = async (data) => {

    // email validation
    if (!data.email) {
      setError({ ...error, emailError: "Email is required.." });
      return;
    } else if (!/\S+@\S+\.\S+/.test(data.email)) {
      setError({ ...error, emailError: "Invalid Email Format" });
      return;
    } else {
      setError({ ...error, emailError: "" });
    }

    // password validation
    if (!data.password) {
      setError({ ...error, passwordError: "Password is required" });
      return;
    } else if (data.password.length < 6)
      setError({
        ...error,
        passwordError: "Password must be 6 character long",
      });
    else {
      setError({ ...error, passwordError: "" });
    }
    try {
      const response = await fetch(SIGNINGIN_API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",

        body: JSON.stringify({
          email: data.email,
          password: data.password,
        }),
      });
      const responseData = await response.json();

      if (response.ok) {
        console.log(responseData);
        navigate('/')
      }
    } catch (error) {
      console.log("signing error : ", error);
    }
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <div className="bg-white mx-[20%]   items-center border rounded-xl p-4 space-y-5 shadow-md ">
        <div className="">
          <h1 className="text-3xl  text-center text-[#D9D9D9] font-karla">
            Signing In Account
          </h1>
          <h5 className="text-center text-[8px] font-karla">
            Sign in to your account to enjoy all the services without any adc
            for free!
          </h5>
        </div>
        <div className="space-y-3">
          <input
            type="text"
            id="email"
            placeholder="Email Address"
            value={data.email}
            onChange={handleChange}
            className=" item-center text-[10px] border rounded-md w-full p-1.5"
          />
          {error.emailError && (
            <span className="text-red-500 text-[10px]">{error.emailError}</span>
          )}
          <br />
          <input
            type="text"
            id="password"
            placeholder="Password"
            value={data.set}
            onChange={handleChange}
            className=" item-center text-[10px] border rounded-md w-full p-1.5"
          />
          {error.passwordError && (
            <span className="text-red-500 text-[10px]">
              {error.passwordError}
            </span>
          )}
        </div>
        <div className="text-center">
          <button
            onClick={() => {
              handleSigningButton(data);
            }}
            className="bg-[#84C7AE] hover:bg-[#2a8c6a] text-white rounded-md mx-auto p-2 text-xs font-karla"
          >
            Login Account
          </button>
        </div>
        <div>
          <p className="text-[8px] text-center font-karla">
            Does not Have an Account?{" "}
            <Link to={"/register"}>
              <span className="underline font-bold font-karla cursor-pointer">
                Sign Up
              </span>
            </Link>
          </p>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default SigningIn;

// const createAccount = () => {
//   // email validation
//   if (!data.email) {
//     setError({ ...error, emailError: "Email is required.." });
//     return;
//   } else if (!/\S+@\S+\.\S+/.test(data.email)) {
//     setError({ ...error, emailError: "Invalid Email Format" });
//     return;
//   } else {
//     setError({ ...error, emailError: "" });
//   }

//   // password validation
//   if (!data.password) {
//     setError({ ...error, passwordError: "Password is required" });
//     return;
//   } else if (data.password.length < 6)
//     setError({
//       ...error,
//       passwordError: "Password must be 6 character long",
//     });
//   else {
//     setError({ ...error, passwordError: "" });
//   }

//   // toast message
//   toast.success("Account created successfully!", {
//     position: "top-center",
//     autoClose: 1000,
//     theme: "light",
//   });

//   // if (!emailError && !passwordError) {
//   //     console.log(data)
//   //     // console.log("Email:", data.email);
//   //     // console.log("Password:", data.password);

//   //   toast.success("Account created successfully!", {
//   //     position: "top-center",
//   //     theme: "light",
//   //   });
//   // }
// };
