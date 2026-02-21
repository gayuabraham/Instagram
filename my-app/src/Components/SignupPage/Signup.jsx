import React, { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../Authisation/Firebase";
import { useNavigate } from "react-router-dom";
import "./SignupStyle.css";

const Signup = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert("Account created successfully");
      navigate("/home");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="wholepage">
      <div className="box">
        <h2>Sign up</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleSignup}>Sign up</button>

        <p onClick={() => navigate("/")}>
          Already have an account? <span>Log in</span>
        </p>
      </div>
    </div>
  );
};

export default Signup;
