"use client";
import React from "react";

const SubMenu = ({ data, back }) => {
  return (
    <div className="cd-submenu">
      <div className="cd-sidebar-header">
        <span onClick={back}>←</span>
        <h5>{data.name}</h5>
      </div>

      <ul>
        {data.sub.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

export default SubMenu;