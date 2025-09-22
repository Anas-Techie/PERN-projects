import React, { useEffect, useState } from "react";
import { Navigate, useNavigate, Route } from "react-router-dom";

// const PrivateRoute = ({ element: Component, ...rest }) => {

//   return authenticated ? (
//     <Route {...rest} element={<Component />} />
//   ) : (
//     <Navigate to="/login" />
//   );
// };

const HomePage = () => {
  const [authenticated, setAuthenticated] = useState(false);
  const navigate = useNavigate()

  useEffect(() => {
    const checkAuthentication = async () => {
      try {
       
        const res = await fetch("http://localhost:3000/api", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
        });
        console.log(res)
        if (!res.ok && res.status === 403) {
          navigate("/login")
          setAuthenticated(true);
        } else {
          setAuthenticated(false);
        }
      } catch (error) {
        console.log("Error checking authentication:", error);
        setAuthenticated(false);
      }
    };

    checkAuthentication();
  }, []);

  return (
    <div>
      <div>Home Page</div>
    </div>
  );
};

export default HomePage;

// fetch("http://localhost:3000/", {
//   method: "GET",
//   headers: {
//     "Content-Type": "application/json",
//   },
// })
