"use client";
import React, { useState } from "react";
import "../../assets/styles/header.css";
import ExploreMega from "./ExploreMega";
import Sidebar from "./Sidebar";
import { FaBars, FaBell, FaUserCircle } from "react-icons/fa";

const DesktopNavbar = () => {
  const [explore, setExplore] = useState(false);
  const [sidebar, setSidebar] = useState(false);

  return (
    <>
      <div className="cd-header">
        <div className="cd-left">
          <FaBars onClick={() => setSidebar(true)} className="cd-icon" />
          <h4 className="cd-logo">collegedunia</h4>
          <span className="cd-goal">Select Goal ▼</span>
        </div>

        <div className="cd-search">
          <input placeholder="Search for Colleges, Exams, Courses and More.." />
        </div>

        <div className="cd-right">
          <span>Write a Review</span>
          <button className="cd-btn">Get Upto ₹300*</button>
          <span onClick={() => setExplore(!explore)}>Explore</span>
          <FaBell />
          <FaUserCircle />
        </div>
      </div>

      {explore && <ExploreMega />}
      <Sidebar open={sidebar} setOpen={setSidebar} />
    </>
  );
};

export default DesktopNavbar;