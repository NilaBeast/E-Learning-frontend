import { useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../api/api";
import toast from "react-hot-toast";

export default function AddAssignment() {
  const { id: courseId } = useParams();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [pdf, setPdf] = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = async e => {
    e.preventDefault();

    if (!title || !description || !pdf) {
      return toast.error("All fields including PDF are required");
    }

    const fd = new FormData();
    fd.append("title", title);
    fd.append("description", description);
    fd.append("courseId", courseId);
    fd.append("pdf", pdf); // 🔥 must match backend

    try {
      setLoading(true);
      await api.post("/api/assignments", fd);
      toast.success("Assignment added successfully");

      // 🔄 reset form
      setTitle("");
      setDescription("");
      setPdf(null);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to add assignment");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-6 pt-28 flex justify-center">
      <form
        onSubmit={submit}
        className="glass p-8 w-full max-w-lg space-y-4"
      >
        <h2 className="text-2xl font-bold text-center">
          Add Assignment
        </h2>

        <input
          placeholder="Assignment Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          className="input"
        />

        <textarea
          placeholder="Assignment Description"
          value={description}
          onChange={e => setDescription(e.target.value)}
          className="input min-h-[120px]"
        />

        <input
          type="file"
          accept="application/pdf"
          onChange={e => setPdf(e.target.files[0])}
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-purple-600 py-2 rounded font-semibold"
        >
          {loading ? "Uploading..." : "Add Assignment"}
        </button>
      </form>
    </div>
  );
}
