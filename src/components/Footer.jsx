import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-20 glass border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">

        {/* BRAND */}
        <div>
          <h2 className="text-xl font-bold mb-3">E-Learn</h2>
          <p className="text-gray-400">
            Learn industry-ready skills with expert-designed courses.
            Build your future with confidence.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-gray-400">
            <li><Link to="/home" className="hover:text-white">Home</Link></li>
            <li><Link to="/courses" className="hover:text-white">Courses</Link></li>
            <li><Link to="/profile" className="hover:text-white">Profile</Link></li>
          </ul>
        </div>

        {/* COURSES */}
        <div>
          <h3 className="font-semibold mb-3">Popular Courses</h3>
          <ul className="space-y-2 text-gray-400">
            <li>Full Stack Web Development</li>
            <li>React Mastery</li>
            <li>Backend with Node.js</li>
            <li>Data Structures & Algorithms</li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="font-semibold mb-3">Contact</h3>
          <ul className="space-y-2 text-gray-400">
            <li>Email: manika.basak1977@gmail.com</li>
            <li>Phone: +91 7003586753</li>
            
          </ul>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="text-center text-gray-500 text-xs py-4 border-t border-white/10">
        © {new Date().getFullYear()} E-Learn. All rights reserved.
      </div>
    </footer>
  );
}
