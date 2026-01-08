import { useEffect } from "react";
import { useCourses } from "../context/CourseContext";
import CourseCard from "../components/CourseCard";
import Loader from "../components/Loader";
import api from "../api/api";
import { useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";

export default function Courses() {
  const { courses, fetchCourses, loading } = useCourses();
  const [params] = useSearchParams();

  useEffect(() => {
    fetchCourses(params.get("search"));
  }, [params]);

  const buy = async course => {
    try {
      const order = await api.post("/api/orders/create", {
        amount: course.price
      });

      new window.Razorpay({
        key: "rzp_test_RzqiDYWyyZfIll",
        amount: order.data.amount,
        order_id: order.data.id,
        handler: async res => {
          await api.post("/api/orders/verify", {
            ...res,
            courseId: course._id
          });
          toast.success("Payment successful");
        }
      }).open();
    } catch {
      toast.error("Payment failed");
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6 pt-28">
      {courses.map(c => (
        <CourseCard key={c._id} course={c} buy={buy} />
      ))}
    </div>
  );
}
