import { useState } from "react";
import API from "../utils/axios";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { motion } from "framer-motion";
import { Mail, Lock, LogIn, Sparkles, ArrowRight } from "lucide-react";

const Login = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await API.post("/auth/login", form);
      toast.success("Welcome back! Login successful.");
      navigate("/", { state: res.data.user });
    } catch (err) {
      toast.error(err.response?.data?.msg || "Invalid credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 p-4 font-sans">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative bg-white/95 backdrop-blur-xl p-10 rounded-[2.5rem] shadow-2xl w-full max-w-md border border-white/30 overflow-hidden"
      >
        {/* Animated Background Accents */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-blue-200 rounded-full blur-3xl opacity-20 -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-purple-200 rounded-full blur-3xl opacity-20 -ml-20 -mb-20"></div>

        <div className="flex flex-col items-center mb-10 relative z-10">
          <motion.div 
            whileHover={{ rotate: 15 }}
            className="bg-gradient-to-br from-blue-600 to-indigo-700 p-5 rounded-2xl shadow-xl mb-6 text-white"
          >
            <LogIn size={40} />
          </motion.div>
          <h2 className="text-4xl font-black text-gray-800 tracking-tight flex items-center gap-3">
            Sign In <Sparkles className="text-yellow-400" size={24} />
          </h2>
          <p className="text-gray-500 font-medium mt-3 text-center">Enter your credentials to access your workspace</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
          <div className="space-y-5">
            <div className="relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors">
                <Mail size={22} />
              </div>
              <input
                required
                type="email"
                name="email"
                placeholder="Email Address"
                onChange={handleChange}
                className="w-full pl-12 pr-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-semibold text-gray-700 placeholder:text-gray-400"
              />
            </div>

            <div className="relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors">
                <Lock size={22} />
              </div>
              <input
                required
                name="password"
                type="password"
                placeholder="Password"
                onChange={handleChange}
                className="w-full pl-12 pr-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-semibold text-gray-700 placeholder:text-gray-400"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button type="button" className="text-sm font-bold text-blue-600 hover:text-blue-700 transition-colors">
              Forgot Password?
            </button>
          </div>

          <motion.button 
            whileHover={{ scale: 1.03, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)" }}
            whileTap={{ scale: 0.97 }}
            disabled={loading}
            className={`w-full py-4 rounded-2xl text-white font-extrabold text-xl shadow-lg flex items-center justify-center gap-2 group transition-all ${
              loading 
                ? "bg-gray-400 cursor-not-allowed" 
                : "bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800"
            }`}
          >
            {loading ? "Verifying..." : (
              <>
                Login <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </motion.button>

          <p className="text-center text-gray-600 font-medium pt-4">
            New here?{" "}
            <Link to="/register" className="text-blue-600 font-black hover:text-blue-800 transition-colors border-b-2 border-transparent hover:border-blue-800">
              Create Account
            </Link>
          </p>
        </form>
      </motion.div>
    </div>
  );
};

export default Login;
