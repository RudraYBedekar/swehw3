import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createSurvey } from "../services/api";

const SurveyForm = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    street_address: "",
    city: "",
    state: "",
    zip: "",
    telephone_number: "",
    email: "",
    date_of_survey: "",
    liked_most: [],
    interested_in: "",
    likelihood_to_recommend: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const likedMostOptions = [
    "students",
    "location",
    "campus",
    "atmosphere",
    "dorm rooms",
    "sports",
  ];

  const interestedInOptions = ["friends", "television", "Internet", "other"];
  const likelihoodOptions = ["Very Likely", "Likely", "Unlikely"];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (option) => {
    setFormData((prev) => {
      const liked_most = prev.liked_most.includes(option)
        ? prev.liked_most.filter((item) => item !== option)
        : [...prev.liked_most, option];
      return { ...prev, liked_most };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      await createSurvey(formData);
      setSuccess("Survey submitted successfully!");

      setTimeout(() => {
        navigate("/surveys");
      }, 1500);
    } catch (err) {
      console.error(err);
      setError("Failed to submit survey. Please try again.");
    }
  };

  return (
    <div className="container">
      <div className="form-container">
        <h2>Student Survey Form</h2>

        {error && <div className="error">{error}</div>}
        {success && <div className="success">{success}</div>}

        <form onSubmit={handleSubmit}>
          {/* First Name */}
          <div className="form-group">
            <label>First Name *</label>
            <input
              type="text"
              name="first_name"
              value={formData.first_name}
              onChange={handleInputChange}
              required
            />
          </div>

          {/* Last Name */}
          <div className="form-group">
            <label>Last Name *</label>
            <input
              type="text"
              name="last_name"
              value={formData.last_name}
              onChange={handleInputChange}
              required
            />
          </div>

          {/* Street Address */}
          <div className="form-group">
            <label>Street Address *</label>
            <input
              type="text"
              name="street_address"
              value={formData.street_address}
              onChange={handleInputChange}
              required
            />
          </div>

          {/* City */}
          <div className="form-group">
            <label>City *</label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleInputChange}
              required
            />
          </div>

          {/* State */}
          <div className="form-group">
            <label>State *</label>
            <input
              type="text"
              name="state"
              value={formData.state}
              onChange={handleInputChange}
              required
            />
          </div>

          {/* ZIP */}
          <div className="form-group">
            <label>ZIP Code *</label>
            <input
              type="text"
              name="zip"
              value={formData.zip}
              onChange={handleInputChange}
              required
            />
          </div>

          {/* Telephone */}
          <div className="form-group">
            <label>Telephone Number *</label>
            <input
              type="tel"
              name="telephone_number"
              value={formData.telephone_number}
              onChange={handleInputChange}
              required
            />
          </div>

          {/* Email */}
          <div className="form-group">
            <label>Email *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
            />
          </div>

          {/* Date of Survey */}
          <div className="form-group">
            <label>Date of Survey *</label>
            <input
              type="date"
              name="date_of_survey"
              value={formData.date_of_survey}
              onChange={handleInputChange}
              required
            />
          </div>

          {/* Liked Most */}
          <div className="form-group">
            <label>What did you like most? *</label>
            <div className="checkbox-group">
              {likedMostOptions.map((option) => (
                <div key={option} className="checkbox-item">
                  <input
                    type="checkbox"
                    checked={formData.liked_most.includes(option)}
                    onChange={() => handleCheckboxChange(option)}
                  />
                  <label>{option}</label>
                </div>
              ))}
            </div>
          </div>

          {/* Interested In */}
          <div className="form-group">
            <label>How did you become interested? *</label>
            <div className="radio-group">
              {interestedInOptions.map((option) => (
                <label key={option}>
                  <input
                    type="radio"
                    name="interested_in"
                    value={option}
                    checked={formData.interested_in === option}
                    onChange={handleInputChange}
                  />
                  {option}
                </label>
              ))}
            </div>
          </div>

          {/* Likelihood */}
          <div className="form-group">
            <label>Likelihood to recommend *</label>
            <div className="radio-group">
              {likelihoodOptions.map((option) => (
                <label key={option}>
                  <input
                    type="radio"
                    name="likelihood_to_recommend"
                    value={option}
                    checked={formData.likelihood_to_recommend === option}
                    onChange={handleInputChange}
                  />
                  {option}
                </label>
              ))}
            </div>
          </div>

          {/* Buttons */}
          <button type="submit" className="btn btn-primary">
            Submit Survey
          </button>
        </form>
      </div>
    </div>
  );
};

export default SurveyForm;
