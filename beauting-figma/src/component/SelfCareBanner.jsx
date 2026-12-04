import React from "react";
import selfCareImage from "../assets/facehand .png";

export default function SelfCareBanner() {
  return (
    <section className="w-full overflow-hidden bg-[#30252a]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center md:flex-row">

        {/* Left Beauty Image */}
        <div className="relative h-[260px] w-full shrink-0 overflow-hidden sm:h-[300px] md:h-[334px] md:w-[35%]">
          <img
            src={selfCareImage}
            alt="Relaxing beauty facial treatment"
            className="h-full w-full object-cover object-center"
          />

          {/* Image Blend */}
          <div className="pointer-events-none absolute inset-y-0 right-0 w-[35px] bg-gradient-to-l from-[#30252a] to-transparent" />
        </div>

        {/* Right Content */}
        <div className="flex w-full flex-1 flex-col justify-center gap-8 px-6 py-10 sm:px-10 md:flex-row md:items-center md:justify-between md:gap-5 md:py-8 lg:px-10">

          {/* Text Section */}
          <div className="flex w-full flex-col gap-[12px] md:max-w-[482px]">

            {/* Small Heading */}
            <div className="flex items-center gap-[6px]">
              <span className="h-[12px] w-[3px] rounded-full bg-[#ce4770]" />

              <p className="text-[10px] font-normal uppercase tracking-[1px] text-white/50 sm:text-[12px]">
                Your Moment of Self-Care
              </p>
            </div>

            {/* Main Heading */}
            <h2 className="font-serif text-[36px] font-bold leading-[1.04] tracking-[-1px] text-white sm:text-[42px] md:text-[48px] md:leading-[50px]">
              Your Beauty,
              <span className="block font-sans text-[#ce4770]">
                Your Way.
              </span>
            </h2>

            {/* Description */}
            <p className="max-w-[482px] text-[12px] font-normal leading-[21px] text-white/85 sm:text-[13px] sm:leading-[24px] md:text-[14px] md:leading-[28px]">
              Discover your favorite treatments and let beauty professionals
              bring the salon experience to your doorstep.
            </p>
          </div>

          {/* Explore Button */}
          <div className="flex shrink-0 items-center md:justify-end">
            <button
              type="button"
              className="group flex h-[49px] w-[196px] items-center justify-between rounded-full bg-[#ce4770] px-[13px] py-[5px] text-[13px] font-medium text-white transition duration-300 hover:-translate-y-1 hover:bg-[#b93660] sm:text-[14px]"
            >
              Explore Services

              <span className="flex h-[20px] w-[20px] items-center justify-center rounded-full bg-white text-[#ce4770] transition duration-300 group-hover:rotate-45">
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M7 17 17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </span>
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}