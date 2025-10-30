"use client";
import Link from "next/link";
import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Header() {
  const [open, setOpen] = useState(false);

  const menuItems = [
    { name: "Home", link: "/" },
    { name: "About Us", link: "/about" },
    { name: "Services", link: "/service" },
    { name: "Contact Us", link: "/contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full bg-white z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <div className="flex items-center">
            <img
              src="/Logo/Teprezlogo.jpg"
              alt="Logo"
              // className="h-15 w-[200px]"
               className="h-10 w-[120px] sm:h-12 sm:w-[160px] md:h-14 md:w-[200px] lg:h-15 lg:w-[200px] object-contain"
            />
            {/* <h1 className=" font-extrabold text-[32px]  text-[#2D236D] w-auto"> Imalio</h1> */}
          </div>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex space-x-8">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              href={item.link}
              className="text-black font-semibold hover:text-blue-400 transition"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-black text-2xl"
          aria-label="Open icon"
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-64  bg-white  text-black transform ${
          open ? "translate-x-0" : "translate-x-full"
        } transition-transform duration-300 ease-in-out md:hidden`}
      >
        <div className="flex justify-between items-center px-6 py-4 border-b border-gray-700">
          <span className="text-lg font-bold">Menu</span>
          <button onClick={() => setOpen(false)} className="text-2xl"
             aria-label="Open icon">
            <FaTimes />
          </button>
        </div>
        <ul className="flex flex-col space-y-6 p-6">
          {menuItems.map((item) => (
            <li key={item.name}>
              <Link
                href={item.link}
                className="block text-lg font-medium hover:text-blue-400"
                onClick={() => setOpen(false)}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
