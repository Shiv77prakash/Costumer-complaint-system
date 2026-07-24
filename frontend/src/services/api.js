import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

export const createComplaint = (data) =>
  api.post("/complaints/", data);

export const analyzeComplaint = (description) =>
  api.post("/ai/analyze", {
    description,
  });

export const fillComplaintForm = (description) =>
  api.post("/ai/fill", {
    description,
  });

export const getComplaints = () =>
  api.get("/complaints/");

export default api;