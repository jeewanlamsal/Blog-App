import { motion } from "framer-motion";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import CommentList from "./CommentList";
import CommentInput from "./CommentInput";

export default function PostCard({ post, refreshFeed }) {
  const navigate = useNavigate();
  const [likesCount, setLikesCount] = useState(post?.likes?.length || 0);
  const [commentsVisible, setCommentsVisible] = useState(false);

  // Like / Unlike handler
  const handleLike = async () => {
    try {
      const endpoint = post.likes?.some(
        (id) => id.toString() === localStorage.getItem("userId")
      )
        ? "unlike"
        : "like";

      const res = await api.post(`/posts/${post._id}/${endpoint}`);
      setLikesCount(res.data.likesCount);

      // Optionally refresh feed if needed
      if (refreshFeed) refreshFeed();
    } catch (err) {
      console.error("Like error:", err.response?.data || err.message);
    }
  };

  // Share handler
  const handleShare = async () => {
    try {
      await api.post(`/posts/${post._id}/share`,{});
      if (refreshFeed) refreshFeed();
    } catch (err) {
      console.error("Share error:", err.response?.data || err.message);
    }
  };

  // Navigate to profile
  const goToProfile = () => {
    if (post.author?._id) {
      navigate(`/profile/${post.author._id}`);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="bg-white shadow-lg rounded-2xl p-4 mb-6 hover:shadow-xl transition"
    >
      {/* Author */}
      <div
        className="font-bold text-gray-800 cursor-pointer"
        onClick={()=> navigate(`/profile/${post.author?._id}`)}
      >
        {post.author?.username || "Unknown Author"}
      </div>

      {/* Text */}
      {post.text && <p className="mt-2 text-gray-700">{post.text}</p>}

      {/* Media */}
      {post.media?.length > 0 && (
        <div className="mt-3">
          {post.media.map((m, i) =>
            m.type === "image" ? (
              <img
                key={i}
                src={m.url}
                alt="media"
                className="rounded-lg mt-2 max-h-80 object-cover"
              />
            ) : (
              <video
                key={i}
                src={m.url}
                controls
                className="rounded-lg mt-2 max-h-80"
              />
            )
          )}
        </div>
      )}

      {post.sharedFrom && (
        <p className="text-gray-500 text-sm mt-2">🔁 Shared from another user</p>
      )}

      {/* Buttons */}
      <div className="flex gap-6 mt-4 text-gray-600 text-sm">
        <button
          onClick={handleLike}
          className="hover:text-blue-600 transition"
        >
          👍 {likesCount}
        </button>
        <button
          onClick={() => setCommentsVisible(!commentsVisible)}
          className="hover:text-blue-600 transition"
        >
          💬 {post.comments?.length || 0}
        </button>
        <button onClick={handleShare} className="hover:text-blue-600 transition">
          🔁 Share
        </button>
      </div>

      {/* Comments */}
      {commentsVisible && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          transition={{ duration: 0.3 }}
          className="mt-3 border-t pt-3"
        >
          <CommentList comments={post.comments || []} />
          <CommentInput postId={post._id} refreshFeed={refreshFeed} />
        </motion.div>
      )}
    </motion.div>
  );
}
