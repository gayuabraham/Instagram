import React, { useState, useEffect } from "react";
import "./Home.css";

const Story = () => {
  const users = [
    {
      name: "pratheesh",
      img: "/akka.jpg",
      story: "/water.jpg",
      type: "image",
    },
    {
      name: "saru",
      img: "/profile.jpg",
      story: "https://youtube.com/shorts/oMXI0YAGrAI?si=uRTEuqOeXaVpSMwv",
      type: "video",
    },
    {
      name: "ram",
      img: "/kendall.jpg",
      story: "/story3.jpg",
      type: "image",
    },
 
    { name: "namzta", img: "/yellow.jpg" },
    { name: "logs", img: "/taylor.jpg" },
    { name: "versace", img: "/gigi.jpg" },
      { name: "lana_del", img: "/glass.jpg" },
  ];

  const [currentIndex, setCurrentIndex] = useState(null);
  const [progress, setProgress] = useState(0);

  // ⏱ Auto progress
  useEffect(() => {
    if (currentIndex === null) return;

    setProgress(0);
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          handleNext();
          return 0;
        }
        return prev + 1;
      });
    }, 50); // 5 seconds total

    return () => clearInterval(interval);
  }, [currentIndex]);

  const handleNext = () => {
    if (currentIndex < users.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(null);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <>
      <div className="stories">
        {users.map((user, i) => (
          <div className="story" key={i}>
            <img
              src={user.img}
              alt={user.name}
              onClick={() => setCurrentIndex(i)}
            />
            <p>{user.name}</p>
          </div>
        ))}
      </div>

      {currentIndex !== null && (
        <div className="story-modal">
          {/* Progress bar */}
          <div className="progress-bar">
            <div style={{ width: `${progress}%` }}></div>
          </div>

          {/* Left / Right Click Areas */}
          <div className="nav left" onClick={handlePrev}></div>
          <div className="nav right" onClick={handleNext}></div>

          {/* Story Content */}
          <div className="story-content">
            {users[currentIndex].type === "image" ? (
              <img src={users[currentIndex].story} alt="story" />
            ) : (
              <video
                src={users[currentIndex].story}
                autoPlay
                controls={false}
              />
            )}
          </div>

          {/* Close Button */}
          <button className="close-btn" onClick={() => setCurrentIndex(null)}>
            ✕
          </button>
        </div>
      )}
    </>
  );
};

export default Story;
