import { Link } from "react-router-dom";

export default function AdminDashboard() {
  return (
    <div className="min-h-screen p-10 pt-28">
      <div className="glass p-8 max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* MANAGE COURSES */}
          <Link
            to="/admin/courses"
            className="glass p-6 hover:scale-[1.02] transition cursor-pointer"
          >
            <h3 className="text-xl font-semibold mb-2">Manage Courses</h3>
            <p className="text-gray-400 text-sm">
              View, edit, and delete courses
            </p>
          </Link>

          {/* ADD COURSE */}
          <Link
            to="/admin/add"
            className="glass p-6 hover:scale-[1.02] transition cursor-pointer"
          >
            <h3 className="text-xl font-semibold mb-2">Add New Course</h3>
            <p className="text-gray-400 text-sm">
              Upload a new course with thumbnail
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
}
