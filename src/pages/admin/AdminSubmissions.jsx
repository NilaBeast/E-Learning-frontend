import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../api/api";
import toast from "react-hot-toast";

export default function AdminSubmissions() {
  const { courseId } = useParams();
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get(`/api/submissions/course/${courseId}`)
      .then(res => setSubmissions(res.data))
      .catch(() => toast.error("Failed to load submissions"))
      .finally(() => setLoading(false));
  }, [courseId]);

  if (loading) return <p className="mt-10 text-center">Loading...</p>;

  return (
    <div className="min-h-screen p-6 pt-28">
      <div className="max-w-5xl mx-auto glass p-6 space-y-6">
        <h1 className="text-2xl font-bold">Student Submissions</h1>

        {submissions.length === 0 && (
          <p className="text-gray-400">No submissions yet.</p>
        )}

        {submissions.map(s => (
          <div
            key={s._id}
            className="flex justify-between items-center border-b border-white/10 pb-3"
          >
            <div>
              <p className="font-semibold">{s.student.name}</p>
              <p className="text-sm text-gray-400">{s.assignment.title}</p>
            </div>

            <a
              href={s.fileUrl}
              download
              className="text-cyan-400 underline"
            >
              ⬇ Download PDF
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
