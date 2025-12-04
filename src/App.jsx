import { Routes, Route } from "react-router-dom";
import Navbar from "./components/pages/Navbar";
import Footer from "./components/pages/Footer";
import AboutUs from "./components/pages/AboutUs";
import LoginPage from "./components/pages/LoginPage";
import { ABOUT_US, DASHBOURD } from "./components/routes/Routes";
import Dashboard from "./components/pages/Dashboard";
import Profile from "./components/pages/Profile";


function App() {
  return (
    <>
    <Navbar />
      <Routes>
        <Route path={DASHBOURD} element={<Dashboard />} />
        <Route path={ABOUT_US} element={<AboutUs />} />
      </Routes>
    <Footer />
    </>
  );
}

export default App;
