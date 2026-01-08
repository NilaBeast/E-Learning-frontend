import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Courses from "./pages/Courses";
import Profile from "./pages/Profile";
import CourseDetails from "./pages/CourseDetails";

import AdminDashboard from "./pages/admin/AdminDashboard";
import AddCourse from "./pages/admin/AddCourse";
import AdminCourses from "./pages/admin/AdminCourses";
import AddLesson from "./pages/admin/AddLesson";
import AddAssignment from "./pages/admin/AddAssignment";
import AdminSubmissions from "./pages/admin/AdminSubmissions";
import PDFViewer from "./pages/PDFViewer";



import ProtectedRoute from "./components/ProtectedRoute";
import AuthRedirect from "./components/AuthRedirect";

/* ============================
   PROTECTED LAYOUT
============================ */
function Layout() {
  const location = useLocation();

  const hideUI =
    location.pathname === "/login" ||
    location.pathname === "/register";

  return (
    <div className="min-h-screen flex flex-col">
  {!hideUI && <Navbar />}

  {/* MAIN CONTENT */}
  <main className="flex-1">
    <Routes>
      {/* HOME */}
      <Route
        path="/home"
        element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        }
      />

      {/* COURSES */}
      <Route
        path="/courses"
        element={
          <ProtectedRoute>
            <Courses />
          </ProtectedRoute>
        }
      />

      {/* COURSE DETAILS */}
      <Route
        path="/course/:id"
        element={
          <ProtectedRoute>
            <CourseDetails />
          </ProtectedRoute>
        }
      />

      {/* PROFILE */}
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />

      {/* ADMIN DASHBOARD */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute admin>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      {/* ADD COURSE */}
      <Route
        path="/admin/add"
        element={
          <ProtectedRoute admin>
            <AddCourse />
          </ProtectedRoute>
        }
      />

      {/* MANAGE COURSES */}
      <Route
        path="/admin/courses"
        element={
          <ProtectedRoute admin>
            <AdminCourses />
          </ProtectedRoute>
        }
      />

      {/* ADD LESSON */}
      <Route
        path="/admin/course/:id/lessons"
        element={
          <ProtectedRoute admin>
            <AddLesson />
          </ProtectedRoute>
        }
      />

      {/* ADD ASSIGNMENT */}
      <Route
        path="/admin/course/:id/assignments"
        element={
          <ProtectedRoute admin>
            <AddAssignment />
          </ProtectedRoute>
        }
      />

      <Route
  path="/admin/submissions/:courseId"
  element={
    <ProtectedRoute admin>
      <AdminSubmissions />
    </ProtectedRoute>
  }
/>

<Route
  path="/pdf-viewer"
  element={
    <ProtectedRoute>
      <PDFViewer />
    </ProtectedRoute>
  }
/>
    </Routes>
  </main>

  {!hideUI && <Footer />}
</div>

  );
}

/* ============================
   APP ROUTES
============================ */
export default function App() {
  return (
    <Routes>
      {/* ENTRY */}
      <Route path="/" element={<AuthRedirect />} />

      {/* PUBLIC */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* EVERYTHING ELSE */}
      <Route path="/*" element={<Layout />} />
    </Routes>
  );
}
