import { useState } from "react";
import LoginPage from "./LoginPage";
import RegisterPage from "./RegisterPage";

function Dashboard() {
  const [authModal, setAuthModal] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div className="min-h-screen bg-linear-to-br from-[#101828] to-[#1E293B] text-white">
        <h1 className="text-4xl font-bold text-[rgb(59,151,151)] mb-4 pt-20">DASHBOARD</h1>
      {/* <header className="w-full flex items-center justify-between px-10 py-6 border-b border-white/10 backdrop-blur-xl bg-white/5">
        
        <h1 className="text-3xl font-bold tracking-wide text-[rgb(191,9,47)] drop-shadow">
          .cOM Dashboard
        </h1>

        {!isLoggedIn && (
          <div className="flex items-center gap-4">
            <button
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 transition rounded-xl font-semibold shadow-lg"
              onClick={() => setAuthModal("login")}
            >
              Login
            </button>

            <button
              className="px-5 py-2.5 bg-green-600 hover:bg-green-700 transition rounded-xl font-semibold shadow-lg"
              onClick={() => setAuthModal("register")}
            >
              Register
            </button>
          </div>
        )}
      </header> */}

      {/* <section className="p-10">
        <h2 className="text-2xl font-semibold">Welcome to Dashboard</h2>
        <p className="text-white/70 mt-2 max-w-xl">
          This is your dashboard home. You can manage everything from here.
          Use the login or register button above to continue.
        </p>
      </section>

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
      /> */}
    </div>
  );
}

export default Dashboard;
