import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { logout } from "../store/slices/authSlice";

function Navbar() {
  const dispatch = useDispatch();
  const { isLoggedIn } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    toast.success("Logged out successfully!", {
      style: { borderLeft: "4px solid #22c55e" }
    });
  };

  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LEFT */}
        <div className="flex items-center gap-12">
          <Link to="/home" className="text-2xl font-bold text-gray-800">
            ⚡ <span className="text-blue-600">PINGAME</span>
          </Link>

          {isLoggedIn && (
            <div className="hidden md:flex gap-8 text-sm font-medium text-gray-600">
              <Link to="/home" className="hover:text-gray-900 transition">Browse</Link>
              <Link to="/builder" className="hover:text-gray-900 transition">Builder</Link>
              <Link to="/ai" className="hover:text-gray-900 transition">AI Recommendation</Link>
            </div>
          )}
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-4">
          {!isLoggedIn ? (
            <>
              <Link to="/login" className="text-gray-600 hover:text-gray-900 font-medium transition">
                Login
              </Link>
              <Link to="/login" className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-500 transition font-semibold">
                Sign Up
              </Link>
            </>
          ) : (
            <>
              <Link to="/builder" className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-500 transition font-semibold">
                Start Build
              </Link>
              <button
                onClick={handleLogout}
                className="text-gray-600 hover:text-red-600 font-medium transition"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
