import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/api";
import toast from "react-hot-toast";

const CourseContext = createContext();
export const useCourses = () => useContext(CourseContext);

export const CourseProvider = ({ children }) => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchCourses = async keyword => {
    try {
      setLoading(true);

      const res = await api.get(
        keyword
          ? `/api/courses?keyword=${encodeURIComponent(keyword)}`
          : "/api/courses"
      );

      setCourses(res.data);
    } catch (error) {
      console.error("FETCH COURSES ERROR:", error);

      if (error.response?.status === 401) {
        toast.error("Session expired. Please login again.");
        localStorage.clear();
        window.location.href = "/login";
      } else {
        toast.error("Failed to load courses");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  return (
    <CourseContext.Provider value={{ courses, fetchCourses, loading }}>
      {children}
    </CourseContext.Provider>
  );
};
