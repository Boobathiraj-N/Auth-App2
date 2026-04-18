import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { validateEmail } from "../utils/validation";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [show, setShow] = useState(false);

  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({ ...form, [name]: value });

    //  real-time validation
    if (name === "email") {
      setErrors({
        ...errors,
        email: validateEmail(value) ? "" : "Invalid email"
      });
    }

    if (name === "password") {
      setErrors({
        ...errors,
        password: value.length >= 6 ? "" : "Min 6 chars"
      });
    }
  };

  const handleSubmit = async () => {
    if (errors.email || errors.password) return;

    const success = await login(form);
    if (success) navigate("/dashboard");
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-md w-80">

        <h2 className="text-2xl font-bold mb-5 text-center">Login</h2>

        {/* Email */}
        <input
          name="email"
          placeholder="Email"
          className={`w-full p-2 border rounded mb-2 ${
            errors.email ? "border-red-500" : "border-gray-300"
          }`}
          onChange={handleChange}
        />
        <p className="text-red-500 text-sm">{errors.email}</p>

        {/* Password */}
        <input
          type="password"
          name="password"
          placeholder="Password"
          className={`w-full p-2 border rounded mb-2 ${
            errors.password ? "border-red-500" : "border-gray-300"
          }`}
          onChange={handleChange}
        />
            <input type={show ? "text" : "password"} />
            <button onClick={() => setShow(!show)}>👁️</button>

          <input type="checkbox" />
          <label>Remember me</label>

          
        <p className="text-red-500 text-sm">{errors.password}</p>

        <button
          onClick={handleSubmit}
          className="w-full bg-blue-500 text-white p-2 rounded mt-3 hover:bg-blue-600"
        >
          Login
        </button>

        <p className="text-center mt-3 text-sm">
          Don't have account?{" "}
          <Link to="/register" className="text-blue-500">
            Register
          </Link>
        </p>

      </div>
    </div>
  );
}