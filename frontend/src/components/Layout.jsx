import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiHome, FiUsers, FiCreditCard, FiMenu, FiX } from "react-icons/fi";

export default function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const menuItems = [
    { name: "Dashboard", path: "/", icon: <FiHome size={20} /> },
    { name: "Members", path: "/members", icon: <FiUsers size={20} /> },
    { name: "Payments", path: "/payments", icon: <FiCreditCard size={20} /> },
  ];

  return (
    <div className="flex min-h-screen bg-gray-900 text-gray-100">

      {/* MOBILE OVERLAY */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-10 sm:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* SIDEBAR */}
      <div
        className={`fixed inset-y-0 left-0 z-20 w-64 bg-gray-800 shadow-xl transform 
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} 
        transition-transform duration-300 ease-in-out sm:translate-x-0`}
      >
        {/* Sidebar Header */}
        <div className="p-6 flex justify-between items-center border-b border-gray-700">
          <h1 className="text-2xl font-bold">Admin Panel</h1>
          <button
            className="sm:hidden text-gray-200"
            onClick={() => setSidebarOpen(false)}
          >
            <FiX size={22} />
          </button>
        </div>

        {/* Sidebar Menu */}
        <nav className="p-6 flex flex-col space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={() => setSidebarOpen(false)} // auto close on mobile
              className={`flex items-center gap-3 p-3 rounded-lg transition 
              hover:bg-gray-700 ${
                location.pathname === item.path ? "bg-blue-600" : ""
              }`}
            >
              {item.icon}
              <span className="text-lg">{item.name}</span>
            </Link>
          ))}
        </nav>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 flex flex-col min-h-screen sm:ml-64">

        {/* Mobile Header */}
        <header className="flex items-center bg-gray-800 p-4 shadow-md sm:hidden">
          <button
            onClick={() => setSidebarOpen(true)}
            className="text-gray-100 mr-3"
          >
            <FiMenu size={26} />
          </button>
          <h1 className="text-xl font-bold">Admin Panel</h1>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
