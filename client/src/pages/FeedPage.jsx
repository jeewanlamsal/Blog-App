import { useEffect, useState } from "react";
import api from "../api";
import Navbar from "../components/Navbar";
import PostCard from "../components/PostCard";
import CreatePost from "../components/CreatePost";

export default function FeedPage() {
  const [posts, setPosts] = useState([]);

  const fetchPosts = async () => {
    const res = await api.get("/posts");
    setPosts(res.data);
  };

  useEffect(() => { fetchPosts(); }, []);

  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />
      <div className="max-w-2xl mx-auto p-4">
        <CreatePost refreshFeed={fetchPosts} />
        {posts.map(post => (
          <PostCard key={post._id} post={post} refreshFeed={fetchPosts} />
        ))}
      </div>
    </div>
  );
}
