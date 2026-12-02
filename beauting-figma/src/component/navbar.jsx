
import React from "react";
import logo from "../assets/logo.svg";


export default function Navbar() {
  return (
    <nav className="hero-navbar absolute z-50 flex items-center justify-between">

      {/* Logo */}
<a href="/" className="flex items-center gap-2">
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

      {/* Navigation */}
      <div className="nav-links flex items-center gap-[38px] text-[13px] font-medium">
        <a href="/" className="text-[#ce4770]">Home</a>
        <a href="#services" className="text-[#51464b] transition hover:text-[#ce4770]">Services</a>
        <a href="#about" className="text-[#51464b] transition hover:text-[#ce4770]">About</a>
        <a href="#contact" className="text-[#51464b] transition hover:text-[#ce4770]">Contact</a>
      </div>

      {/* Authentication buttons */}
      <div className="flex items-center gap-[10px]">
        <button className="flex items-center gap-2 rounded-full border border-[#574950] px-[17px] py-[7px] text-[12px] text-[#35282e] transition hover:bg-[#35282e] hover:text-white">
  <span className="flex h-[20px] w-[20px] items-center justify-center overflow-hidden rounded-full bg-[#ce4770]">
    <img
      src={logo}
      alt="Logo"
      className="h-full w-full object-cover"
    />
  </span>
  Login 
</button>
        <button className="rounded-full bg-[#ce4770] px-[17px] py-[7px] text-[12px] text-white transition hover:bg-[#b93660]">
          Register ↗
        </button>
      </div>

    </nav>
  );
}
