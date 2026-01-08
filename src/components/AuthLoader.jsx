import { motion } from "framer-motion";

export default function AuthLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="glass p-10 flex flex-col items-center gap-6"
      >
        {/* Logo / Brand */}
        <h1 className="text-3xl font-extrabold tracking-wide">
          E-Learn
        </h1>

        {/* Spinner */}
        <motion.div
          className="w-12 h-12 rounded-full border-4 border-white/20 border-t-cyan-400"
          animate={{ rotate: 360 }}
          transition={{
            repeat: Infinity,
            duration: 1,
            ease: "linear",
          }}
        />

        {/* Text */}
        <p className="text-gray-400 text-sm">
          Checking authentication...
        </p>
      </motion.div>
    </div>
  );
}
