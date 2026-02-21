import React from "react";
import { useSelector } from "react-redux";
import Post from "../HomePage/Post";
import "./Saved.css";

const Saved = () => {
  // get only saved posts
  const savedPosts = useSelector(
    state => state.post.posts.filter(post => post.saved)
  );

  return (
    <div className="saved-page">
      <h2>Saved Posts</h2>

      {savedPosts.length === 0 ? (
        <p>No saved posts yet</p>
      ) : (
        savedPosts.map(post => (
          <Post key={post.id} postId={post.id} />
        ))
      )}
    </div>
  );
};

export default Saved;
