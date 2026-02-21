import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "../Components/LoginPage/Login";
import Signup from "../Components/SignupPage/Signup";
import Home from "../Components/HomePage/Home";
import Saved from "../Components/SavedPage/Saved";
import ProtectedRoute from "../Components/Authisation/ProtectedRoute";
import Bottom from "../Components/Footer/Bottom"

const Routing = () => {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
       <Route path="/" element={<Bottom />} />
      

      <Route
        path="/home"
        element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        }
      />

      <Route
        path="/saved"
        element={
          <ProtectedRoute>
            <Saved />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
};

export default Routing;
