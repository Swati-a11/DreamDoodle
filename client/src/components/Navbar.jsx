import React, { useContext, useState } from "react";
import assets from "../assets/assets";
import { Link, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const Navbar = () => {
  const { user, credit, setShowLogin, logout } = useContext(AppContext);
  const [showLogout, setShowLogout] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-between p-4 bg-white shadow-md relative">
      <Link to="/">
        <img
          src={assets.logo}
          alt="Logo"
          className="w-16 h-16 rounded-full object-cover"
        />
      </Link>

      <div>
        {!user ? (
          <div className="flex items-center gap-2 sm:gap-5">
            <p
              onClick={() => navigate("/buy")}
              className="cursor-pointer"
            >
              Pricing
            </p>
            <button
              onClick={() => setShowLogin(true)}
              className="bg-zinc-800 text-white px-7 py-2 sm:px-2 text-sm rounded-full cursor-pointer"
            >
              Login
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-1 bg-yellow-100 px-3 py-1 rounded-full hover:scale-105 transition-all duration-700">
              <img className="w-5" src={assets.download} alt="Credit" />
              <p className="text-xs sm:text-sm font-medium text-gray-600">
                Credit left: {credit}
              </p>
            </button>
            <p className="text-gray-600 max-sm:hidden pl-4 ">
              Hi, {user.name}
            </p>
            <div className="relative">
              <img
                src={assets.profile}
                className="w-10 rounded-full drop-shadow-2xl cursor-pointer"
                alt="User"
                onClick={() => setShowLogout((prev) => !prev)}
              />
              {showLogout && (
                <div className="absolute top-12 right-0 z-10 text-black rounded pt-12">
                  <ul className="list-none m-0 p-2 bg-white rounded-md border text-sm">
                    <li
                      onClick={logout}
                      className="py-1 px-2 cursor-pointer pr-10"
                    >
                      Logout
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
