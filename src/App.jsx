<<<<<<< HEAD
import { useState } from "react";
import EventModal from "./EventModal.jsx";

const events = [
  { id: 1, title: "Tech Fest", description: "A grand technical festival of the college." },
  { id: 2, title: "Cultural Day", description: "A celebration of cultural performances." },
  { id: 3, title: "Sports Meet", description: "Inter-department sports competitions." }
];

function App() {
  const [selectedEvent, setSelectedEvent] = useState(null);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Upcoming Events</h2>

      {events.map((event) => (
        <div
          key={event.id}
          onClick={() => setSelectedEvent(event)}
          style={{
            border: "1px solid gray",
            padding: "12px",
            margin: "12px 0",
            borderRadius: "8px",
            background: "#f4f4f4",
            cursor: "pointer"
          }}
        >
          <h3>{event.title}</h3>
        </div>
      ))}

      {selectedEvent && (
        <EventModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />
      )}
    </div>
  );
}

export default App;
=======
import React, { useState } from "react";
import "./Form.css";

export default function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  // validate email format
  const validateEmail = (value) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!value) return "Email is required";
    if (!regex.test(value)) return "Enter a valid email address";
    return "";
  };

  // validate password
  const validatePassword = (value) => {
    if (!value) return "Password is required";
    if (value.length < 6) return "Password must be at least 6 characters";
    return "";
  };

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    setEmailError(validateEmail(e.target.value));
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
    setPasswordError(validatePassword(e.target.value));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const emailErr = validateEmail(email);
    const passErr = validatePassword(password);

    setEmailError(emailErr);
    setPasswordError(passErr);

    if (!emailErr && !passErr) {
      alert("Form submitted successfully!");
      setEmail("");
      setPassword("");
    }
  };

  const isFormInvalid = emailError || passwordError || !email || !password;

  return (
    <div className="form-container">
      <h2>React Form Validation</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={handleEmailChange}
            placeholder="Enter your email"
          />
          {emailError && <span className="error">{emailError}</span>}
        </div>

        <div className="form-group">
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={handlePasswordChange}
            placeholder="Enter your password"
          />
          {passwordError && <span className="error">{passwordError}</span>}
        </div>

        <button type="submit" disabled={isFormInvalid}>
          Submit
        </button>
      </form>
    </div>
  );
}
>>>>>>> 74ff39f289e8f96fb0827d7418ec8d0e2f9d886b
