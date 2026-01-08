import api from "../api/api";
import toast from "react-hot-toast";

export default function Lessons({ lessons, courseId, setProgress }) {
  const markComplete = async lessonId => {
    try {
      const res = await api.post("/api/progress/complete", {
        courseId,
        lessonId,
      });
      setProgress(res.data.completedLessons);
    } catch {
      toast.error("Progress update failed");
    }
  };

  return (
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
  );
}
