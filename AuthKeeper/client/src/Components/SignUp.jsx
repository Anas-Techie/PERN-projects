/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const SIGNUP_API = "http://localhost:3000/api/sign-up";

const SignUp = () => {
  const [data, setData] = useState({
    userName: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState({
    emailError: "",
    passwordError: "",
  });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setData((prevData) => ({
      ...prevData,
      [id]: value,
    }));
  };
  const handleSignUpButton = async (data) => {
    try {
      const res = await fetch(SIGNUP_API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: data.userName,
          email: data.email,
          password: data.password,
        }),
      });
      const resData = await res.json();
      if (res.ok) {
        console.log(resData);
      }

      // toast message
      // toast.success("Registration Successful!", {
      //   position: "top-center",
      //   autoClose: 1000,
      //   theme: "light",
      // });
    } catch (error) {
      // toast message
      // toast.success(error.message, {
      //   position: "top-center",
      //   autoClose: 1000,
      //   theme: "light",
      // });
      console.log("handle submit error", error);
    }

    // setUsers({
    //   name: data.name,
    //   email: data.email,
    //   password: data.password,
    // });
    // setData((preValue) => [
    //   ...preValue,
    //   {
    //     name: data.name,
    //     email: data.email,
    //     password: data.password,
    //   },
    // ]);
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <div className="bg-white mx-[20%]   items-center border rounded-xl p-4 space-y-5 shadow-md ">
        <div className="">
          <h1 className="text-3xl  text-center text-[#D9D9D9] font-karla">
            Create An Account
          </h1>
          <h5 className="text-center text-[8px] font-karla">
            Create an account to enjoy all the services without any adc for
            free!
          </h5>
        </div>
        <div className="space-y-3">
          <input
            type="text"
            placeholder="User Name"
            id="userName"
            value={data.userName}
            // onChange={(e) => setData({ ...data, userName: e.target.value })}
            onChange={handleChange}
            className=" item-center text-[10px] border rounded-md w-full p-1.5"
          ></input>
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
            value={data.password}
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
          {/* SIGNING BUTTON */}
          <button
            onClick={() => {
              handleSignUpButton(data);
            }}
            className="bg-[#84C7AE] hover:bg-[#2a8c6a] text-white rounded-md mx-auto p-2 text-xs font-karla"
          >
            Create Account
          </button>
        </div>
        {/* ALREADY HAVE AN ACCOUNT */}
        <div>
          <p className="text-[8px] text-center font-karla">
            Already Have an Account?{" "}
            <Link to={"/"}>
              <span className="underline font-bold font-karla cursor-pointer">
                Sign in
              </span>
            </Link>
          </p>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};
export default SignUp;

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
