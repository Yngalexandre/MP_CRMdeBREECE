import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Profil from "../../pages/Profil";
import Home from "../../pages/Home";
import ResetPassword from "../../pages/ResetPassword";

const index = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} /> 
        <Route path="/profil" element={<Profil />} /> 
        <Route path="/reset-password/:token" element={<ResetPassword />} /> 
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
};

export default index;