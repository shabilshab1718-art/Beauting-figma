
import React from "react";
import logo from "../assets/logo.svg";

export default function Navbar() {
  return (
    <nav className="absolute left-0 top-0 z-50 flex w-full items-center justify-between px-[6%] py-[22px] lg:px-[8%]">

      {/* Logo */}
      <a href="/" className="flex shrink-0 items-center gap-2">
        <span className="flex h-[30px] w-[30px] items-center justify-center overflow-hidden rounded-full bg-[#ce4770]">
          <img
            src={logo}
            alt="Beauting Logo"
            className="h-full w-full object-cover"
          />
        </span>

        <span className="text-[17px] font-bold tracking-tight text-[#30252a]">
          Beauting
        </span>
      </a>

      {/* Navigation Links */}
      <div className="hidden items-center gap-[38px] text-[13px] font-medium md:flex">
        <a href="/" className="text-[#ce4770]">
          Home
        </a>

        <a
          href="#services"
          className="text-[#51464b] transition hover:text-[#ce4770]"
        >
          Services
        </a>

        <a
          href="#about"
          className="text-[#51464b] transition hover:text-[#ce4770]"
        >
          About
        </a>

        <a
          href="#contact"
          className="text-[#51464b] transition hover:text-[#ce4770]"
        >
          Contact
        </a>
      </div>

      {/* Authentication Buttons */}
      <div className="flex items-center gap-[10px]">

        {/* Login */}
        <button
          type="button"
          className="flex items-center gap-2 rounded-full border border-[#574950] px-[12px] py-[7px] text-[12px] text-[#35282e] transition hover:bg-[#35282e] hover:text-white sm:px-[17px]"
        >
          <span className="flex h-[20px] w-[20px] items-center justify-center overflow-hidden rounded-full bg-[#ce4770]">
            <img
              src={logo}
              alt="Logo"
              className="h-full w-full object-cover"
            />
          </span>
          Login
        </button>

        {/* Register */}
        <button
          type="button"
          className="rounded-full bg-[#ce4770] px-[12px] py-[7px] text-[12px] text-white transition hover:bg-[#b93660] sm:px-[17px]"
        >
          Register ↗
        </button>

      </div>
    </nav>
  );
}
