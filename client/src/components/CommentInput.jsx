// CommentInput.jsx
import { useState } from "react";
import api from "../api";

export default function CommentInput({ postId, refreshFeed }) {
  const [text, setText] = useState("");

  const submitComment = async () => {
    if (!text) return;
    await api.post(`/posts/${postId}/comment`, { text });
    setText("");
    refreshFeed();
  };

  return (
    <div className="flex mt-2 gap-2">
      <input 
        value={text} 
        onChange={e => setText(e.target.value)}
        placeholder="Add a comment"
        className="border p-1 flex-1 rounded"
      />
      <button onClick={submitComment} className="bg-blue-500 text-white px-3 rounded">Post</button>
    </div>
  );
}
