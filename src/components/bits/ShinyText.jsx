import { motion } from "framer-motion";

const ShinyText = ({ text }) => {
  return (
    <motion.h1
      initial={{ backgroundPosition: "-200% 0" }}
      animate={{ backgroundPosition: "200% 0" }}
      transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
      style={{
        backgroundImage:
          "linear-gradient(90deg, #1E40AF 25%, #60A5FA 50%, #1E40AF 75%)",
        backgroundSize: "200% auto",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
      }}
      className="text-2xl font-black italic tracking-tighter"
    >
      {text}
    </motion.h1>
  );
};

export default ShinyText;
