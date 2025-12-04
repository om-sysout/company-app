import { motion } from "framer-motion";
import { useContext, useState } from "react";
import UserContext from "../context/UserContext";

export default function LoginPage({ open, onClose, onSwitchToRegister, onLoginSuccess }) {
  if (!open) return null;

  const handleBackgroundClick = (e) => {
    if (e.target.id === "login-overlay") onClose();
  };

  const [userName, setUserName] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState("");
  const { setUser } = useContext(UserContext)

  const loginUser = async () => {
    try {
      const response = await fetch("http://localhost:8080/company/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: userName,
          password: password,
        }),
      });

      const data = await response.text();

      console.log("Response:", data);

      setError("")
      if (data == "login successfully") {
        setUser({ userName, password })
        onLoginSuccess();
        onClose();
      } else {
        setError(data);
      }
    } catch (err) {
      setError("Authentication failed");
      console.error(err);
    }
  };

  return (
    <div
      id="login-overlay"
      onClick={handleBackgroundClick}
      className="fixed inset-0 bg-black/50 backdrop-blur-md flex items-center justify-center z-50"
    >
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="relative bg-[rgb(19,36,64)]/90 backdrop-blur-2xl max-w-sm w-full rounded-3xl p-8 border border-[rgb(22,71,106)] shadow-[0_0_40px_rgba(191,9,47,0.35)]"
      >
        <h2 className="text-3xl font-bold text-center mb-6 text-[rgb(191,9,47)]">
          Login
        </h2>

        <div className="mb-4">
          <label className="text-sm font-medium text-white">Username</label>
          <input
            type="text"
            placeholder="Enter username"
            onChange={(e) => setUserName(e.target.value)}
            className="w-full mt-1 px-4 py-2 rounded-xl border border-[rgb(22,71,106)] focus:ring-2 focus:ring-[rgb(191,9,47)] outline-none bg-[rgb(19,36,64)] text-white"
          />
        </div>

        <div className="mb-4">
          <label className="text-sm font-medium text-white">Password</label>
          <input
            type="password"
            placeholder="••••••••"
            onChange={(e) => setPassword(e.target.value)}
            className="w-full mt-1 px-4 py-2 rounded-xl border border-[rgb(22,71,106)] focus:ring-2 focus:ring-[rgb(191,9,47)] outline-none bg-[rgb(19,36,64)] text-white"
          />
        </div>

        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={loginUser}
          className="w-full bg-[rgb(191,9,47)] text-white py-2 rounded-xl text-lg font-semibold shadow-md hover:brightness-110 transition"
        >
          Login
        </motion.button>
        {error && (
          <p className="text-red-500 text-center mt-3 font-medium">
            {error}
          </p>
        )}

        {/* <div className="flex items-center my-6">
          <div className="flex-1 h-px bg-[rgb(22,71,106)]"></div>
          <span className="px-3 text-white text-sm">OR</span>
          <div className="flex-1 h-px bg-[rgb(22,71,106)]"></div>
        </div>

        <motion.button
            whileTap={{ scale: 0.95 }}
            className="w-full py-2 border border-[rgb(22,71,106)] rounded-xl flex items-center justify-center gap-3 hover:bg-slate-700 shadow-md transition bg-[rgb(19,36,64)] text-white"
            >
            <img src="public/google.svg" className="w-5" />
            <span className="font-medium">Sign in with Google</span>
        </motion.button> */}

        <p className="text-center mt-6 text-white text-sm">
          Don't have an account?{' '}
          <span
            className="text-[rgb(191,9,47)] cursor-pointer font-medium hover:underline"
            onClick={onSwitchToRegister}
          >
            Create new account
          </span>
        </p>
      </motion.div>
    </div>
  );
}