import React, { useState } from "react";

function CommentSection() {
  const [comments, setComments] = useState([
    { id: 1, user: "Alice", text: "Nice blog! 🚀" },
    { id: 2, user: "Bob", text: "Very informative post." }
  ]);
  const [newComment, setNewComment] = useState("");

  const handleAddComment = () => {
    if (newComment.trim() === "") return;

    const comment = {
      id: Date.now(),
      user: "Anonymous",
      text: newComment,
    };

    setComments([...comments, comment]);
    setNewComment("");
  };

  return (
    <div>
      <h3 className="text-lg font-semibold mb-3 bg-black">Comments</h3>

      {/* List of comments */}
      <div className="space-y-3 mb-4">
        {comments.map(c => (
          <div key={c.id} className="p-3 bg-black rounded-md">
            <p className="font-semibold">{c.user}</p>
            <p className="text-gray-700">{c.text}</p>
          </div>
        ))}
      </div>

      {/* Add comment box */}
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Write a comment..."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          className="flex-1 p-2 border rounded-md"
        />
        <button
          onClick={handleAddComment}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          Post
        </button>
      </div>
    </div>
  );
}

export default CommentSection;
