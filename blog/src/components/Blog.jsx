import React, { useEffect, useState } from "react";
import axios from "axios";
import CommentSection from "./CommentSection";

function Blog() {
  const [post, setPost] = useState(null);

  useEffect(() => {
    // Fetch single post (you can change ID or map multiple posts)
    axios.get("https://jsonplaceholder.typicode.com/posts/1")
      .then(res => setPost(res.data))
      .catch(err => console.error("Error fetching post:", err));
  }, []);

  if (!post) return <p className="text-center ">Loading post...</p>;

  return (
    <div className="bg-black shadow-lg rounded-xl p-6 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-2">{post.title}</h2>
      <p className="text-gray-700 mb-6">{post.body}</p>

      {/* Comment Section */}
      <CommentSection />
    </div>
  );
}

export default Blog;
