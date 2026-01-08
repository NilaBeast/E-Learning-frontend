import { useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../api/api";
import toast from "react-hot-toast";

export default function AddLesson() {
  const { id: courseId } = useParams(); // 🔥 get courseId from URL

  const [title, setTitle] = useState("");
  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = async e => {
    e.preventDefault();

    if (!title || !video) {
      return toast.error("Title and video are required");
    }

    const fd = new FormData();
    fd.append("title", title);
    fd.append("courseId", courseId);
    fd.append("video", video);

    try {
      setLoading(true);
      await api.post("/api/lessons", fd);
      toast.success("Lesson added successfully");

      // reset form
      setTitle("");
      setVideo(null);
      e.target.reset();
    } catch (err) {
      toast.error("Failed to add lesson");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-160px)] flex justify-center items-start p-6 pt-28">
      <form
        onSubmit={submit}
        className="glass p-8 w-full max-w-lg space-y-4"
      >
        <h2 className="text-2xl font-bold text-center">
          Add Lesson
        </h2>

        <input
          placeholder="Lesson Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          className="input"
        />

        <input
          type="file"
          accept="video/*"
          onChange={e => setVideo(e.target.files[0])}
          className="block w-full text-sm"
        />

        <button
          disabled={loading}
          className="bg-green-600 w-full py-2 rounded font-semibold"
        >
          {loading ? "Uploading..." : "Add Lesson"}
        </button>
      </form>
    </div>
  );
}
