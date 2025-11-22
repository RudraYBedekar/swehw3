import React, { useEffect, useState } from "react";
import { getSurveys, deleteSurvey } from "../services/api";
import { Link } from "react-router-dom";

const SurveyList = () => {
  const [surveys, setSurveys] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchSurveys();
  }, []);

  const fetchSurveys = async () => {
    try {
      const response = await getSurveys();
      setSurveys(response.data);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Failed to load surveys.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this survey?")) return;

    try {
      await deleteSurvey(id);
      setSurveys((prev) => prev.filter((survey) => survey.id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete survey.");
    }
  };

  if (loading) return <p>Loading surveys...</p>;

  return (
    <div className="container">
      <h2>All Surveys</h2>

      {error && <div className="error">{error}</div>}

      {surveys.length === 0 ? (
        <p>No surveys found.</p>
      ) : (
        <ul className="survey-list">
          {surveys.map((survey) => (
            <li key={survey.id} className="survey-item">
              <p>
                <b>{survey.first_name} {survey.last_name}</b>
              </p>
              <Link to={`/surveys/${survey.id}/edit`} className="btn btn-primary">
                Edit
              </Link>
              <button
                onClick={() => handleDelete(survey.id)}
                className="btn btn-danger"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SurveyList;
