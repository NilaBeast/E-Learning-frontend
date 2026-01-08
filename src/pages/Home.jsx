import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center px-10">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass p-16 max-w-3xl text-center"
      >
        <h1 className="text-5xl font-extrabold mb-6">
          Learn Skills That Matter
        </h1>
        <p className="text-gray-300 mb-8">
          Industry-ready courses. Lifetime access.
        </p>
        <a
          href="/courses"
          className="bg-gradient-to-r from-blue-500 to-cyan-400 px-8 py-3 rounded-full"
        >
          Explore Courses
        </a>
      </motion.div>
    </div>
  );
}
