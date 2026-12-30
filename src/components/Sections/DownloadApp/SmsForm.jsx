import React, { useState } from "react";

function SmSForm() {
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!/^[6-9]\d{9}$/.test(phone)) {
      setMessage("Please enter a valid 10-digit mobile number.");
      return;
    }

    setMessage("Your mobile number is ready for the app link request.");
  };

  return (
    <div className="sms-form-container">
      <p className="sms-form-label">Get the app link on your phone!</p>

      <form className="sms-form" onSubmit={handleSubmit}>
        <input
          type="tel"
          placeholder="Enter your 10-digit mobile number"
          value={phone}
          onChange={(e) => {
            setPhone(e.target.value.replace(/\D/g, "").slice(0, 10));
            setMessage("");
          }}
          maxLength="10"
          aria-label="Mobile number"
        />

        <button type="submit">Send SMS</button>
      </form>

      {message && (
        <p className="sms-form-message" role="status">
          {message}
        </p>
      )}
    </div>
  );
}

export default SmSForm;
