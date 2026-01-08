import { useState } from "react";
import api from "../api/api";
import toast from "react-hot-toast";

export default function Assignments({ assignments }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = async id => {
    if (!file) return toast.error("Select a file");

    setLoading(true);
    const fd = new FormData();
    fd.append("file", file);

    try {
      await api.post(`/api/submissions/${id}`, fd);
      toast.success("Assignment submitted");
    } catch {
      toast.error("Submission failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {assignments.map(a => (
        <div key={a._id} className="glass p-6">
          <h3 className="font-bold">{a.title}</h3>
          <p className="text-gray-400 mb-4">{a.description}</p>

          <input
            type="file"
            onChange={e => setFile(e.target.files[0])}
          />

          <button
            onClick={() => submit(a._id)}
            className="mt-3 bg-blue-600 px-4 py-2 rounded"
            disabled={loading}
          >
            Submit
          </button>
        </div>
      ))}
    </div>
  );
}
