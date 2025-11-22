import axios from "axios";


const API_BASE_URL =
  process.env.REACT_APP_API_URL || "http://52.4.189.45:30080/api";

const api = axios.create({
  baseURL: `${API_BASE_URL}/`,
  headers: { "Content-Type": "application/json" },
});

export const getSurveys = () => api.get("surveys");


export const getSurvey = (id) => api.get(`surveys/${id}`);


export const createSurvey = (data) => api.post("surveys", data);


export const updateSurvey = (id, data) => api.put(`surveys/${id}`, data);


export const deleteSurvey = (id) => api.delete(`surveys/${id}`);

export default api;
