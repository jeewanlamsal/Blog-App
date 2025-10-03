import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.div
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 flex justify-between items-center shadow sticky top-0 z-50"
    >
      <h1 className="text-2xl font-extrabold tracking-wide">MiniSocial</h1>
      <div className="flex gap-4">
        <button className="hover:bg-white hover:text-blue-600 transition px-3 py-1 rounded">Feed</button>
        <button className="hover:bg-white hover:text-blue-600 transition px-3 py-1 rounded">Profile</button>
      </div>
    </motion.div>
  );
}
