"use client";
import React, { useState } from "react";
import SubMenu from "./SubMenu";

const Sidebar = ({ open, setOpen }) => {
  const [submenu, setSubmenu] = useState(null);

  const menu = [
    { name: "B.Tech", sub: ["Computer Science", "Mechanical", "Civil"] },
    { name: "MBA", sub: ["Finance", "Marketing"] },
    { name: "M.Tech", sub: ["AI", "Data Science"] },
  ];

  return (
    <div className={`cd-sidebar ${open ? "active" : ""}`}>
      <div className="cd-sidebar-header">
        <span onClick={() => setOpen(false)}>✕</span>
        <h5>All Courses</h5>
      </div>

      {!submenu && (
        <ul>
          {menu.map((item, i) => (
            <li key={i} onClick={() => setSubmenu(item)}>
              {item.name} →
            </li>
          ))}
        </ul>
      )}

      {submenu && (
        <SubMenu data={submenu} back={() => setSubmenu(null)} />
      )}
    </div>
  );
};

export default Sidebar;