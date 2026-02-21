import React from "react";
import {
  FaHeart,
  FaRegHeart,
  FaRegComment,
  FaShare,
  FaBookmark,
  FaRegBookmark,
} from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { toggleLike, toggleSave } from "../../Redux/PostSlice";
import "./Home.css";

const Post = ({ postId }) => {
  const dispatch = useDispatch();

  const post = useSelector(
    (state) => state.post.posts.find((p) => p.id === postId)
  );

  if (!post) return null;

  return (
    <div className="post">
      {/* POST HEADER */}
      <div className="post-header">
        <img src={post.profileImg} alt={post.username} />
        <p>{post.username}</p>
      </div>

      {/* POST IMAGE */}
      <img className="post-img" src={post.postImg} alt="post" />

      {/* POST ACTIONS */}
      <div className="post-actions">
        {post.liked ? (
          <FaHeart
            color="red"
            onClick={() => dispatch(toggleLike(postId))}
          />
        ) : (
          <FaRegHeart
            onClick={() => dispatch(toggleLike(postId))}
          />
        )}

        <FaRegComment />
        <FaShare />

        {post.saved ? (
          <FaBookmark
            onClick={() => dispatch(toggleSave(postId))}
          />
        ) : (
          <FaRegBookmark
            onClick={() => dispatch(toggleSave(postId))}
          />
        )}
      </div>

      {/* LIKES */}
      <p className="likes">{post.likes} likes</p>

      {/* CAPTION */}
      <p className="caption">
        <strong>{post.username}</strong> {post.caption}
      </p>

      {/* COMMENTS */}
      <div className="comments">
        <p><strong>Prathika</strong> Nice pic 🔥</p>
        <p><strong>Sha</strong> Love this 😍</p>
      </div>

      {/* ADD COMMENT */}
      <input
        type="text"
        placeholder="Add a comment..."
        className="comment-input"
      />
    </div>
  );
};

export default Post;
