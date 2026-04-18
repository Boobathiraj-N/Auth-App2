import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { validateRegister } from "../utils/validation";
import { Link } from "react-router-dom";

export default function RegisterPage() {
  const { register } = useAuth();

  const [form, setForm] = useState({});
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const newForm = { ...form, [e.target.name]: e.target.value };
    setForm(newForm);

    setErrors(validateRegister(newForm)); 
  };

  const handleSubmit = async () => {
    const err = validateRegister(form);
    setErrors(err);

    if (Object.keys(err).length) return;

    await register(form);
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-md w-80">

        <h2 className="text-2xl font-bold mb-5 text-center">Register</h2>

        {["username", "email", "password", "fullName"].map((field) => (
          <div key={field}>
            <input
              name={field}
              placeholder={field}
              className={`w-full p-2 border rounded mb-2 ${
                errors[field] ? "border-red-500" : "border-gray-300"
              }`}
              onChange={handleChange}
            />
            <p className="text-red-500 text-sm">{errors[field]}</p>
          </div>
        ))}

        <button
          onClick={handleSubmit}
          className="w-full bg-green-500 text-white p-2 rounded mt-3 hover:bg-green-600"
        >
          Register
        </button>

        <p className="text-center mt-3 text-sm">
          Already have account?{" "}
          <Link to="/login" className="text-blue-500">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}