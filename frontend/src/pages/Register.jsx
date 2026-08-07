import { Link } from "react-router-dom";
import InputField from "../components/InputField";
import Button from "../components/Button";

function Register() {
  return (
    <div className="login-container">
      <div className="login-card">

        <h1>Create Account</h1>
        <p>Join FinPilot Today</p>

        <label>Full Name</label>
        <InputField
          type="text"
          placeholder="Enter your name"
        />

        <label>Email</label>
        <InputField
          type="email"
          placeholder="Enter your email"
        />

        <label>Password</label>
        <InputField
          type="password"
          placeholder="Create password"
        />

        <Button text="Register" />
        <p className="register-text">
  Already have an account? <Link to="/">Login</Link>
</p>

      </div>
    </div>
  );
}

export default Register;