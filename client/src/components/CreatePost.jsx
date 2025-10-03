import { useState } from "react";
import api from "../api";
import { motion } from "framer-motion";

export default function CreatePost({ refreshFeed }) {
  const [text, setText] = useState("");
  const [file, setFile] = useState(null);

  const submitPost = async () => {
    if (!text && !file) return;
    const formData = new FormData();
    if (text) formData.append("text", text);
    if (file) formData.append("media", file);

    await api.post("/posts", formData, {
      headers: { "Content-Type": "multipart/form-data" }
    });

    setText("");
    setFile(null);
    refreshFeed();
  };

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="bg-white p-4 rounded-2xl shadow-md mb-6"
    >
      <textarea
        className="border w-full p-3 rounded-lg mb-3 focus:ring-2 focus:ring-blue-400"
        placeholder="What's on your mind?"
        value={text}
        onChange={e => setText(e.target.value)}
      />
      
      <div className="flex items-center gap-2">
        <input type="file" onChange={e => setFile(e.target.files[0])} />
        <button
          onClick={submitPost}
          className="ml-auto bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition"
        >
          Post
        </button>
      </div>
    </motion.div>
  );
}
