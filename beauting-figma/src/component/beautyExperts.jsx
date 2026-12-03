
import React from "react";

import chairblack from "../assets/chairblack.png";
import chairblue from "../assets/chairblue.png";
import chairwhite from "../assets/chairwhite.png";
import lightblack from "../assets/lightblack.png";

const experts = [
  {
    id: 1,
    name: "Glow Beauty Studio",
    category: "Skincare · Facial · Hair Care",
    location: "Kozhikode",
    image: chairblue,
  },
  {
    id: 2,
    name: "Beauty Studio",
    category: "Skincare · Facial · Hair Care",
    location: "wayanad",
    image: chairwhite,
  },
  {
    id: 3,
    name: "Makeup Studio",
    category: "Skincare · Facial · Hair Care",
    location: "kochi",
    image: lightblack,
  },
  {
    id: 4,
    name: "Glow Studio",
    category: "Skincare · Facial · Hair Care",
    location: "Kozhikode",
    image: chairblack,
  },
];

function StoreIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.5"
      strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 10h18l-1.5-6h-15L3 10Z" />
      <path d="M5 10v10h14V10" />
      <path d="M9 20v-6h6v6" />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.5"
      strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <span className="flex h-[20px] w-[20px] items-center justify-center rounded-full bg-[#ce4770] text-white">
      <svg width="11" height="11" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 17 17 7" />
        <path d="M7 7h10v10" />
      </svg>
    </span>
  );
}

function ExpertCard({ expert }) {
  return (
    <article className="group flex min-h-[238px] w-full overflow-hidden border border-[#f3e8eb] bg-white shadow-[0_3px_12px_rgba(80,40,50,0.025)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(80,40,50,0.09)] sm:h-[238px]">

      {/* Partner Image */}
      <div className="h-auto min-h-[238px] w-[40%] shrink-0 overflow-hidden rounded-l-[24px] border-r-2 border-[#ce4770] sm:w-[241px]">
        <img
          src={expert.image}
          alt={expert.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>

      {/* Partner Details */}
      <div className="flex min-w-0 flex-1 flex-col justify-center px-3 py-5 sm:px-[15px]">

        {/* Rating */}
        <div className="flex items-center gap-[5px] text-[10px] text-[#766d70]">
          <span className="text-[14px] text-[#f6a800]">★</span>
          <span>4.8 (120 reviews)</span>
        </div>

        {/* Studio Name */}
        <h3 className="mt-[7px] text-[14px] font-semibold text-[#30252a] sm:text-[16px]">
          {expert.name}
        </h3>

        {/* Categories */}
        <p className="mt-[5px] text-[11px] text-[#df7897] sm:text-[12px]">
          {expert.category}
        </p>

        {/* Location and Home Visits */}
        <div className="mt-[9px] flex flex-wrap items-center gap-x-[12px] gap-y-[7px] text-[10px] text-[#81777b]">
          <span className="flex items-center gap-[5px]">
            <LocationIcon />
            {expert.location}
          </span>

          <span className="flex items-center gap-[5px]">
            <StoreIcon />
            Home Visits
          </span>
        </div>

        {/* View Shop Button */}
        <button
          type="button"
          className="mt-[13px] flex w-fit items-center gap-[8px] rounded-full border border-[#ce4770] px-[15px] py-[7px] text-[10px] font-medium text-[#ce4770] transition hover:bg-[#ce4770] hover:text-white"
        >
          View Shop
          <ArrowIcon />
        </button>

      </div>
    </article>
  );
}

export default function BeautyExperts() {
  return (
    <section
      id="experts"
      className="w-full bg-white px-5 py-[57px] sm:px-8 lg:px-10 xl:px-0"
    >
      <div className="mx-auto w-full max-w-[1200px]">

        {/* Section Header */}
        <div className="mb-[25px] flex flex-col justify-between gap-6 md:min-h-[136px] md:flex-row md:items-start">

          {/* Left Heading */}
          <div>
            <div className="mb-[9px] flex items-center gap-[6px]">
              <span className="h-[12px] w-[3px] rounded-full bg-[#ce4770]" />

              <p className="text-[10px] font-medium uppercase tracking-[1px] text-[#a69a9e]">
                Meet Our Beauty Experts
              </p>
            </div>

            <h2 className="font-serif text-[34px] font-bold leading-[0.98] tracking-[-1px] text-[#30252a] sm:text-[42px]">
              Find Your Beauty
              <span className="block text-[#ce4770]">
                Expert
              </span>
            </h2>
          </div>

          {/* Right Description and Button */}
          <div className="flex flex-col items-start gap-[18px] md:items-end md:pt-[8px]">
            <p className="max-w-[380px] text-[12px] leading-[1.7] text-[#665b60] md:text-right">
              Explore trusted beauty partners and discover professionals
              who bring your favorite treatments to your doorstep.
            </p>

            <button
              type="button"
              className="flex h-[49px] w-[211px] items-center justify-between rounded-full border border-[#ce4770] px-[15px] py-[5px] text-[11px] font-medium text-[#ce4770] transition hover:bg-[#ce4770] hover:text-white"
            >
              Explore All Partners
              <ArrowIcon />
            </button>
          </div>
        </div>

        {/* Beauty Experts Grid */}
        <div className="grid grid-cols-1 gap-[14px] md:grid-cols-2">
          {experts.map((expert) => (
            <ExpertCard key={expert.id} expert={expert} />
          ))}
        </div>

      </div>
    </section>
  );
}
