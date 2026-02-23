import { useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { login } from "../store/slices/authSlice";
import { useNavigate } from "react-router-dom";

function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      if (!email || !password) {
        toast.error("Please fill all fields!", {
          style: { borderLeft: "4px solid #ef4444" }
        });
        return;
      }
      await dispatch(login({ email, password }));
      toast.success("Login successful!", {
        style: { borderLeft: "4px solid #22c55e" }
      });
      navigate("/home");
    } catch (error) {
      toast.error("Login failed!", {
        style: { borderLeft: "4px solid #ef4444" }
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="bg-white border-4 border-black p-12 w-96 shadow-xl">
        <h2 className="text-4xl font-black text-black mb-8 text-center uppercase tracking-wider">
          LOGIN
        </h2>

        <form onSubmit={handleLogin} className="flex flex-col gap-6">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="p-4 bg-black text-white border-3 border-black text-lg font-bold uppercase focus:outline-none focus:ring-2 focus:ring-green-400"
            placeholder="EMAIL"
            required
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="p-4 bg-black text-white border-3 border-black text-lg font-bold uppercase focus:outline-none focus:ring-2 focus:ring-green-400"
            placeholder="PASSWORD"
            required
          />
          <button 
            type="submit"
            className="bg-green-400 text-black p-4 text-xl font-black uppercase border-4 border-black hover:bg-green-500 transition duration-100 hover:shadow-lg"
          >
            LOGIN NOW
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;
