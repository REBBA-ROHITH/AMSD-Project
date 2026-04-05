import API from "./api";

// Fix: Removed duplicate Authorization header (interceptor in api.js already handles it)
export const fetchCurrentStudent = async () => {
  const token = localStorage.getItem("studentToken");
  if (!token) return null;

  try {
    const res = await API.get("/students/me");
    return res.data;
  } catch (err) {
    console.error("Auth failed");
    return null;
  }
};
