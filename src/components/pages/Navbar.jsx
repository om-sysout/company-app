import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import LoginPage from "./LoginPage";
import RegisterPage from "./RegisterPage";
import Profile from "./Profile";
import UserContext from "../context/UserContext";

export default function Navbar() {
  const [authModal, setAuthModal] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const {setShowPopup} = useContext(UserContext);
  const [showProfile, setShowProfile] = useState(false);

  return (
    <nav className="bg-[rgb(19,36,64)] dark:bg-[rgb(22,71,106)] shadow-lg fixed top-0 left-0 w-full z-50 border-b border-[rgb(59,151,151)]/40">
      <div className="max-w-full mx-auto px-6 py-4 flex justify-between items-center">

        {/* LOGO */}
        <h1 className="text-2xl font-extrabold text-[rgb(191,9,47)] tracking-wide">
          <Link to="/">.cOMT</Link>
        </h1>

        {/* DESKTOP MENU */}
        <ul className="hidden md:flex items-center space-x-10 text-lg font-semibold text-white">
          <li className="hover:text-[rgb(59,151,151)] transition cursor-pointer">
            <Link to="/aboutus">About Us</Link>
          </li>
          <li className="hover:text-[rgb(59,151,151)] transition cursor-pointer">
            <Link to="/capabilities">Capabilities</Link>
          </li>
          <li className="hover:text-[rgb(59,151,151)] transition cursor-pointer">
            <Link to="/industries">Industries</Link>
          </li>
          <li className="hover:text-[rgb(59,151,151)] transition cursor-pointer">
            <Link to="/careers">Careers</Link>
          </li>
          <li className="hover:text-[rgb(59,151,151)] transition cursor-pointer">
            <Link to="contactus">Contact Us</Link>
          </li>

          {/* LOGIN */}
          {isLoggedIn ? (
            <li
              className="hover:text-[rgb(191,9,47)] transition cursor-pointer font-bold"
              onClick={() => {
                setShowProfile(true)
                setShowPopup(showProfile)
              }}
            >
              Profile
            </li>
          ) : (
            <li
              className="hover:text-[rgb(191,9,47)] transition cursor-pointer font-bold"
              onClick={() => setAuthModal("login")}
            >
              Login
            </li>
          )}
     
        </ul>

        {/* MOBILE MENU BUTTON */}
        <button
          className="bg-[rgb(191,9,47)] text-white rounded-lg text-lg font-semibold px-4 py-1 md:hidden shadow-md hover:brightness-110 transition"
          onClick={() =>
            document.getElementById("mobileMenu").classList.toggle("hidden")
          }
        >
          Menu
        </button>
      </div>

      {/* MOBILE MENU */}
      <div
        id="mobileMenu"
        className="hidden md:hidden bg-[rgb(19,36,64)] dark:bg-[rgb(22,71,106)] py-5 px-6 space-y-5 text-lg text-white border-t border-[rgb(59,151,151)]/30"
      >
        <p className="cursor-pointer hover:text-[rgb(59,151,151)] transition">
          <Link to="/aboutus">About Us</Link>
        </p>
        <p className="cursor-pointer hover:text-[rgb(59,151,151)] transition">
          <Link to="/capabilities">Capabilities</Link>
        </p>
        <p className="cursor-pointer hover:text-[rgb(59,151,151)] transition">
          <Link to="/industries">Industries</Link>
        </p>
        <p className="cursor-pointer hover:text-[rgb(59,151,151)] transition">
          <Link to="contactus">Contact Us</Link>
        </p>

        {/* LOGIN */}
        {!isLoggedIn && (
          <p className="cursor-pointer font-bold hover:text-[rgb(191,9,47)] transition" onClick={() => setAuthModal("login")}>
            Login
          </p>
        )}
      </div>
      <LoginPage
        open={authModal == "login"}
        onClose={() => setAuthModal(null)}
        onSwitchToRegister={() => setAuthModal("register")}
        onLoginSuccess={() => setIsLoggedIn(true)}
      />

      <RegisterPage
        open={authModal == "register"}
        onClose={() => setAuthModal(null)}
        onSwitchToLogin={() => setAuthModal("login")}
        onLoginSuccess={() => setIsLoggedIn(true)}
      />
      <Profile 
        open={showProfile}
        onClose={() => setShowProfile(false)}
    
      />
    </nav>

    
  );
}
