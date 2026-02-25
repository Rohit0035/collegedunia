"use client";
import React from "react";
import { Container, Row, Col, Input, Button } from "reactstrap";
import { FaSearch } from "react-icons/fa";
import { TypeAnimation } from "react-type-animation";

const HeroSection = () => {
  return (
    <div
      className="d-flex align-items-center text-white position-relative"
      style={{
        height: "60vh",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1562774053-701939374585')",
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}
    >
      <div
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{
          background: "rgba(30,30,47,0.75)"
        }}
      ></div>
      <Container className="text-center position-relative">
        <h2 className="fw-bold  mb-4">
          <TypeAnimation
            sequence={[
              "Find Over 4 Lakh Colleges in India",
              2000,
              "Search Top Colleges, Exams & Courses",
              2000,
            ]}
            speed={50}
            repeat={Infinity}
          />
        </h2>
        <Row className="justify-content-center">
          <Col lg="8" md="10">
            <div className="d-flex bg-white rounded overflow-hidden shadow">
              <Input
                type="text"
                placeholder="Search for colleges, exams, courses and more..."
                className="border-0"
              />
              <Button color="warning" className="px-4">
                <FaSearch />
              </Button>
            </div>
          </Col>
        </Row>
        <div className="mt-3 d-flex justify-content-center flex-wrap gap-2">
          <span className="badge bg-secondary">VBSPU, Jaunpur</span>
          <span className="badge bg-secondary">Zakir Hussain College</span>
        </div>
        <div className="mt-4">
          <Button color="warning" size="lg" className="fw-semibold">
            Need Counselling
          </Button>
        </div>
      </Container>
    </div>
  );
};

export default HeroSection;