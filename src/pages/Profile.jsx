import { useAuth } from "../context/AuthContext";
import { useState } from "react";
import api from "../api/api";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

export default function Profile() {
  const { user, setUser } = useAuth();

  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    institution: user?.education?.institution || "",
    level: user?.education?.level || "",
    subjects: user?.subjects?.join(", ") || "",
  });

  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const saveProfile = async () => {
    try {
      setLoading(true);

      const fd = new FormData();
      fd.append("name", form.name);
fd.append("email", form.email);
fd.append("institution", form.institution);
fd.append("level", form.level);
fd.append("subjects", form.subjects);


      if (image) fd.append("profileImage", image);

      const res = await api.put("/api/profile", fd);

      setUser(res.data);
      localStorage.setItem("user", JSON.stringify(res.data));

      toast.success("Profile updated successfully");
    } catch {
      toast.error("Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] to-[#020617] p-4 pt-28">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* ================= LEFT PROFILE CARD ================= */}
        <div className="glass p-6 flex flex-col items-center text-center">
          <img
            src={user?.profileImage || "/avatar.png"}
            className="w-28 h-28 rounded-full object-cover border-4 border-cyan-400"
          />

          <label className="mt-3 text-sm cursor-pointer text-cyan-400">
            Change photo
            <input
              type="file"
              hidden
              onChange={e => setImage(e.target.files[0])}
            />
          </label>

          <h2 className="text-xl font-bold mt-4">{user?.name}</h2>
          <p className="text-sm text-gray-400">{user?.email}</p>

          <div className="mt-6 w-full text-left">
            <p className="text-xs text-gray-400">Role</p>
            <p className="font-semibold capitalize">{user?.role}</p>
          </div>
        </div>

        {/* ================= RIGHT MAIN CONTENT ================= */}
        <div className="lg:col-span-2 space-y-6">

          {/* PERSONAL DETAILS */}
          <div className="glass p-6">
            <h3 className="text-lg font-bold mb-4">
              Personal Information
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                className="input"
                placeholder="Full Name"
                value={form.name}
                onChange={e =>
                  setForm({ ...form, name: e.target.value })
                }
              />

              <input
                className="input"
                placeholder="Email"
                value={form.email}
                onChange={e =>
                  setForm({ ...form, email: e.target.value })
                }
              />
            </div>
          </div>

          {/* EDUCATION */}
          <div className="glass p-6">
            <h3 className="text-lg font-bold mb-4">
              Education Details
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                className="input"
                placeholder="School / College"
                value={form.institution}
                onChange={e =>
                  setForm({ ...form, institution: e.target.value })
                }
              />

              <input
                className="input"
                placeholder="Level (School / College)"
                value={form.level}
                onChange={e =>
                  setForm({ ...form, level: e.target.value })
                }
              />
            </div>
          </div>

          {/* SUBJECTS */}
          <div className="glass p-6">
            <h3 className="text-lg font-bold mb-4">
              Subjects You Are Learning
            </h3>

            <input
              className="input"
              placeholder="Eg: Math, Physics, React"
              value={form.subjects}
              onChange={e =>
                setForm({ ...form, subjects: e.target.value })
              }
            />
          </div>

          {/* PURCHASED COURSES */}
          <div className="glass p-6">
            <h3 className="text-lg font-bold mb-4">
              My Courses
            </h3>

            {user?.purchasedCourses?.length === 0 && (
              <p className="text-gray-400">
                You haven’t purchased any courses yet.
              </p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {user?.purchasedCourses?.map(id => (
                <Link
                  key={id}
                  to={`/course/${id}`}
                  className="p-4 rounded-lg bg-white/5 hover:bg-white/10 transition"
                >
                  <p className="font-semibold">Course</p>
                  <p className="text-xs text-gray-400 truncate">
                    {id}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          {/* SAVE BUTTON */}
          <div className="flex justify-end">
            <button
              onClick={saveProfile}
              disabled={loading}
              className="bg-gradient-to-r from-cyan-500 to-blue-500 px-8 py-2 rounded-lg font-semibold"
            >
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
