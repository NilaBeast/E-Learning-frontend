import { useEffect, useState } from "react";
import api from "../../api/api";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

export default function AdminCourses() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    api.get("/api/courses")
      .then(res => setCourses(res.data))
      .catch(() => toast.error("Failed to load courses"));
  }, []);

  return (
    <div className="min-h-screen p-6 pt-28">
      <h1 className="text-3xl font-bold mb-6">Manage Courses</h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map(course => (
          <div key={course._id} className="glass p-6 space-y-4">
            <h2 className="text-xl font-semibold">{course.title}</h2>

            <div className="flex flex-wrap gap-3">
              <Link
                to={`/admin/course/${course._id}/lessons`}
                className="bg-green-600 px-3 py-2 rounded text-sm"
              >
                ➕ Add Lessons
              </Link>

              <Link
                to={`/admin/course/${course._id}/assignments`}
                className="bg-purple-600 px-3 py-2 rounded text-sm"
              >
                📝 Add Assignments
              </Link>

              <Link
  to={`/admin/submissions/${course._id}`}
  className="text-cyan-400 underline"
>
  View Submissions
</Link>

              <button
                onClick={() => deleteCourse(course._id)}
                className="bg-red-600 px-3 py-2 rounded text-sm"
              >
                🗑 Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
