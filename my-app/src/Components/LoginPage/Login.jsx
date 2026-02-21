import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { FaFacebookF } from "react-icons/fa";
import "./LoginStyle.css";
import { auth } from "../Authisation/Firebase";


const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/home");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="wholepage">
      <div className="container">

        {/* LEFT IMAGE SECTION (PRESERVED) */}
        <div className="image">
          <img src="/landing-.png" alt="Instagram preview" />
        </div>

        {/* RIGHT LOGIN SECTION */}
        <div className="right">
          <div className="box">
            <img
              src="/Instagram-Logo-.png"
              className="logo"
              alt="Instagram Logo"
            />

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

            <button className="login-btn" onClick={handleLogin}>
              Log in
            </button>

            <div className="or">
              <span></span>
              <p>OR</p>
              <span></span>
            </div>

            <div className="facebook">
              <FaFacebookF size={18} />
              <p>Log in with Facebook</p>
            </div>

            <p className="forgot">Forgot password?</p>
          </div>

          {/* SIGNUP LINK */}
          <div className="signup">
            <p>
              Don't have an account?
              <span onClick={() => navigate("/signup")}> Sign up</span>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Login;
