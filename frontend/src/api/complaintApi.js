import API from "./axios";

export const createComplaint = (data) => {
  return API.post("/complaints/", data);
};

export const getComplaints = () => {
  return API.get("/complaints/");
};