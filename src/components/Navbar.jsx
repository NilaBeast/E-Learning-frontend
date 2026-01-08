import { NavLink, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";
import {
  Home,
  BookOpen,
  User,
  LogOut,
  LogIn,
  UserPlus,
  Shield,
  PlusSquare,
  Search,
  Menu
} from "lucide-react";

export default function Navbar() {
  const { user, logout } = useAuth();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  const submitSearch = e => {
    e.preventDefault();
    if (!search.trim()) return;
    navigate(`/courses?search=${search}`);
    setMobileOpen(false);
  };

  const navClass = ({ isActive }) =>
    `nav-link flex items-center gap-1 ${
      isActive ? "text-cyan-400 font-semibold" : ""
    }`;

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 w-full glass px-6 py-4 z-[1000]"
    >
      <div className="flex justify-between items-center max-w-7xl mx-auto">

        {/* BRAND */}
        <span className="font-bold text-xl tracking-wide">
          E-Learn
        </span>

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden"
          onClick={() => {
            setMobileOpen(!mobileOpen);
            setAdminOpen(false);
          }}
        >
          <Menu />
        </button>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex gap-6 items-center">

          {/* SEARCH */}
          <form onSubmit={submitSearch} className="flex items-center gap-2">
            <Search size={18} />
            <input
              placeholder="Search courses"
              className="px-3 py-1 rounded bg-black/30 outline-none"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </form>

          <NavLink to="/home" className={navClass}>
            <Home size={18} /> Home
          </NavLink>

          <NavLink to="/courses" className={navClass}>
            <BookOpen size={18} /> Courses
          </NavLink>

          {user && (
            <NavLink to="/profile" className={navClass}>
              <User size={18} /> Profile
            </NavLink>
          )}

          {/* ADMIN */}
          {user?.role === "admin" && (
            <div className="relative">
              <button
                onClick={() => setAdminOpen(!adminOpen)}
                className="flex items-center gap-1 font-semibold nav-link"
              >
                <Shield size={18} /> Admin ▾
              </button>

              {adminOpen && (
                <div className="absolute right-0 mt-2 bg-black/90 rounded-lg p-3 space-y-2 min-w-[170px] z-[2000]">
                  <NavLink
                    to="/admin"
                    onClick={() => setAdminOpen(false)}
                    className={navClass}
                  >
                    <Shield size={16} /> Dashboard
                  </NavLink>
                  <NavLink
                    to="/admin/add"
                    onClick={() => setAdminOpen(false)}
                    className={navClass}
                  >
                    <PlusSquare size={16} /> Add Course
                  </NavLink>
                </div>
              )}
            </div>
          )}

          {/* AUTH */}
          {user ? (
            <button
              onClick={logout}
              className="flex items-center gap-1 text-red-400 font-semibold"
            >
              <LogOut size={18} /> Logout
            </button>
          ) : (
            <>
              <NavLink to="/login" className={navClass}>
                <LogIn size={18} /> Login
              </NavLink>
              <NavLink to="/register" className={navClass}>
                <UserPlus size={18} /> Register
              </NavLink>
            </>
          )}
        </div>
      </div>

      {/* MOBILE MENU */}
      {mobileOpen && (
        <div className="md:hidden mt-4 flex flex-col gap-4 px-2">

          <NavLink to="/home" onClick={() => setMobileOpen(false)} className={navClass}>
            <Home size={18} /> Home
          </NavLink>

          <NavLink to="/courses" onClick={() => setMobileOpen(false)} className={navClass}>
            <BookOpen size={18} /> Courses
          </NavLink>

          {user && (
            <NavLink to="/profile" onClick={() => setMobileOpen(false)} className={navClass}>
              <User size={18} /> Profile
            </NavLink>
          )}

          {user?.role === "admin" && (
            <>
              <NavLink to="/admin" onClick={() => setMobileOpen(false)} className={navClass}>
                <Shield size={18} /> Admin Dashboard
              </NavLink>
              <NavLink to="/admin/add" onClick={() => setMobileOpen(false)} className={navClass}>
                <PlusSquare size={18} /> Add Course
              </NavLink>
              <NavLink
  to="/admin/courses"
  onClick={() => setAdminOpen(false)}
  className={navClass}
>
  <Shield size={16} /> Manage Courses
</NavLink>
            </>
          )}

          {user ? (
            <button
              onClick={() => {
                setMobileOpen(false);
                logout();
              }}
              className="flex gap-2 text-red-400"
            >
              <LogOut size={18} /> Logout
            </button>
          ) : (
            <>
              <NavLink to="/login" onClick={() => setMobileOpen(false)} className={navClass}>
                <LogIn size={18} /> Login
              </NavLink>
              <NavLink to="/register" onClick={() => setMobileOpen(false)} className={navClass}>
                <UserPlus size={18} /> Register
              </NavLink>
            </>
          )}
        </div>
      )}
    </motion.nav>
  );
}
