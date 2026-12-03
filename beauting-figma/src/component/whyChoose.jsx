
import React from "react";
import boxicons from "../assets/boxicons.svg";

const steps = [
  {
    id: "01",
    title: "Choose Your",
    subtitle: "Beauty Service",
    description:
      "Discover beauty treatments from multiple shops.",
  },
  {
    id: "02",
    title: "Pick",
    subtitle: "Date & Time",
    description:
      "Choose your preferred appointment slot and home location.",
  },
  {
    id: "03",
    title: "Confirm",
    subtitle: "Your Booking",
    description:
      "Choose your preferred appointment slot and home location.",
  },
  {
    id: "04",
    title: "Enjoy",
    subtitle: "Beauty at Home",
    description:
      "Relax while your chosen beauty professional visits your doorstep.",
  },
];

function StepItem({ step }) {
  return (
    <div className="relative z-10 flex flex-col items-center text-center">

      {/* Step Title */}
      <h3 className="min-h-[38px] text-[12px] font-semibold leading-[14px] text-[#30252a] sm:text-[13px]">
        {step.title}
        <span className="block">{step.subtitle}</span>
      </h3>

      {/* Boxicons Logo */}
      <div className="mt-[8px] flex h-[44px] w-[44px] items-center justify-center rounded-full bg-[#fce8ee] transition duration-300 hover:scale-110 hover:bg-[#ce4770]">
        <img
          src={boxicons}
          alt="Beauty step icon"
          className="h-[22px] w-[22px] object-contain"
        />
      </div>

      {/* Description */}
      <p className="mt-[10px] max-w-[170px] text-[9px] leading-[13px] text-[#8c8185] sm:text-[10px]">
        {step.description}
      </p>

    </div>
  );
}

export default function WhyChoose() {
  return (
    <section
      id="how-it-works"
      className="w-full bg-[#fff3f6] px-5 py-[57px] sm:px-8 lg:px-10 xl:px-0"
    >
      <div className="mx-auto w-full max-w-[1198px]">

        {/* Section Heading */}
        <div className="flex flex-col items-center text-center">

          <div className="mb-[8px] flex items-center gap-[6px]">
            <span className="h-[12px] w-[3px] rounded-full bg-[#ce4770]" />

            <p className="text-[9px] font-medium uppercase tracking-[1px] text-[#a69a9e]">
              Beauty Made Simple
            </p>
          </div>

          <h2 className="font-serif text-[34px] font-bold leading-[1.05] tracking-[-1px] text-[#30252a] sm:text-[42px] md:text-[48px] md:leading-[50px]">
            Your Beauty,
            <span className="block font-sans text-[#ce4770]">
              Four Simple Steps
            </span>
          </h2>

          <p className="mt-[8px] text-[11px] leading-[20px] text-[#665b60] sm:text-[12px]">
            From finding your favorite treatment to enjoying it at home.
          </p>

        </div>

        {/* Steps Section */}
        <div className="relative mt-[23px]">

          {/* Curved Connecting Lines */}
          <div className="pointer-events-none absolute left-0 right-0 top-[29px] z-0 hidden h-[48px] lg:block">
            <svg
              viewBox="0 0 1198 48"
              className="h-full w-full"
              fill="none"
              preserveAspectRatio="none"
            >
              <path
                d="M150 32 C180 -7 230 -7 260 32"
                stroke="#f8ccee"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                strokeLinecap="round"
              />

              <path
                d="M448 32 C478 -7 528 -7 558 32"
                stroke="#e8a7ba"
                strokeWidth="1.2"
                strokeDasharray="3 4"
                strokeLinecap="round"
              />

              <path
                d="M746 32 C776 -7 826 -7 856 32"
                stroke="#e8a7ba"
                strokeWidth="1.2"
                strokeDasharray="3 4"
                strokeLinecap="round"
              />
              
            </svg>
          </div>

          {/* Steps Grid */}
          <div className="grid grid-cols-2 gap-x-5 gap-y-9 lg:grid-cols-4 lg:gap-x-0 lg:gap-y-0">
            {steps.map((step) => (
              <StepItem key={step.id} step={step} />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
