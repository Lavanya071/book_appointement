import React, { useState } from "react";
import { Link } from "react-router-dom";
import { doctors } from "../data/doctors";
import "./LandingPage.css";

const LandingPage: React.FC = () => {
  const [search, setSearch] = useState("");
  const filteredDoctors = doctors.filter(
    (d) =>
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.specialization.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="landing-root">
      <h1 className="heading">Find Your Doctor</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="Search by name or specialization"
          className="search-input"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="cards-grid">
        {filteredDoctors.map((doctor) => (
          <Link
            key={doctor.id}
            to={`/doctor/${doctor.id}`}
            aria-label={`View profile of Dr. ${doctor.name}, specialization: ${doctor.specialization}`}
            className="doctor-card"
          >
            <img
              className="avatar"
              src={doctor.profileImage}
              alt={doctor.name}
              loading="lazy"
            />

            <div className="info">
              <h2 className="doctor-name">{doctor.name}</h2>
              <p className="doctor-specialization">{doctor.specialization}</p>
              <p
                className={`badge ${
                  doctor.availability.length > 0 ? "available" : "unavailable"
                }`}
              >
                {doctor.availability.length > 0 ? "Available" : "Unavailable"}
              </p>
            </div>

            {/* Arrow icon uses Tailwind gray‑600 (#6B7280) as stroke color */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="arrow"
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#6B7280"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default LandingPage;
