import { motion } from "framer-motion";
import { useState } from "react";

export default function RegisterPage({ open, onClose, onSwitchToLogin, onLoginSuccess }) {
  if (!open) return null;

  const [userEmail, setUserEmail] = useState('');
  const [userName, setUserName] = useState('');
  const [password, setPassword] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [userImg, setUserImg] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const handleBackgroundClick = (e) => {
    if (e.target.id === "register-overlay") onClose();
  };

  const handleImageChange = (e) => {
    
    const file = e.target.files?.[0];
    
    if (file) {
      setUserImg(file);
      const previewURL = URL.createObjectURL(file);
      setImagePreview(previewURL);
    }
  };

  const handleRegister = async () => {
    try {
      const formData = new FormData();
      formData.append("email", userEmail);
      formData.append("userName", userName);
      formData.append("password", password);
      formData.append("dateOfBirth", dateOfBirth);
      formData.append("userImagePath", userImg);
      const response = await fetch("http://localhost:8080/company/register", {
        method: "POST",
        body: formData,
      });

      const data = await response.text();

      console.log("Response:", data);
      if(data == "register successfully"){
        onLoginSuccess()
        onClose()
      }
      
    } catch (err) {
      // setError("Authentication failed");
      console.error(err);
    }
  };
  return (
    <div
      id="register-overlay"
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
          Create Account
        </h2>

        {/* Email */}
        <div className="mb-4">
          <label className="text-sm font-medium text-white">Email</label>
          <input
            onChange={(e)=>setUserEmail(e.target.value)}
            type="email"
            placeholder="Enter email"
            className="w-full mt-1 px-4 py-2 rounded-xl border border-[rgb(22,71,106)] bg-[rgb(19,36,64)] text-white outline-none focus:ring-2 focus:ring-[rgb(191,9,47)]"
          />
        </div>

        {/* Username */}
        <div className="mb-4">
          <label className="text-sm font-medium text-white">Username</label>
          <input
            onChange={(e)=>setUserName(e.target.value)}
            type="text"
            placeholder="Choose username"
            className="w-full mt-1 px-4 py-2 rounded-xl border border-[rgb(22,71,106)] bg-[rgb(19,36,64)] text-white outline-none focus:ring-2 focus:ring-[rgb(191,9,47)]"
          />
        </div>

        {/* Password */}
        <div className="mb-4">
          <label className="text-sm font-medium text-white">Password</label>
          <input
            onChange={(e)=>setPassword(e.target.value)}
            type="password"
            placeholder="••••••••"
            className="w-full mt-1 px-4 py-2 rounded-xl border border-[rgb(22,71,106)] bg-[rgb(19,36,64)] text-white outline-none focus:ring-2 focus:ring-[rgb(191,9,47)]"
          />
        </div>

        {/* Date of Birth */}
        <div className="mb-4">
          <label className="text-sm font-medium text-white">Date of Birth</label>
          <input
            onChange={(e)=>setDateOfBirth(e.target.value)}
            type="date"
            className="w-full mt-1 px-4 py-2 rounded-xl border border-[rgb(22,71,106)] bg-[rgb(19,36,64)] text-white outline-none focus:ring-2 focus:ring-[rgb(191,9,47)]"
          />
        </div>

        {/* Profile Image Upload */}
        <div className="mb-4">
          <label className="text-sm font-medium text-white">Profile Image</label>
          
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="w-full mt-1 block text-white"
          />

          {imagePreview && (
            <div className="mt-3 flex justify-center">
              <img
                src={imagePreview}
                alt="Preview"
                className="w-24 h-24 object-cover rounded-xl border border-[rgb(22,71,106)] shadow-md"
              />
            </div>
          )}
        </div>

        {/* Register Button */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          className="w-full bg-[rgb(191,9,47)] text-white py-2 rounded-xl text-lg font-semibold shadow-md hover:brightness-110 transition"
          onClick={handleRegister}
        >
          Register
        </motion.button>

        {/* Switch to Login */}
        <p className="text-center mt-6 text-white text-sm">
          Already have an account?{" "}
          <span
            className="text-[rgb(191,9,47)] cursor-pointer font-medium hover:underline"
            onClick={onSwitchToLogin}
          >
            Login
          </span>
        </p>
      </motion.div>
    </div>
  );
}
