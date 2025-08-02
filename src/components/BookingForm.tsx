import React, { useState } from "react";
import type { Doctor } from "../data/doctors";
import "./BookingForm.css"; // or import styles from "./BookingForm.module.css";

interface BookingFormProps {
  doctor: Doctor;
  onClose: () => void;
}

const BookingForm: React.FC<BookingFormProps> = ({ doctor, onClose }) => {
  const [patientName, setPatientName] = useState("");
  const [email, setEmail] = useState("");
  const [dateTime, setDateTime] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = () => {
    const errs: { [key: string]: string } = {};
    if (!patientName.trim()) errs.patientName = "Patient name is required";
    if (!email.trim()) errs.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email)) errs.email = "Invalid email format";
    if (!dateTime.trim()) errs.dateTime = "Date and time are required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="modal-root">
        <div className="success-overlay">
          <h2 className="success-title">Appointment Confirmed!</h2>
          <p className="success-text">
            You have booked an appointment with <strong>{doctor.name}</strong> on{" "}
            <strong>{new Date(dateTime).toLocaleString()}</strong>.
          </p>
          <button className="btn btn-confirm" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-root">
      <div className="modal-backdrop" />

      <form className="booking-form-card" onSubmit={onSubmit}>
        <h2 className="form-title">Book Appointment</h2>

        <div className="inputs-container">
          <div>
            <label className="form-label" htmlFor="patientName">
              Patient Name
            </label>
            <input
              id="patientName"
              type="text"
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              className={`form-input ${errors.patientName ? "input-error" : ""}`}
              placeholder="Your full name"
            />
            {errors.patientName && (
              <p className="error-text">{errors.patientName}</p>
            )}
          </div>

          <div>
            <label className="form-label" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`form-input ${errors.email ? "input-error" : ""}`}
              placeholder="example@mail.com"
            />
            {errors.email && <p className="error-text">{errors.email}</p>}
          </div>

          <div>
            <label className="form-label" htmlFor="dateTime">
              Date &amp; Time
            </label>
            <input
              id="dateTime"
              type="datetime-local"
              min={new Date().toISOString().slice(0, 16)}
              value={dateTime}
              onChange={(e) => setDateTime(e.target.value)}
              className={`form-input ${errors.dateTime ? "input-error" : ""}`}
            />
            {errors.dateTime && <p className="error-text">{errors.dateTime}</p>}
          </div>
        </div>

        <div className="button-row">
          <button type="button" className="btn btn-cancel" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn-confirm">
            Confirm
          </button>
        </div>
      </form>
    </div>
  );
};

export default BookingForm;
