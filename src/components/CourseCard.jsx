import { motion } from "framer-motion";

export default function CourseCard({ course, buy }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="glass p-5 flex flex-col gap-3"
    >
      <img src={course.thumbnail} className="rounded-xl h-40 object-cover" />
      <h3 className="font-bold">{course.title}</h3>
      <p className="text-sm text-gray-300 line-clamp-2">
        {course.description}
      </p>
      <div className="flex justify-between items-center mt-auto">
        <span className="font-semibold">₹{course.price}</span>
        <button
          onClick={() => buy(course)}
          className="bg-blue-600 px-4 py-2 rounded-lg"
        >
          Buy
        </button>
      </div>
    </motion.div>
  );
}
