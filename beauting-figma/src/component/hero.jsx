
import React from "react";
import Navbar from "./navbar";

import girl from "../assets/girl.png";
import brush from "../assets/brush.png";


export default function Hero() {
  return (
    <section className="beauty-hero relative mx-auto w-full overflow-hidden">

      {/* Background Image */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/bgpink.jpg')",
        }}
      />

      {/* Background Overlay */}
      <div className="absolute inset-0 z-[1] bg-[#fff5f7]/20" />

      {/* Center Beauty Model Image */}
<div className="hero-model absolute z-[5]">
  <img
    src={girl}
    className="h-full w-full object-contain object-bottom"
  />
</div>

{/* Right Makeup Brush Image */}
<div className="hero-brush absolute z-[8]">
  <img
    src={brush}
    className="h-full w-full object-contain"
  />
</div>

      {/* Background Heading */}
      <h1 className="hero-background-title absolute z-[2] whitespace-nowrap text-center font-sans font-extrabold text-[#fce1e8]">
        YOUR BEAUTY, YOUR WAY
      </h1>

      

      {/* Navbar */}
      <Navbar />

      {/* Main Left Heading */}
      <div className="hero-main-title absolute z-20 font-serif">
        <h2 className="font-bold leading-[0.96] tracking-[-1.5px]">

          <span className="block text-[#cf4770]">
            Beauty &
          </span>

          <span className="block text-[#cf4770]">
            Self-Care,
          </span>

          <span className="mt-[4px] block font-normal text-[#382a30]">
            Delivered to
          </span>

          <span className="block font-normal text-[#382a30]">
            Your Doorstep.
          </span>

        </h2>
      </div>

      {/* Right Description */}
      <div className="hero-description absolute z-20 text-center">

        <p className="text-[#5c5055]">
          Discover trusted beauty professionals, explore services
          from multiple beauty shops, and enjoy salon-quality
          treatments from the comfort of your home.
        </p>

        {/* Action Buttons */}
        <div className="mt-[18px] flex items-center justify-center gap-[12px]">

          <button className="whitespace-nowrap rounded-full bg-[#ce4770] px-[19px] py-[11px] text-[12px] font-medium text-white transition hover:-translate-y-1 hover:bg-[#b73560]">
            Explore Services ↗
          </button>

          <button className="whitespace-nowrap rounded-full border border-[#51434a] bg-white/50 px-[19px] py-[11px] text-[12px] font-medium text-[#352a30] transition hover:-translate-y-1 hover:bg-[#352a30] hover:text-white">
            Become a Partner ↗
          </button>

        </div>
      </div>

      {/* Bottom Search Bar */}
      <div className="hero-search absolute z-30">

        <div className="flex h-full w-full items-center rounded-full border border-[#e5c9d0] bg-white/75 px-[20px] shadow-[0_5px_20px_rgba(120,70,80,0.10)] backdrop-blur-md">

          <span className="mr-[12px] text-[17px] text-[#66565e]">
            ♙
          </span>

          <input
            type="text"
            placeholder="Enter your city, pincode..."
            className="h-full min-w-0 flex-1 bg-transparent text-[13px] text-[#44363b] outline-none placeholder:text-[#a29498]"
          />

          <button
            type="button"
            aria-label="Search location"
            className="text-[#66565e] transition hover:text-[#ce4770]"
          >
            <svg
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>
          </button>

        </div>
      </div>

    </section>
  );
}
