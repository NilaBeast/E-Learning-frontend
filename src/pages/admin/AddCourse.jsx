import { useState } from "react";
import api from "../../api/api";
import toast from "react-hot-toast";

export default function AddCourse() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
  });
  const [thumbnail, setThumbnail] = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = async e => {
    e.preventDefault();

    if (!form.title || !form.description || !form.price) {
      toast.error("All fields are required");
      return;
    }

    try {
      setLoading(true);

      const fd = new FormData();
      fd.append("title", form.title);
      fd.append("description", form.description);
      fd.append("price", Number(form.price)); // 🔥 ensure number
      if (thumbnail) fd.append("thumbnail", thumbnail); // 🔥 must match multer

      await api.post("/api/courses", fd);

      toast.success("Course added successfully");

      setForm({ title: "", description: "", price: "" });
      setThumbnail(null);
    } catch (error) {
      console.error("ADD COURSE ERROR:", error.response?.data || error);
      toast.error(error.response?.data?.message || "Failed to add course");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form
        onSubmit={submit}
        className="glass p-10 w-96 space-y-4"
        encType="multipart/form-data"
      >
        <h2 className="text-2xl font-bold">Add Course</h2>

        <input
          placeholder="Title"
          className="input"
          value={form.title}
          onChange={e => setForm({ ...form, title: e.target.value })}
        />

        <textarea
          placeholder="Description"
          className="input"
          value={form.description}
          onChange={e => setForm({ ...form, description: e.target.value })}
        />

        <input
          type="number"
          placeholder="Price"
          className="input"
          value={form.price}
          onChange={e => setForm({ ...form, price: e.target.value })}
        />

        <input
          type="file"
          accept="image/*"
          onChange={e => setThumbnail(e.target.files[0])}
        />

        <button
          disabled={loading}
          className="w-full bg-purple-600 py-2 rounded"
        >
          {loading ? "Creating..." : "Create Course"}
        </button>
      </form>
    </div>
  );
}
