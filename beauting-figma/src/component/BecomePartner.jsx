
import React from "react";
import partnerImage from "../assets/facebresh.png";

const features = [
  {
    id: 1,
    title: "Reach",
    subtitle: "More Customers",
  },
  {
    id: 2,
    title: "Showcase",
    subtitle: "Your Services",
  },
  {
    id: 3,
    title: "Manage",
    subtitle: "Bookings",
  },
];

function SparkleIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
      <path d="m19 14 .9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9L19 14Z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <span className="flex h-[19px] w-[19px] items-center justify-center rounded-full bg-[#ce4770] text-white transition group-hover:bg-white group-hover:text-[#ce4770]">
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
  );
}

function Feature({ feature }) {
  return (
    <div className="flex min-h-[102px] flex-1 flex-col items-center justify-start gap-[12px] border-r border-[#f1e9ec] px-2 text-center last:border-r-0">
      <div className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-[#fff0f4] text-[#df7897] transition duration-300 hover:bg-[#ce4770] hover:text-white">
        <SparkleIcon />
      </div>

      <div className="text-[12px] font-medium leading-[15px] text-[#30252a]">
        <p>{feature.title}</p>
        <p>{feature.subtitle}</p>
      </div>
    </div>
  );
}

export default function BecomePartner() {
  return (
    <section
      id="partner"
      className="w-full bg-white px-5 py-[55px] sm:px-8 lg:px-10"
    >
      <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-[62px]">

        {/* Left Content */}
        <div className="flex w-full flex-col justify-center gap-[24px] lg:max-w-[623px]">

          {/* Small Heading */}
          <div>
            <div className="mb-[10px] flex items-center gap-[6px]">
              <span className="h-[12px] w-[3px] rounded-full bg-[#ce4770]" />

              <p className="text-[9px] font-medium uppercase tracking-[1px] text-[#a69a9e]">
                For Beauty Professionals
              </p>
            </div>

            {/* Main Heading */}
            <h2 className="font-serif text-[34px] font-bold leading-[1.05] tracking-[-1px] text-[#30252a] sm:text-[42px] md:text-[48px] md:leading-[50px]">
              Turn Your Beauty Skills Into
              <span className="block font-sans text-[#ce4770]">
                More Opportunities.
              </span>
            </h2>

            {/* Description */}
            <p className="mt-[12px] max-w-[520px] text-[11px] leading-[19px] text-[#665b60] sm:text-[12px]">
              Join Beautying, showcase your services, connect with new
              customers and grow your business through at-home bookings.
            </p>

            {/* Partner Button */}
            <button
              type="button"
              className="group mt-[13px] flex h-[49px] w-[200px] items-center justify-between rounded-full border border-[#ce4770] px-[13px] py-[5px] text-[11px] font-medium text-[#ce4770] transition duration-300 hover:bg-[#ce4770] hover:text-white"
            >
              Become a Partner
              <ArrowIcon />
            </button>
          </div>

          {/* Features */}
          <div className="grid w-full grid-cols-3">
            {features.map((feature) => (
              <Feature key={feature.id} feature={feature} />
            ))}
          </div>
        </div>

        {/* Right Image - facebresh.png */}
        <div className="h-[280px] w-full overflow-hidden rounded-[20px] bg-[#fff3f6] sm:h-[380px] lg:h-[418px]">
          <img
            src={partnerImage}
            alt="Beauty professionals providing makeup services"
            className="h-full w-full object-cover object-center transition duration-500 hover:scale-[1.03]"
          />
        </div>

      </div>
    </section>
  );
}
