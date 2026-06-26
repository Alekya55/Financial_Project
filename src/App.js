import {
  Routes,
  BrowserRouter,
  Route,
  Link
} from "react-router-dom";

import "./App.css";
import Home from "./components/layout/Home";
import Searchbar from "./components/layout/Searchbar";
import Settings from "./components/layout/Settings";

import { FiBell } from "react-icons/fi";
import { CgProfile } from "react-icons/cg";
import { MdOutlineInsertChart } from "react-icons/md";

import Dashboard from "./components/sidebar/Dashboard";
import Analytics from "./components/sidebar/Analytics";
import Reports from "./components/sidebar/Reports";
import Transactions from "./components/sidebar/Transactions";
import Users from "./components/sidebar/users";
import Invoice from "./components/sidebar/Invoice";
import Sidebar from "./components/sidebar/Sidebar";

import { useState } from "react";

function App() {
  const [isSidebarOpen, setIsSidebarOpen] =
    useState(true);

  return (
    <BrowserRouter>
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo-section">
          <div
            className="logo-icon"
            onClick={() =>setIsSidebarOpen(!isSidebarOpen)
            }
          >
            <MdOutlineInsertChart />
          </div>

          <Link to="/home" className="logo-text">
            <h2>Finance</h2>
          </Link>
        </div>

        <div className="search-section">
          <input
            type="text"
            placeholder="Search Transactions..."
            className="search-input"
          />
        </div>

        <div className="icon-section">
          <Link to="/settings">
            <CgProfile className="nav-icon" />
          </Link>

          <Link to="/notification">
            <FiBell className="nav-icon" />
          </Link>
        </div>
      </nav>

      {/* Sidebar + Content */}
      <div className="app-container">
        <div
          className={`sidebar-wrapper ${
            !isSidebarOpen ? "hide" : ""
          }`}
        >
          <Sidebar />
        </div>

        <div className="main-content">
          <Routes>
            <Route
              path="/"
              element={<Home />}
            />

            <Route
              path="/searchbar"
              element={<Searchbar />}
            />

            <Route
              path="/settings"
              element={<Settings />}
            />

            <Route
              path="/dashboard"
              element={<Dashboard />}
            />

            <Route
              path="/analytics"
              element={<Analytics />}
            />

            <Route
              path="/reports"
              element={<Reports />}
            />

            <Route
              path="/transactions"
              element={<Transactions />}
            />

            <Route
              path="/users"
              element={<Users />}
            />

            <Route
              path="/invoice"
              element={<Invoice />}
            />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;