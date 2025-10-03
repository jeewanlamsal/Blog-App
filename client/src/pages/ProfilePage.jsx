import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api";
import Navbar from "../components/Navbar";

export default function ProfilePage() {
  const { id } = useParams(); // get userId from URL
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get(`/users/${id}`); // backend route: GET /api/users/:id
        setUser(res.data.user);
        setPosts(res.data.posts); // assuming backend sends { user, posts }
      } catch (err) {
        console.error(err);
      }
    };
    fetchProfile();
  }, [id]);

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="max-w-2xl mx-auto p-4">
        {user ? (
          <>
            <div className="bg-white p-4 rounded shadow mb-6 text-center">
              <h2 className="text-2xl font-bold">{user.username}</h2>
              <p className="text-gray-500">Joined: {new Date(user.createdAt).toDateString()}</p>
            </div>

            <h3 className="text-xl font-semibold mb-2">Posts</h3>
            {posts.length > 0 ? (
              posts.map((post) => (
                <div key={post._id} className="bg-white p-4 mb-3 rounded shadow">
                  <p>{post.text}</p>
                  {post.image && <img src={post.image} alt="post" className="mt-2 rounded" />}
                  <small className="text-gray-500">{new Date(post.createdAt).toLocaleString()}</small>
                </div>
              ))
            ) : (
              <p>No posts yet.</p>
            )}
          </>
        ) : (
          <p>Loading profile...</p>
        )}
      </div>
    </div>
  );
}
