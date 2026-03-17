import axios from "axios";

const API = axios.create({
  baseURL: "https://cmsback.sampaarsh.cloud",
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("cms_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;
