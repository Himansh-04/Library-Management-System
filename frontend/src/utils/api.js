import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api", // make sure this is your backend URL
});

export default api;
