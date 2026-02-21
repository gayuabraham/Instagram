import React from "react";
import { FaBookmark } from "react-icons/fa";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import "./Home.css";

const Sides = () => {
  const navigate = useNavigate();

  const savedCount = useSelector(
  (state) => state.posts?.filter((p) => p.saved).length
);


  return (
    <div className="sidebar">
      
      <img src="/Instagram-Logo-.png" className="logo"  />

      <ul>
        <li onClick={() => navigate("/home")}>Home</li>
        <li>Search</li>
        <li>Explore</li>
        <li>Reels</li>
        <li>Notifications</li>
        <li>Create</li>

        <li onClick={() => navigate("/saved")}>
          <FaBookmark /> Saved ({savedCount})
        </li>
      </ul>
    </div>
  );
};

export default Sides;
