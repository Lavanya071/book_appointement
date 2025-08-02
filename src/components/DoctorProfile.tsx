import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import BookingForm from "./BookingForm";
import { doctors } from "../data/doctors";
import "./DoctorProfile.css";

const DoctorProfile: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const doctor = doctors.find((d) => d.id === Number(id));
  const [showBooking, setShowBooking] = useState(false);

  return (
    <>
      {!doctor ? (
        <div className="doctor-not-found">
          <p className="doc-not-found-text">Doctor not found.</p>
          <button
            type="button"
            className="back-button"
            onClick={() => navigate(-1)}
          >
            ← Back
          </button>
        </div>
      ) : (
        <>
          <button
            type="button"
            className="back-button"
            onClick={() => navigate(-1)}
          >
            ← Back to Doctors
          </button>

          <div className="profile-container">
            <div className="info-container">
              <img
                src={doctor.profileImage}
                alt={doctor.name}
                className="doctor-image"
              />
              <h1 className="doctor-name">{doctor.name}</h1>
              <p className="doctor-specialization">
                {doctor.specialization}
              </p>
              <p
                className={
                  doctor.availability.length > 0
                    ? "status-available"
                    : "status-unavailable"
                }
              >
                {doctor.availability.length > 0 ? "Available" : "Unavailable"}
              </p>
            </div>

            <div className="slots-and-book">
              <section>
                <h2 className="section-heading">Available Slots</h2>
                {doctor.availability.length > 0 ? (
                  <ul className="slots-list">
                    {doctor.availability.map((slot) => (
                      <li key={slot}>
                        {new Date(slot).toLocaleString()}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="no-slots-text">
                    No available time slots currently.
                  </p>
                )}
              </section>

              {doctor.availability.length > 0 && (
                <button
                  type="button"
                  className="book-button"
                  onClick={() => setShowBooking(true)}
                >
                  Book Appointment
                </button>
              )}
            </div>
          </div>

          {showBooking && (
            <BookingForm
              doctor={doctor}
              onClose={() => setShowBooking(false)}
            />
          )}
        </>
      )}
    </>
  );
};

export default DoctorProfile;
