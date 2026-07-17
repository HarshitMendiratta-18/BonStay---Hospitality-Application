import React, { useState, useEffect } from "react";
import { BrowserRouter, Link, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";
import Login from "./components/Login";
import Register from "./components/Register";
import Home from "./components/Home";
import Hotels from "./components/Hotels";
import Book from "./components/Book";
import Bookings from "./components/Bookings";
import Reschedule from "./components/Reschedule";
import Addreview from "./components/Addreview";
import Showreview from "./components/Showreview";

const App = () => {
  const [user, setUser] = useState(null);

  // Load user session on mount
  useEffect(() => {
    const loggedInUser = localStorage.getItem("userId");
    if (loggedInUser) {
      setUser(loggedInUser);
    }
  }, []);

  const handleLogin = (userId) => {
    localStorage.setItem("userId", userId);
    setUser(userId);
  };

  const handleLogout = () => {
    localStorage.removeItem("userId");
    localStorage.removeItem("userName");
    setUser(null);
  };

  return (
    <BrowserRouter>
      <div>
        <nav
          data-testid="nav-bar"
          className="navbar navbar-expand-lg navbar-dark bg-custom px-4 py-2"
        >
          <Link className="navbar-brand font-cursive" style={{ fontFamily: "cursive", fontSize: "24px", fontWeight: "bold" }} to={user ? "/home" : "/login"}>
            BONSTAY
          </Link>
          
          {user && (
            <ul className="navbar-nav ms-auto flex-row gap-3">
              <li className="nav-item">
                <Link className="nav-link" to="/home">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/hotels">
                  Hotels
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/bookings">
                  Bookings
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/login" onClick={handleLogout}>
                  Logout
                </Link>
              </li>
            </ul>
          )}
        </nav>

        <div className="container-fluid mt-4">
          <Routes>
            {/* Public Routes */}
            <Route
              path="/login"
              element={user ? <Navigate to="/home" /> : <Login onLogin={handleLogin} />}
            />
            <Route
              path="/register"
              element={user ? <Navigate to="/home" /> : <Register />}
            />

            {/* Protected Routes */}
            <Route
              path="/home"
              element={user ? <Home /> : <Navigate to="/login" />}
            />
            <Route
              path="/hotels"
              element={user ? <Hotels /> : <Navigate to="/login" />}
            />
            <Route
              path="/bookings"
              element={user ? <Bookings /> : <Navigate to="/login" />}
            />
            <Route
              path="/bookRoom/:hotelName"
              element={user ? <Book /> : <Navigate to="/login" />}
            />
            <Route
              path="/reschedule/:bookingId"
              element={user ? <Reschedule /> : <Navigate to="/login" />}
            />
            <Route
              path="/addReview/:hotelName"
              element={user ? <Addreview /> : <Navigate to="/login" />}
            />
            <Route
              path="/viewReview/:hotelName"
              element={user ? <Showreview /> : <Navigate to="/login" />}
            />

            {/* Default Route redirection */}
            <Route
              path="*"
              element={<Navigate to={user ? "/home" : "/login"} />}
            />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;
