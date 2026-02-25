"use client";
import React, { useState } from "react";
import {
  Navbar,
  Container,
  Input,
  Button,
  Offcanvas,
  OffcanvasBody,
} from "reactstrap";
import {
  FaBars,
  FaSearch,
  FaBell,
  FaUserCircle,
} from "react-icons/fa";

const Header = () => {
  const [sidebar, setSidebar] = useState(false);
  const [explore, setExplore] = useState(false);
  const [courses, setCourses] = useState(false);

  return (
    <>
      {/* NAVBAR */}
      <Navbar className="cd-navbar px-3">
        <Container fluid className="d-flex align-items-center justify-content-between">

          {/* LEFT */}
          <div className="d-flex align-items-center gap-3">
            <FaBars className="cd-menu-icon" onClick={() => setSidebar(true)} />
            <h5 className="m-0 fw-bold text-white">collegedunia</h5>

            <span
              className="cd-link"
              onClick={() => setCourses(true)}
            >
              Select Goal ▼
            </span>
          </div>

          {/* SEARCH */}
          <div className="cd-search d-none d-md-flex">
            <Input
              placeholder="Search for Colleges, Exams, Courses and More.."
              className="border-0"
            />
          </div>

          {/* RIGHT */}
          <div className="d-flex align-items-center gap-3 text-white">
            <span className="d-none d-md-block">Write a Review</span>

            <Button
              size="sm"
              className="cd-btn"
            >
              Get Upto ₹300*
            </Button>

            <span onClick={() => setExplore(!explore)} className="cd-link">
              Explore
            </span>

            <FaBell />
            <FaUserCircle />
          </div>
        </Container>
      </Navbar>

      {/* MEGA MENU (EXPLORE) */}
      {explore && (
        <div className="cd-mega-menu">
          <div className="row g-4">
            <div className="col-md-6">
              <p>Top Universities & Colleges</p>
              <p>Top Courses</p>
              <p>Read Reviews</p>
              <p>Admission Alerts</p>
              <p>College Predictor</p>
              <p>Scholarships</p>
            </div>

            <div className="col-md-6">
              <p>Study Abroad</p>
              <p>Exams</p>
              <p>News</p>
              <p>Education Loan</p>
              <p>Ask Question</p>
            </div>
          </div>
        </div>
      )}

      {/* LEFT SIDEBAR */}
      <Offcanvas
        isOpen={sidebar}
        toggle={() => setSidebar(false)}
        direction="start"
        className="cd-sidebar"
      >
        <OffcanvasBody>
          <h5>All Courses</h5>
          <ul className="cd-list">
            <li>B.Tech</li>
            <li>MBA</li>
            <li>M.Tech</li>
            <li>MBBS</li>
            <li>B.Com</li>
            <li>B.Sc</li>
            <li>BCA</li>
          </ul>
        </OffcanvasBody>
      </Offcanvas>

      {/* STUDY GOAL MODAL */}
      <Offcanvas
        isOpen={courses}
        toggle={() => setCourses(false)}
        direction="top"
        className="cd-courses"
      >
        <OffcanvasBody>
          <h5>Select Your Study Preference</h5>

          <Input
            placeholder="Search and Select Your Course"
            className="mb-3"
          />

          <div className="row">
            <div className="col-md-4">
              <h6>Engineering</h6>
              <p>BE/B.Tech</p>
              <p>Diploma</p>
            </div>

            <div className="col-md-4">
              <h6>Management</h6>
              <p>MBA</p>
              <p>BBA</p>
            </div>

            <div className="col-md-4">
              <h6>Commerce</h6>
              <p>B.Com</p>
              <p>M.Com</p>
            </div>
          </div>
        </OffcanvasBody>
      </Offcanvas>

      {/* CUSTOM CSS */}
      <style jsx>{`
        .cd-navbar {
          background: linear-gradient(135deg, #1e1e2f, #2c2f48);
        }

        .cd-menu-icon {
          font-size: 20px;
          cursor: pointer;
          color: white;
        }

        .cd-search {
          width: 40%;
          background: white;
          border-radius: 6px;
          padding: 5px 10px;
        }

        .cd-btn {
          background: #ffc107;
          border: none;
          color: black;
        }

        .cd-link {
          cursor: pointer;
          font-size: 14px;
        }

        .cd-mega-menu {
          position: absolute;
          top: 70px;
          left: 0;
          width: 100%;
          background: white;
          padding: 20px;
          z-index: 999;
        }

        .cd-sidebar {
          width: 300px;
        }

        .cd-list {
          list-style: none;
          padding: 0;
        }

        .cd-list li {
          padding: 10px 0;
          border-bottom: 1px solid #eee;
        }

        .cd-courses {
          height: 400px;
        }

        @media (max-width: 768px) {
          .cd-search {
            display: none;
          }
        }
      `}</style>
    </>
  );
};

export default Header;