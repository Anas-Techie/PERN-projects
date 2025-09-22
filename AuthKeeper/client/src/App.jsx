import {
  BrowserRouter,
  Routes,
  Route,
  Outlet,
  Navigate,
} from "react-router-dom";
import SignUp from "./Components/SignUp";
import SigningIn from "./Components/SigningIn";
import HomePage from "./Components/HomePage";


// const PrivateRoute = () => {
//   const auth = { token: false };
//   return auth.token ? <Outlet /> : <Navigate to={"/login"} />;
// };



function App() {
  return (
    <div className="h-screen w-screen bg-bg_home bg-cover bg-center">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage/>} />
          <Route path="/register" element={<SignUp />} />
          <Route path="/login" element={<SigningIn />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;

{
  /* <Route element={<PrivateRoute />}>
            <Route path="/" exact element={<HomePage />} />
          </Route> */
}
