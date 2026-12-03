
import React from "react";
import Navbar from "./navbar";

import girl from "../assets/girl.png";
import brush from "../assets/brush.png";

export default function Hero() {
  return (
    <section className="relative mx-auto h-[650px] w-full overflow-hidden bg-[#fff0f4] sm:h-[700px] lg:h-[720px]">

      {/* Background Image */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/bgpink.jpg')",
        }}
      />

      {/* Background Overlay */}
      <div className="absolute inset-0 z-[1] bg-[#fff5f7]/20" />

      {/* Background Heading */}
      <h1 className="absolute left-1/2 top-[410px] z-[2] -translate-x-1/2 whitespace-nowrap text-center font-sans text-[45px] font-extrabold tracking-[2px] text-[#fce1e8] sm:top-[300px] sm:text-[100px] lg:top-[200px] lg:text-[110px]">
        YOUR BEAUTY, YOUR WAY
      </h1>

      {/* Center Beauty Model Image */}
      <div className="absolute bottom-0 left-1/2 z-[5] h-[500px] w-[290px] -translate-x-1/2 sm:h-[580px] sm:w-[360px] lg:left-[52%] lg:h-[660px] lg:w-[440px] lg:-translate-x-1/2">
        <img
          src={girl}
          alt="Beauty model"
          className="h-full w-full object-contain object-bottom"
        />
      </div>

      {/* Right Makeup Brush Image */}
      <div className="absolute bottom-[70px] right-[-7%] z-[8] h-[480px] w-[300px] sm:right-[10%] sm:h-[250px] sm:w-[240px] lg:bottom-[330px] lg:right-[-1%] lg:h-[240px] lg:w-[270px]">
        <img
          src={brush}
          alt="Makeup brush"
          className="h-full w-full object-contain"
        />
      </div>

      {/* Navbar */}
      <div className="relative z-30">
        <Navbar />
      </div>

      {/* Main Left Heading */}
      <div className="absolute left-[6%] top-[190px] z-20 font-serif sm:left-[8%] sm:top-[210px] lg:left-[9%] lg:top-[245px]">
        <h2 className="text-[36px] font-bold leading-[0.96] tracking-[-1.5px] sm:text-[48px] lg:text-[58px]">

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
      <div className="absolute right-[5%] top-[390px] z-20 w-[90%] text-center sm:low-[430px] sm:w-[330px] lg:right-[8%] lg:top-[450px] lg:w-[350px]">

        <p className="text-[12px] leading-[1.8] text-[#5c5055] sm:text-[13px]">
          Discover trusted beauty professionals, explore services
          from multiple beauty shops, and enjoy salon-quality
          treatments from the comfort of your home.
        </p>

        {/* Action Buttons */}
        <div className="mt-[18px] flex flex-wrap items-center justify-center gap-[12px]">

          <button className="whitespace-nowrap rounded-full bg-[#ce4770] px-[19px] py-[11px] text-[12px] font-medium text-white transition hover:-translate-y-1 hover:bg-[#b73560]">
            Explore Services ↗
          </button>

          <button className="whitespace-nowrap rounded-full border border-[#51434a] bg-white/50 px-[19px] py-[11px] text-[12px] font-medium text-[#352a30] transition hover:-translate-y-1 hover:bg-[#352a30] hover:text-white">
            Become a Partner ↗
          </button>

        </div>
      </div>

      {/* Bottom Search Bar */}
      <div className="absolute bottom-[25px] left-1/2 z-30 h-[55px] w-[88%] -translate-x-1/2 sm:bottom-[35px] sm:w-[70%] lg:bottom-[35px] lg:w-[520px]">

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
