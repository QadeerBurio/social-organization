import './App.css';
import { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import TheLayout from './container/TheLayout';
import Home from "./views/Home";
import Login from './views/Login';
import SignUp from './views/SignUp';
import Layout2 from './container/Layout2';
import Dashboard from './views/Dashboard';
import Project from './views/Projects';
import Volunteer from './views/Volunteers';
import NGO from './views/Ngo';
import Logout from './views/Logout';

function App() {
  const [auth, setAuth] = useState(false);

  const isLoggedIn = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/auth/auth", {
  method: "GET",
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
  credentials: "include", // must be true
});


      if (res.status === 200) {
        setAuth(true);
      } else {
        setAuth(false);
      }
    } catch (error) {
      console.error("Error checking login status:", error);
      setAuth(false);
    }
  };

  useEffect(() => {
    isLoggedIn();
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<TheLayout><Home /></TheLayout>} />
        <Route path="/login" element={<TheLayout><Login /></TheLayout>} />
        <Route path="/signup" element={<TheLayout><SignUp /></TheLayout>} />
        
        {/* Protected Routes */}
        <Route path="/dashboard" element={auth ? <Layout2><Dashboard /></Layout2> : <Navigate to="/login" />} />
        <Route path="/projects" element={auth ? <Layout2><Project /></Layout2> : <Navigate to="/login" />} />
        <Route path="/volunteers" element={auth ? <Layout2><Volunteer /></Layout2> : <Navigate to="/login" />} />
        <Route path="/ngo" element={auth ? <Layout2><NGO /></Layout2> : <Navigate to="/login" />} />
        <Route path="/logout" element={auth ? <Layout2><Logout /></Layout2> : <Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
