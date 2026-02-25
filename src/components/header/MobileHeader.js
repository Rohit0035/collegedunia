"use client";
import React, { useState } from "react";
import "../../assets/styles/header.css";
import { FaBars, FaSearch, FaBell, FaUserCircle } from "react-icons/fa";
import Sidebar from "./Sidebar";

const MobileHeader = () => {
  const [sidebar, setSidebar] = useState(false);

  return (
    <>
      <div className="cd-mobile-header">
        <FaBars onClick={() => setSidebar(true)} />
        <h5>collegedunia</h5>
        <div className="d-flex gap-3">
          <FaSearch />
          <FaBell />
          <FaUserCircle />
        </div>
      </div>

      <Sidebar open={sidebar} setOpen={setSidebar} />
    </>
  );
};

export default MobileHeader;