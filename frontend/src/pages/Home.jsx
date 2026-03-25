import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../utils/axios";
import { toast } from "react-toastify";
import { motion } from "framer-motion";
import { LogOut, User, ShieldCheck, Briefcase, Sparkles, LayoutDashboard, Settings, Bell } from "lucide-react";

const Home = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(location.state);

  useEffect(() => {
    const fetchUser = async () => {
      if (!currentUser) {
        try {
          const res = await API.get("/auth/current-user");
          setCurrentUser(res.data.user);
        } catch (err) {
          toast.error("Session expired. Please login again.");
          navigate("/login");
        }
      }
    };
    fetchUser();
  }, [currentUser, navigate]);

  const handleLogout = async () => {
    try {
      await API.get("/auth/logout");
      toast.info("Logged out successfully");
      navigate("/login");
    } catch (err) {
      toast.error("Logout failed");
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans">
      {/* Sidebar/Navbar Simulation */}
      <nav className="bg-white border-b border-gray-200 px-8 py-4 flex justify-between items-center sticky top-0 z-50 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600 p-2 rounded-lg text-white">
            <LayoutDashboard size={24} />
          </div>
          <span className="text-2xl font-black text-gray-900 tracking-tight">Pro<span className="text-indigo-600">Dash</span></span>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-4 text-gray-500 font-semibold">
            <button className="hover:text-indigo-600 transition-colors">Overview</button>
            <button className="hover:text-indigo-600 transition-colors">Projects</button>
            <button className="hover:text-indigo-600 transition-colors">Team</button>
          </div>
          <div className="flex items-center gap-3 pl-6 border-l border-gray-200">
            <button className="p-2 text-gray-400 hover:text-indigo-600 transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <button className="p-2 text-gray-400 hover:text-indigo-600 transition-colors">
              <Settings size={20} />
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-8 py-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-5xl font-black text-gray-900 tracking-tighter flex items-center gap-4">
            Welcome back, {currentUser?.name || "User"} <Sparkles className="text-yellow-400 animate-bounce" size={40} />
          </h1>
          <p className="text-xl text-gray-500 mt-4 font-medium italic">"Designing the future, one pixel at a time."</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* User Profile Card */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-[2rem] shadow-xl shadow-indigo-500/5 p-8 border border-gray-100 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform duration-700"></div>
            
            <div className="relative z-10">
              <div className="w-24 h-24 bg-gradient-to-tr from-indigo-600 to-purple-600 rounded-3xl flex items-center justify-center text-white shadow-lg mb-6 ring-4 ring-indigo-50">
                <User size={48} />
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{currentUser?.name}</h3>
              <p className="text-gray-500 font-medium mb-6 flex items-center gap-2">
                {currentUser?.email}
              </p>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <span className="text-gray-500 font-bold uppercase text-xs tracking-widest">Role</span>
                  <div className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-black ring-2 ${
                    currentUser?.role === "admin" 
                      ? "bg-amber-50 text-amber-700 ring-amber-100" 
                      : "bg-emerald-50 text-emerald-700 ring-emerald-100"
                  }`}>
                    {currentUser?.role === "admin" ? <ShieldCheck size={16} /> : <Briefcase size={16} />}
                    {currentUser?.role?.toUpperCase()}
                  </div>
                </div>
              </div>

              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleLogout}
                className="w-full mt-8 py-4 bg-gray-900 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-red-600 transition-all shadow-lg hover:shadow-red-500/20"
              >
                <LogOut size={20} />
                Sign Out
              </motion.button>
            </div>
          </motion.div>

          {/* Stats/Sparkle Section */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-[2rem] p-8 text-white relative overflow-hidden">
              <Sparkles className="absolute top-4 right-4 text-white/20" size={80} />
              <h4 className="text-lg font-bold opacity-80 mb-2">Performance Score</h4>
              <div className="text-6xl font-black mb-4">98%</div>
              <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "98%" }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="h-full bg-white shadow-[0_0_15px_rgba(255,255,255,0.5)]"
                ></motion.div>
              </div>
            </div>

            <div className="bg-white rounded-[2rem] p-8 border border-gray-100 shadow-xl shadow-indigo-500/5">
              <h4 className="text-lg font-bold text-gray-900 mb-6">Recent Activity</h4>
              <div className="space-y-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
                      <Sparkles size={18} />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-gray-900">System Update {i}</div>
                      <div className="text-xs text-gray-500 font-medium">2 hours ago</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-[2rem] p-8 border border-gray-100 shadow-xl shadow-indigo-500/5 md:col-span-2">
              <h4 className="text-lg font-bold text-gray-900 mb-4 text-center">Smooth Interface Dashboard</h4>
              <p className="text-gray-500 text-center font-medium">Every element is aligned with pixel perfection for the ultimate professional experience.</p>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default Home;
