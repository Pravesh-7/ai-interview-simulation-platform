import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { FiEye, FiEyeOff } from "react-icons/fi";

function Register() {

const [firstName, setFirstName] = useState("");
const [lastName, setLastName] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [showPassword, setShowPassword] = useState(false);
const [loading, setLoading] = useState(false);

const navigate = useNavigate();

const handleRegister = async (e) => {
  if (e) e.preventDefault();

  const trimmedEmail = email.trim();
  const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();

  if (!fullName || !trimmedEmail || !password) {
    toast.error("Please fill in all fields");
    return;
  }

  if (password.length < 6) {
    toast.error("Password must be at least 6 characters");
    return;
  }

  if (loading) return;

  try {
    setLoading(true);
    const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
    await axios.post(
      `${API_URL}/api/auth/register`,
      {
        name: fullName,
        email: trimmedEmail,
        password,
      }
    );

    toast.success("Registration Successful! Please login.");
    navigate("/login");
  } catch (err) {
    console.error(err);
    const errorMessage = err.response?.data?.message || "Registration Failed";
    toast.error(errorMessage);
  } finally {
    setLoading(false);
  }
};

return (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-blue-950 text-white px-4 selection:bg-blue-500/30">
    <div className="w-full max-w-md bg-gray-900/80 backdrop-blur-xl border border-gray-800 p-8 md:p-10 rounded-3xl shadow-2xl relative overflow-hidden">
      <div className="absolute -top-12 -left-12 w-36 h-36 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-12 -right-12 w-36 h-36 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10">
        <h1 className="text-4xl font-black mb-2 text-center tracking-tight">
          Create Account
        </h1>

        <p className="text-gray-400 text-center mb-8 text-sm">
          Join the AI Interview Platform
        </p>

        <form onSubmit={handleRegister} className="space-y-5">
          <div className="flex gap-4">
            <input
              type="text"
              required
              placeholder="First Name"
              value={firstName}
              disabled={loading}
              onChange={(e) => setFirstName(e.target.value)}
              className="w-1/2 p-3.5 rounded-xl bg-gray-800/80 border border-gray-700/80 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition disabled:opacity-50"
            />
            <input
              type="text"
              placeholder="Last Name"
              value={lastName}
              disabled={loading}
              onChange={(e) => setLastName(e.target.value)}
              className="w-1/2 p-3.5 rounded-xl bg-gray-800/80 border border-gray-700/80 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition disabled:opacity-50"
            />
          </div>

          <input
            type="email"
            required
            placeholder="Enter Email"
            value={email}
            disabled={loading}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3.5 rounded-xl bg-gray-800/80 border border-gray-700/80 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition disabled:opacity-50"
          />

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              required
              placeholder="Enter Password (min. 6 characters)"
              value={password}
              disabled={loading}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3.5 rounded-xl bg-gray-800/80 border border-gray-700/80 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 pr-12 transition disabled:opacity-50"
            />
            <button
              type="button"
              tabIndex={-1}
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-200 transition"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 bg-blue-600 hover:bg-blue-500 active:scale-[0.99] disabled:bg-blue-800/60 disabled:cursor-not-allowed transition py-4 rounded-xl font-bold text-lg shadow-[0_0_20px_rgba(37,99,235,0.3)] flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Creating Account...</span>
              </>
            ) : (
              "Register"
            )}
          </button>
        </form>

        <p className="text-center text-gray-400 mt-8 text-sm">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-blue-400 hover:text-blue-300 font-semibold underline underline-offset-4"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  </div>
);

}

export default Register;
