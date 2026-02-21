import React from 'react'
import './Home.css'

const Suggesstion = () => {
  return (
    <div className="suggestions">
      <h4>Suggested for you</h4>

      <div className="suggest-user">
        <img src="/kendall.jpg" alt="" />
        <p>novri</p>
        <span>Follow</span>
      </div>

      <div className="suggest-user">
        <img src="/olivia r.jpg" alt="" />
        <p>mithra</p>
        <span>Follow</span>
      </div>
        <div className="suggest-user">
        <img src="/rabbit.jpg" alt="" />
        <p>guru</p>
        <span>Follow</span>
      </div>

    </div>
  );
};

export default Suggesstion
