import './Login.css';
import { useNavigate } from "react-router-dom";

function Login() {
    const navigate = useNavigate();

const handleLogin = () => {
  navigate("/dashboard");
};
  return (
    <div className="login-container">
      <div className="login-card">
        <h1>MemoryVerse AI</h1>
        <p>Smart Digital Identity Assistant</p>

        <input
          type="email"
          placeholder="Enter your email"
        />

        <input
          type="password"
          placeholder="Enter your password"
        />

        <button onClick={handleLogin}>Login</button>

        <p className="register-text">
          New user? Register
        </p>
      </div>
    </div>
  );
}

export default Login;