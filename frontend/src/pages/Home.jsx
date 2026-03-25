import { useLocation, useNavigate } from "react-router-dom";
import API from "../utils/axios";

const Home = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const user = location.state;

  const handleLogout = async () => {
    await API.get("/auth/logout");
    navigate("/login");
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-3xl font-bold">Hi {user?.name} 👋</h1>

      <p className="mt-2">Role: {user?.role}</p>

      <button
        onClick={handleLogout}
        className="mt-5 bg-red-500 text-white px-4 py-2 rounded"
      >
        Logout
      </button>
    </div>
  );
};

export default Home;
