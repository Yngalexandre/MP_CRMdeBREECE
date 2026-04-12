import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Profil from "../../pages/Profil";
import Home from "../../pages/Home";
import ResetPassword from "../../pages/ResetPassword";
import Stats from "../../pages/Stats";
import Navbar from "../Navbar";

const index = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} /> 
        <Route path="/stats" element={<Stats />} /> 
        <Route path="/profil" element={<Profil />} /> 
        <Route path="/reset-password/:token" element={<ResetPassword />} /> 
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
};

export default index;