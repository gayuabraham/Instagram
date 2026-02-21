import React from "react";
import { useSelector } from "react-redux";
import Sides from "./Sides";
import Story from "./Story";
import Post from "./Post";
import Suggesstion from "./Suggesstion";
import "./Home.css";

const Home = () => {
  const posts = useSelector(state => state.post.posts);

  return (
    <div className="home">
      <Sides />

      <div className="feed">
        <Story />
        {posts.map(post => (
          <Post key={post.id} postId={post.id} />
        ))}
      </div>

      <Suggesstion />
    </div>
  );
};

export default Home;
