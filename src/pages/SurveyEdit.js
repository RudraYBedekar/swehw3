import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getSurvey, updateSurvey } from "../services/api";

const SurveyEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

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

  useEffect(() => {
    loadSurvey();
  }, [id]);

  const loadSurvey = async () => {
    try {
      setLoading(true);

      const response = await getSurvey(id);
      const survey = response.data;

      setFormData({
        ...survey,
        liked_most: survey.liked_most || [],
      });

    } catch (err) {
      console.error("Error fetching survey:", err);
      setError("Failed to load survey.");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (option) => {
    setFormData((prev) => {
      const updated = prev.liked_most.includes(option)
        ? prev.liked_most.filter((i) => i !== option)
        : [...prev.liked_most, option];

      return { ...prev, liked_most: updated };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      await updateSurvey(id, formData);
      setSuccess("Survey updated successfully!");
      setTimeout(() => navigate("/surveys"), 1200);

    } catch (err) {
      console.error(err);
      setError("Failed to update survey.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p>Loading survey...</p>;

  return (
    <div className="container">
      <div className="form-container">
        <h2>Edit Survey</h2>

        {error && <p className="error">{error}</p>}
        {success && <p className="success">{success}</p>}

        <form onSubmit={handleSubmit}>
          {/* FIRST NAME */}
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

          {/* LAST NAME */}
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

          {/* More fields – same pattern */}
          <div className="form-group">
            <label>Street Address</label>
            <input
              type="text"
              name="street_address"
              value={formData.street_address}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group">
            <label>City</label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group">
            <label>State</label>
            <input
              type="text"
              name="state"
              value={formData.state}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group">
            <label>ZIP</label>
            <input
              type="text"
              name="zip"
              value={formData.zip}
              onChange={handleInputChange}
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

          {/* Contact fields */}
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

          <div className="form-actions">
            <button className="btn btn-primary" disabled={saving}>
              {saving ? "Saving..." : "Update Survey"}
            </button>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate("/surveys")}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SurveyEdit;
