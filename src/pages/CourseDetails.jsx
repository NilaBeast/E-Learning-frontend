import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/api";
import Loader from "../components/Loader";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function CourseDetails() {
  const { id } = useParams();

  const [course, setCourse] = useState(null);
  const [tab, setTab] = useState("overview");

  const [lessons, setLessons] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [completedLessons, setCompletedLessons] = useState([]);

  const [files, setFiles] = useState({}); // 🔥 per-assignment file
  const [loadingId, setLoadingId] = useState(null);

  /* ============================
     FETCH COURSE
  ============================ */
  useEffect(() => {
    api
      .get(`/api/courses/${id}`)
      .then(res => setCourse(res.data))
      .catch(() => toast.error("Failed to load course"));
  }, [id]);

  /* ============================
     FETCH LESSONS / ASSIGNMENTS
  ============================ */
  useEffect(() => {
    if (tab === "lessons") {
      api.get(`/api/lessons/${id}`).then(res => setLessons(res.data));
    }

    if (tab === "assignments") {
      api.get(`/api/assignments/${id}`).then(res => setAssignments(res.data));
    }
  }, [tab, id]);

  /* ============================
     MARK LESSON COMPLETE
  ============================ */
  const markComplete = async lessonId => {
    try {
      const res = await api.post("/api/progress/complete", {
        courseId: id,
        lessonId,
      });
      setCompletedLessons(res.data.completedLessons);
    } catch {
      toast.error("Failed to update progress");
    }
  };

  /* ============================
     SUBMIT ASSIGNMENT (PDF)
  ============================ */
  const submitAssignment = async assignmentId => {
    const file = files[assignmentId];
    if (!file) return toast.error("Please select a PDF file");

    const fd = new FormData();
    fd.append("file", file); // ✅ MUST MATCH BACKEND

    try {
      setLoadingId(assignmentId);
      await api.post(`/api/submissions/${assignmentId}`, fd);
      toast.success("Assignment submitted successfully");

      setFiles(prev => ({ ...prev, [assignmentId]: null }));
    } catch (err) {
      toast.error(err.response?.data?.message || "Submission failed");
    } finally {
      setLoadingId(null);
    }
  };

  if (!course) return <Loader />;

  const progressPercent = lessons.length
    ? Math.round((completedLessons.length / lessons.length) * 100)
    : 0;

  return (
    <div className="min-h-screen p-6 pt-28 flex justify-center">
      <div className="glass p-8 max-w-4xl w-full">

        {/* COURSE HEADER */}
        <img
          src={course.thumbnail}
          className="rounded-xl mb-6 w-full h-64 object-cover"
          alt={course.title}
        />

        <h1 className="text-3xl font-bold mb-2">{course.title}</h1>
        <p className="text-gray-300 mb-6">{course.description}</p>

        {/* PROGRESS */}
        {lessons.length > 0 && (
          <div className="mb-6">
            <div className="h-2 bg-gray-700 rounded">
              <div
                className="h-full bg-green-500 rounded"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <p className="text-xs text-gray-400 mt-1">
              {progressPercent}% completed
            </p>
          </div>
        )}

        {/* TABS */}
        <div className="flex gap-6 mb-6 border-b border-white/10 pb-2">
          {["overview", "lessons", "assignments"].map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`capitalize font-semibold ${
                tab === t ? "text-cyan-400" : "text-gray-400"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* OVERVIEW */}
        {tab === "overview" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <p className="text-lg font-semibold">
              Price: ₹{course.price}
            </p>
          </motion.div>
        )}

        {/* LESSONS */}
        {tab === "lessons" && (
          <div className="space-y-6">
            {lessons.map(lesson => (
              <div key={lesson._id} className="glass p-6">
                <h3 className="font-bold mb-3">{lesson.title}</h3>
                <video
                  src={lesson.videoUrl}
                  controls
                  className="w-full rounded-lg"
                  onEnded={() => markComplete(lesson._id)}
                />
              </div>
            ))}
          </div>
        )}

        {/* ASSIGNMENTS */}
        {tab === "assignments" && (
          <div className="space-y-6">
            {assignments.map(a => (
              <div key={a._id} className="glass p-6 space-y-4">
                <h3 className="text-xl font-bold">{a.title}</h3>
                <p className="text-gray-400">{a.description}</p>

                {/* DOWNLOAD ASSIGNMENT PDF */}
{a.pdfUrl && (
  <a
    href={a.pdfUrl}
    download
    className="inline-flex items-center gap-2 text-cyan-400 font-semibold hover:underline"
  >
    ⬇ Download Assignment PDF
  </a>
)}



                <input
                  type="file"
                  accept="application/pdf"
                  onChange={e =>
                    setFiles(prev => ({
                      ...prev,
                      [a._id]: e.target.files[0],
                    }))
                  }
                />

                <button
                  onClick={() => submitAssignment(a._id)}
                  disabled={loadingId === a._id}
                  className="bg-blue-600 px-4 py-2 rounded"
                >
                  {loadingId === a._id ? "Submitting..." : "Submit Solution"}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
