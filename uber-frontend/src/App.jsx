import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./assets/pages/Home";
import UserLogin from "./assets/pages/userLogin";
import CaptainLogin from "./assets/pages/CaptainLogin";
import UserSignUp from "./assets/pages/userSignUp";
import CaptainSignUp from "./assets/pages/CaptainSignUp";

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<UserLogin />} />
        <Route path="/signUp" element={<UserSignUp />} />
        <Route path="/captain-login" element={<CaptainLogin />} />
        <Route path="/captain-signUp" element={<CaptainSignUp />} />
      </Routes>
    </div>
  );
};

export default App;
