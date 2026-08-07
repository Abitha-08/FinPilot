import InputField from "../components/InputField";
import Button from "../components/Button";
import { Link, useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  return (
    <div className="login-container">
      <div className="login-card">

        <h1>FinPilot</h1>
        <h3>Login</h3>

        <label>Email</label>
        <InputField
          type="email"
          placeholder="Enter your email"
        />

        <label>Password</label>
        <InputField
          type="password"
          placeholder="Enter your password"
        />

        <Button
          text="Login"
          onClick={() => navigate("/dashboard")}
        />

        <p className="register-text">
          Don't have an account?{" "}
          <Link to="/register">Register</Link>
        </p>

      </div>
    </div>
  );
}

export default Login;